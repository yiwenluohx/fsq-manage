import {jwtServerInstance} from "../index";
//form表单提交使用
import qs from	'qs'

export const queryCaseWithPage = (queryform,pagination) => {
    return jwtServerInstance.request({
      url:'/web/case/page',
      method:'post',
      data: {
        caseType: queryform.caseType,
        caseBelongType: queryform.caseBelongType,
        title: "",
        startTime: queryform.timeRange[0],
        endTime: queryform.timeRange[1],
        pageNum: pagination.pageNum,
        pageSize: pagination.pageSize
      }
    })
  }

    //参数配置列表查询接口
  export const queryCaseBelongType =
    (code) => {
        return jwtServerInstance.request({
        url:'/web/case/query/businessType',
        method:'post',
        data: { param: code}   
    })
  }
  
  //更新
  export const updateCase = (caseForm) => {
    return jwtServerInstance.request({
      url:'/web/case/update',
      method:'post',
      data: caseForm
    })
  }
  
  //新增
  export const addCase = (caseForm) => {
    return jwtServerInstance.request({
      url:'/web/case/add',
      method:'post',
      data: caseForm
    })
  }
  
  //删除
  export const deleteCase = (deleteId) => {
    return jwtServerInstance.request({
      url:'/web/case/delete',
      method:'post',
      data: {param:deleteId}
    })
  }