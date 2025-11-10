import  { jwtServerInstance }  from '../index'
import {getTokenUser} from "@/lib/utils";
import qs from	'qs'

//JWT登录认证接口
export const login = (userName,passWord) => {
  return jwtServerInstance.request({
    url:'/web/user/login',
    method:'post',
    data:{
      userName: userName,
      password: passWord
    }
  })
}
//JWT令牌刷新接口
export const refreshToken = () => {
  return jwtServerInstance.request({
    url:'/web/user/refresh/token',
    method:'post'
  })
}

//获取用户信息接口(个人中心)
export const getUserInfo = () => {
  return jwtServerInstance.request({
    url:'/web/user/info',
    method:'post',
  })
}


//=====================用户管理接口开始========================
//用户列表查询接口
export const getUsers = (queryform,pagination) => {
  return jwtServerInstance.request({
    url:'/web/user/page/query',
    method:'post',
    data: {
      orgId: queryform.orgId,
      userName: queryform.userName,
      phone: queryform.phone,
      email: queryform.email,
      status: queryform.enabled,
      startTime: queryform.timeRange[0],
      endTime: queryform.timeRange[1],
      pageNum: pagination.pageNum,
      pageSize: pagination.pageSize
    }
  })
}

//新增一条sys_user数据记录
export const addUser = (userForm) => {
  return jwtServerInstance.request({
    url:'/web/user/add',
    method:'post',
    data:userForm
  })
}

//更新sys_user的一条数据记录
export const updateUser = (userForm) => {
  return jwtServerInstance.request({
    url:'/web/user/update',
    method:'post',
    data:userForm
  })
}

//删除一条sys_user数据记录
export const deleteUser = (deleteId) => {
  return jwtServerInstance.request({
    url:'/web/user/delete',
    method:'post',
    data: {param:deleteId}
  })
}

//重置用户密码
export const resetUserPwd = (userId) => {
  return jwtServerInstance.request({
    url:'/web/user/pwd/reset',
    method:'post',
    data:{param:userId}
  })
}

//sys_user数据记录的enabled字段
export const changeEnabled = (userId) => {
  return jwtServerInstance.request({
    url:'/web/user/enabled/change',
    method:'post',
    data:{param:userId}
  })
}



//判断当前用户是否仍在使用默认密码，没做修改
export const pwdIsDefault = () => {
  return jwtServerInstance.request({
    url:'/sysuser/pwd/isdefault',
    method:'post',
    data:qs.stringify({
      username:getTokenUser()
    })
  })
}


//修改密码
export const changeUserPwd = (oldPass,newPass) => {
  return jwtServerInstance.request({
    url:'/web/user/pwd/change',
    method:'post',
    data:{
      oldPass:oldPass,
      newPass:newPass
    }
  })
}



