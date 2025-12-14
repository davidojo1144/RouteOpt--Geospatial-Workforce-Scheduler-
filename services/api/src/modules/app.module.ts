import { JobsController } from './jobs/jobs.controller'
import { OpsGateway } from './ws/ops.gateway'
import type { Server } from 'socket.io'
import type { Express } from 'express'
import type { Kafka } from 'kafkajs'

export class AppModule {
  constructor(private ctx: { app: Express, io: Server }) {}
  mountRoutes() {
    new JobsController(this.ctx.app)
  }
  bindKafka(kafka: Kafka) {
    new OpsGateway(this.ctx.io, kafka)
  }
}

