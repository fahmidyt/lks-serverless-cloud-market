import { connectDB } from '../utils/db.js'

export const handler = async (event) => {
  const client = await connectDB()

  try {
    for (const record of event.Records) {
      const order = JSON.parse(record.body)
      await client.query(
        'INSERT INTO orders(order_id, product_id, quantity, created_at) VALUES($1,$2,$3,$4)',
        [order.orderId, order.productId, order.quantity, order.createdAt]
      )
    }
  } catch (err) {
    console.error('Error inserting order:', err)
    throw err
  } finally {
    await client.end()
  }
}
