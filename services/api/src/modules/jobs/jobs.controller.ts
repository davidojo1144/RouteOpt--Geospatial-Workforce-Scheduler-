import type { Express, Request, Response } from 'express'
import { db } from '../../support/db'

export class JobsController {
  constructor(app: Express) {
    app.post('/jobs', this.ingestJob)
    app.get('/jobs', this.listJobs)
  }
  async ingestJob(req: Request, res: Response) {
    const { id, skill, priority, lat, lon, slaMinutes } = req.body
    await db.query(
      'insert into jobs(id, skill, priority, geom, sla_minutes) values($1,$2,$3, ST_SetSRID(ST_MakePoint($4,$5),4326), $6) on conflict (id) do update set priority=excluded.priority',
      [id, skill, priority, lon, lat, slaMinutes]
    )
    res.json({ ok: true })
  }
  async listJobs(_req: Request, res: Response) {
    const rows = await db.query('select id, skill, priority, sla_minutes, ST_AsGeoJSON(geom) as geo from jobs order by priority desc limit 100')
    res.json(rows.rows)
  }
}

