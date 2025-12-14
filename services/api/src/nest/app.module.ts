import { Module } from '@nestjs/common'
import { JobsModule } from './jobs/jobs.module'
import { WsModule } from './ws/ws.module'

@Module({
  imports: [JobsModule, WsModule]
})
export class AppModule {}

