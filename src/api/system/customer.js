import {jwtServerInstance} from "../index";
//form表单提交使用
import qs from	'qs'

export const queryUserWithPage = (queryform,pagination) => {
    return jwtServerInstance.request({
      url:'/web/customer/page',
      method:'post',
      data: {
        nickName: queryform.nickName,
        mobile: queryform.mobile,
        isVip: queryform.isVip,
        startTime: queryform.timeRange[0],
        endTime: queryform.timeRange[1],
        pageNum: pagination.pageNum,
        pageSize: pagination.pageSize
      }
    })
  }

  export const queryUserByMobile = (mobile) => {
    return jwtServerInstance.request({
      url:'/web/customer/queryByMobile',
      method:'post',
      data: {param:mobile}
    })
  }
  
  //更新
  export const updateUser = (userForm) => {
    return jwtServerInstance.request({
      url:'/web/customer/update',
      method:'post',
      data: {
        userId: userForm.id,
        isVip: userForm.isVip
      }
    })
  }