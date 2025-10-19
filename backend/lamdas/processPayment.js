import { connectDB } from '../utils/db.js'

export const handler = async (event) => {
  const client = await connectDB()

  try {
    for (const record of event.Records) {
      const metadata = JSON.parse(record.body)
      const filename = metadata.Records?.[0]?.s3?.object?.key || 'unknown'
      const uploadedAt = new Date().toISOString()

      await client.query(
        'INSERT INTO payments(filename, uploaded_at) VALUES($1, $2)',
        [filename, uploadedAt]
      )
    }
  } catch (err) {
    console.error('Payment process error:', err)
  } finally {
    await client.end()
  }
}
