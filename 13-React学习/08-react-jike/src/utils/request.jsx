// axios封装处理
import axios from 'axios'
import { getToken, removeToken } from './token'

const request = axios.create({
  // 1.根域名配置
  baseURL: 'https://geek.itheima.net/v1_0',
  // 2.超时时间
  timeout: 5000
})

// 3. 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 获取token
    const token = getToken()
    if (token) {
      // 添加到请求头(固定写法)
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 4. 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 统一脱一层：只返回后端响应体，业务层直接用 res.data.xxx
    return response.data
  },
  (error) => {
    // 401状态码表示token过期，需要重新登录
    if (error.response?.status === 401) {
      // 清除token
      removeToken()
      // 跳转到登录页(这里不是组件，不能用 useNavigate)
      window.location.href = '/login'
    }
    // 其他错误码，直接抛出错误
    return Promise.reject(error)
  }
)
export default request
