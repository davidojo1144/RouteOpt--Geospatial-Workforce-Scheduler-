from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict
import math
from ortools.constraint_solver import pywrapcp, routing_enums_pb2

app = FastAPI()

class Job(BaseModel):
    id: str
    lat: float
    lon: float
    duration_min: int
    skill: str
    priority: int
    due_minute: int

class Crew(BaseModel):
    id: str
    lat: float
    lon: float
    start_minute: int
    end_minute: int
    skills: List[str]

class OptimizeRequest(BaseModel):
    jobs: List[Job]
    crews: List[Crew]
    speed_kmh: float = 40.0

def haversine(ax, ay, bx, by):
    R = 6371.0
    dlat = math.radians(by - ay)
    dlon = math.radians(bx - ax)
    a = math.sin(dlat/2)**2 + math.cos(math.radians(ay)) * math.cos(math.radians(by)) * math.sin(dlon/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    return R * c

@app.post("/optimize")
def optimize(req: OptimizeRequest) -> Dict:
    locations = [(c.lat, c.lon) for c in req.crews] + [(j.lat, j.lon) for j in req.jobs]
    n_crews = len(req.crews)
    n_jobs = len(req.jobs)
    n = len(locations)
    speed_km_min = req.speed_kmh / 60.0
    dist_matrix = [[0]*n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            if i == j: dist_matrix[i][j] = 0
            else:
                km = haversine(locations[i][1], locations[i][0], locations[j][1], locations[j][0])
                dist_matrix[i][j] = int(km / speed_km_min)  # minutes

    manager = pywrapcp.RoutingIndexManager(n, n_crews, list(range(n_crews)))
    routing = pywrapcp.RoutingModel(manager)
    transit_callback_index = routing.RegisterTransitCallback(lambda i, j: dist_matrix[manager.IndexToNode(i)][manager.IndexToNode(j)])
    routing.SetArcCostEvaluatorOfAllVehicles(transit_callback_index)
    routing.AddDimension(transit_callback_index, 0, 8*60, True, "Time")
    time_dim = routing.GetDimensionOrDie("Time")

    for j_idx, job in enumerate(req.jobs):
        node = n_crews + j_idx
        index = manager.NodeToIndex(node)
        start = 0
        end = job.due_minute
        time_dim.CumulVar(index).SetRange(start, end)

    search_parameters = pywrapcp.DefaultRoutingSearchParameters()
    search_parameters.first_solution_strategy = routing_enums_pb2.FirstSolutionStrategy.PATH_CHEAPEST_ARC
    solution = routing.SolveWithParameters(search_parameters)
    assignments = []
    if solution:
        for v in range(n_crews):
            index = routing.Start(v)
            seq = []
            total_time = 0
            while not routing.IsEnd(index):
                node = manager.IndexToNode(index)
                if node >= n_crews:
                    seq.append(req.jobs[node - n_crews].id)
                prev_index = index
                index = solution.Value(routing.NextVar(index))
                total_time += solution.Value(time_dim.CumulVar(index)) - solution.Value(time_dim.CumulVar(prev_index))
            assignments.append({"crew": req.crews[v].id, "jobs": seq, "total_time_min": total_time})
    return {"assignments": assignments}

