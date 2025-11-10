import {jwtServerInstance} from "../index";
//form表单提交使用
import qs from	'qs'

export const queryTemplateWithPage = (queryform,pagination) => {
    return jwtServerInstance.request({
      url:'/web/template/page',
      method:'post',
      data: {
        templateName: queryform.templateName,
        templateType: queryform.templateType,
        industry: queryform.industry,
        startTime: queryform.timeRange[0],
        endTime: queryform.timeRange[1],
        pageNum: pagination.pageNum,
        pageSize: pagination.pageSize
      }
    })
  }

   //类型列表查询接口
   export const queryTemplateDict = (code) => {
       return jwtServerInstance.request({
         url:'/web/template/query/dict',
         method:'post',
         data: { param: code}   
        })
    }
  
  //更新
  export const updateTemplate = (templateForm) => {
    return jwtServerInstance.request({
      url:'/web/template/update',
      method:'post',
      data:templateForm
    })
  }
  
  //新增
  export const addTemplate = (templateForm) => {
    return jwtServerInstance.request({
      url:'/web/template/add',
      method:'post',
      data:templateForm
    })
  }
  
  //删除
  export const deleteTemplate = (deleteId) => {
    return jwtServerInstance.request({
      url:'/web/template/delete',
      method:'post',
      data: {param:deleteId}
    })
  }