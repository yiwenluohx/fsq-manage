import {jwtServerInstance} from "../index";
//form表单提交使用
import qs from	'qs'

export const queryDetectionWithPage = (queryform,pagination) => {
    return jwtServerInstance.request({
      url:'/web/detection/page',
      method:'post',
      data: {
        companyName: queryform.companyName,
        mobile: queryform.mobile,
        linkMan: queryform.linkMan,
        startTime: queryform.timeRange[0],
        endTime: queryform.timeRange[1],
        pageNum: pagination.pageNum,
        pageSize: pagination.pageSize
      }
    })
  }
  
  //更新
  export const updateDetection = (detectionForm) => {
    return jwtServerInstance.request({
      url:'/web/detection/update',
      method:'post',
      data: {
        detectionId: detectionForm.id,
        status: detectionForm.status
      }
    })
  }