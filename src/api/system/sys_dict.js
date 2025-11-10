
import {jwtServerInstance} from "../index";
import qs from	'qs'

//查询所有数据字典项
export const getAllSysDict = () => {
    return jwtServerInstance.request({
        url:'/web/dict/all',
        method:'post'
    })
}

export const getDictGroup = () => {
    return jwtServerInstance.request({
        url:'/web/dict/group',
        method:'post'
    })
}

//参数配置列表查询接口
export const getSysDict =
           (groupCode) => {
    return jwtServerInstance.request({
        url:'/web/dict/query',
        method:'post',
        data: { param: groupCode}   
    })
}

//更新sys_dict的一条数据记录
export const updateSysDict = (dialogForm) => {
    return jwtServerInstance.request({
        url:'/web/dict/update',
        method:'post',
        data:dialogForm
    })
}

//新增一条sys_dict数据记录
export const addSysDict = (dialogForm) => {
    return jwtServerInstance.request({
        url:'/web/dict/add',
        method:'post',
        data:dialogForm
    })
}

//删除一条sys_dict数据记录
export const deleteSysDict = (deleteId) => {
    return jwtServerInstance.request({
        url:'/web/dict/delete',
        method:'post',
        data: {param:deleteId}
    })
}