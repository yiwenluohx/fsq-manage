import { param } from "jquery";
import {jwtServerInstance} from "../index";

export const queryTaskWithPage = (queryform,pagination) => {
    return jwtServerInstance.request({
      url:'/web/task/page',
      method:'post',
      data: {
        taskName: "",
        status: queryform.status,
        source: queryform.source,
        startTime: queryform.timeRange[0],
        endTime: queryform.timeRange[1],
        pageNum: pagination.pageNum,
        pageSize: pagination.pageSize
      }
    })
  }

  export const queryTaskDetail = (rowId) => {
    return jwtServerInstance.request({
      url:'/web/task/detail',
      method:'post',
      data: {param:rowId}
    })
  }

   //新增
   export const addTask = (taskForm) => {
    return jwtServerInstance.request({
      url:'/web/task/add',
      method:'post',
      data:taskForm
    })
  }
  
  //更新
  export const updateTask = (taskForm) => {
    return jwtServerInstance.request({
      url:'/web/task/update',
      method:'post',
      data: taskForm
    })
  }

  export const queryLawConsultant = () => {
    return jwtServerInstance.request({
      url:'/web/user/role/query',
      method:'post',
      data: {
        param: "consultant"
      }
    })
  }
  
