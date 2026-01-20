import axios from 'axios'

const api = axios.create({
  baseURL: 'https://tmvyagglyljuewuacziy.supabase.co/rest/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtdnlhZ2dseWxqdWV3dWFjeml5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NzExMjMsImV4cCI6MjA4NDQ0NzEyM30.R6PIf65XfigvSMhBdnopPg9iNjeFL5BOhp2ixn1sJzU',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtdnlhZ2dseWxqdWV3dWFjeml5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NzExMjMsImV4cCI6MjA4NDQ0NzEyM30.R6PIf65XfigvSMhBdnopPg9iNjeFL5BOhp2ixn1sJzU'
  }
})

// Request interceptor
api.interceptors.request.use(
  config => {
    // You can add auth headers here
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  response => {
    return response
  },
  error => {
    // Handle global errors here
    return Promise.reject(error)
  }
)

export default api
