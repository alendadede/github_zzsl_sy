import axios from 'axios'
import { getToken } from '@/utils/auth'
import { useMessage } from '@/hooks/message'

const { message } = useMessage()

// 创建axios实例
const service = axios.create({
  baseURL: window.__websiteConfig.VITE_YW_API_URL || import.meta.env.VITE_YW_API_URL,
  timeout: 50000,
})

// request拦截器

service.interceptors.request.use(
  (config) => {
    // console.log(`接口路径：${config.url}\n发送数据：`, config.data)
    const token = getToken();
    if (token) {
      config.headers.authorization = `Bearer ${token}`;
    }
    return config
  },
  (error) => {
    // console.log('request error：' + error)
    Promise.reject(error)
  },
)

// response 拦截器
service.interceptors.response.use(
  (response) => {
    // console.log(`接口路径：${response.config.url}\n返回数据：`, response.data)
    const res = response.data
    // 接口中不含code字段时抛错，防止接口错误
    if (!Object.prototype.hasOwnProperty.call(res, 'code')) {
      message('接口异常', 'error', { duration: 1 * 1000 })
      return Promise.reject('操作失败！')
    }
    if (!['0000'].includes(res.code)) {
      message(res.message || '接口异常', 'error', { duration: 1 * 1000 })
      return Promise.reject(res.code)
    } else {
      if (res.data) {
        return res.data
      } else {
        return res
      }
    }
  },
  (error) => {
    // console.error('接口返回数据错误：' + error);
    return Promise.reject(error)
  },
)

export default service
