import request from "@/utils/request";
import ruoyirequest from '@/utils/ruoyiRequest'

// ruoyirequest 用户登录请求
// request 业务接口请求
export const getAxios = url => {
  return request({
    url,
    method: "get"
  });
};
