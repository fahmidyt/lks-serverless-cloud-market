import AWS from 'aws-sdk'
const api = new AWS.ApiGatewayManagementApi({
  endpoint: process.env.WEBSOCKET_URL
})

export const handler = async (event) => {
  const route = event.requestContext.routeKey
  const connectionId = event.requestContext.connectionId

  if (route === '$connect') {
    return { statusCode: 200, body: 'Connected' }
  }

  if (route === '$disconnect') {
    return { statusCode: 200, body: 'Disconnected' }
  }

  if (route === 'notifyOrder') {
    await api
      .postToConnection({
        ConnectionId: connectionId,
        Data: JSON.stringify({ message: 'Order received' })
      })
      .promise()
    return { statusCode: 200, body: 'Message sent' }
  }

  return { statusCode: 200, body: 'Default route' }
}
