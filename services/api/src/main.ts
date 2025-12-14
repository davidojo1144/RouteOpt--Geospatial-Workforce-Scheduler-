import 'reflect-metadata'
import express from 'express'
import { AppModule } from './modules/app.module'
import { createServer } from 'http'
import { Server } from 'socket.io'
import { initDb } from './support/db'
import { initKafka } from './support/kafka'
import dotenv from 'dotenv'

dotenv.config()

async function bootstrap() {
  await initDb()
  const app = express()
  app.use(express.json())

  const httpServer = createServer(app)
  const io = new Server(httpServer, { cors: { origin: '*' } })

  const appModule = new AppModule({ app, io })
  appModule.mountRoutes()

  const kafka = await initKafka()
  appModule.bindKafka(kafka)

  const port = process.env.PORT || 4000
  httpServer.listen(port, () => console.log(`API on :${port}`))
}
bootstrap()
