import { ElMessage, ElMessageBox } from 'element-plus'

export const useMessage = () => {
  const message = (msg, type = 'success', options = {}) => {
    ElMessage({
      message: msg,
      type,
      ...options,
    })
  }
  const confirm = (message, title = '提示', options = {}) => {
    return ElMessageBox.confirm(message, title, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      ...options,
    })
  }
  return { message, confirm }
}
/**
 * import { useMessage } from '@/hooks/message'
 * const { message } = useMessage()
 * message('接口异常', 'error')
 */
