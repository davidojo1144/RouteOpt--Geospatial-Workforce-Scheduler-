import { Kafka } from 'kafkajs'
export async function initKafka() {
  const kafka = new Kafka({
    clientId: 'routeopt',
    brokers: [process.env.KAFKA_BROKER || 'localhost:9092']
  })
  return kafka
}

