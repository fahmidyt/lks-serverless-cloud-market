import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL // set in Amplify environment

// Token storage (for demo only, normally use secure storage)
let token = localStorage.getItem('token')

export const setToken = (newToken) => {
  token = newToken
  localStorage.setItem('token', newToken)
}

const headers = () => ({
  Authorization: token || '',
  deviceid: 'web-client-001'
})

export const getProducts = async () => {
  const res = await axios.get(`${API_URL}/products`, { headers: headers() })
  return res.data
}

export const createOrder = async (order) => {
  const res = await axios.post(`${API_URL}/order`, order, { headers: headers() })
  return res.data
}

export const uploadPayment = async (file) => {
  const filename = encodeURIComponent(file.name)
  const res = await axios.put(`${API_URL}/payment/${filename}`, file, {
    headers: {
      ...headers(),
      'Content-Type': file.type
    }
  })
  return res.data
}

export const login = async (username, password) => {
  const res = await axios.post(`${API_URL}/auth/token`, { username, password })
  setToken(res.data.token)
  return res.data
}