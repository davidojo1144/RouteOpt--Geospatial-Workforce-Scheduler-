import type { Server } from 'socket.io'
import type { Kafka } from 'kafkajs'

export class OpsGateway {
  constructor(private io: Server, private kafka: Kafka) {
    this.consumeOps().catch(err => {
      console.warn('Kafka not available, ops updates disabled:', err?.message || err)
    })
  }
  async consumeOps() {
    const consumer = this.kafka.consumer({ groupId: 'routeopt-ops' })
    await consumer.connect()
    await consumer.subscribe({ topic: process.env.KAFKA_TOPIC || 'ops-updates', fromBeginning: true })
    await consumer.run({
      eachMessage: async ({ message }) => {
        try {
          const payload = JSON.parse(message.value?.toString() || '{}')
          this.io.emit('ops-update', payload)
        } catch {}
      }
    })
  }
}
