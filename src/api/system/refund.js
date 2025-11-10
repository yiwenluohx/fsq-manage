import {jwtServerInstance} from "../index";
//form表单提交使用
import qs from	'qs'

export const queryRefundWithPage = (queryform,pagination) => {
    return jwtServerInstance.request({
      url:'/web/refund/page',
      method:'post',
      data: {
        industryName: queryform.industryName,
        startTime: queryform.timeRange[0],
        endTime: queryform.timeRange[1],
        pageNum: pagination.pageNum,
        pageSize: pagination.pageSize
      }
    })
  }
  
  //更新
  export const updateRefund = (refundForm) => {
    return jwtServerInstance.request({
      url:'/web/refund/update',
      method:'post',
      data:refundForm
    })
  }
  
  //新增
  export const addRefund = (refundForm) => {
    return jwtServerInstance.request({
      url:'/web/refund/add',
      method:'post',
      data:refundForm
    })
  }
  
  //删除
  export const deleteRefund = (deleteId) => {
    return jwtServerInstance.request({
      url:'/web/refund/delete',
      method:'post',
      data: {param:deleteId}
    })
  }