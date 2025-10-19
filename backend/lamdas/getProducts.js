import AWS from 'aws-sdk'
import { success, error } from '../utils/response.js'

const dynamodb = new AWS.DynamoDB.DocumentClient()
const TABLE_NAME = 'lks-market-products'

export const handler = async () => {
  try {
    const params = {
      TableName: TABLE_NAME,
      Limit: 20,
    }
    const result = await dynamodb.scan(params).promise()
    return success(result.Items)
  } catch (err) {
    return error('Failed to get products: ' + err.message)
  }
}
