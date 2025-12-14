import { Pool } from 'pg'

export const db = new Pool({
  host: process.env.PG_HOST || 'localhost',
  port: Number(process.env.PG_PORT || 5432),
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'postgres',
  database: process.env.PG_DATABASE || 'routeopt'
})

export async function initDb() {
  try {
    await db.query(`create extension if not exists postgis`)
    await db.query(`create table if not exists jobs(
      id text primary key,
      skill text,
      priority int,
      sla_minutes int,
      geom geometry(Point,4326)
    )`)
    console.log('DB ready')
  } catch (e) {
    console.warn('DB not available, continuing without DB', e instanceof Error ? e.message : e)
  }
}
