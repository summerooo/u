import axios from 'axios'
import { ElMessage } from 'element-plus'

const service = axios.create({
  baseURL: '/api', // Use proxy
  timeout: 5000
})

service.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  response => {
    const res = response.data
    // Handle cases where 401 might be returned as 200 but with an error message
    if (res.msg === 'Token认证失败' || res.msg === '身份验证过期') {
      localStorage.removeItem('token')
      window.location.href = '/login'
      return Promise.reject(new Error(res.msg))
    }
    return res
  },
  error => {
    console.log('response error:', error)
    const { response } = error
    if (response && response.status === 401) {
      localStorage.removeItem('token')
      ElMessage({
        message: '登录已过期，请重新登录',
        type: 'error',
        duration: 3 * 1000
      })
      // Delay slightly to allow message to be seen, or just redirect
      setTimeout(() => {
        window.location.href = '/login'
      }, 1000)
    } else {
      ElMessage({
        message: response?.data?.msg || error.message,
        type: 'error',
        duration: 5 * 1000
      })
    }
    return Promise.reject(error)
  }
)

export default service
