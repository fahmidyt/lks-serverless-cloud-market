import AWS from 'aws-sdk'
import { success, error } from '../utils/response.js'

const sqs = new AWS.SQS()
const QUEUE_URL = process.env.ORDER_QUEUE_URL

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body)
    const order = {
      orderId: Date.now().toString(),
      productId: body.productId,
      quantity: body.quantity || 1,
      createdAt: new Date().toISOString(),
    }

    await sqs
      .sendMessage({
        QueueUrl: QUEUE_URL,
        MessageBody: JSON.stringify(order),
      })
      .promise()

    return success({ message: 'Order queued', order })
  } catch (err) {
    return error('Failed to create order: ' + err.message)
  }
}
