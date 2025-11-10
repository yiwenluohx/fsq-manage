<template>
  <!--客户管理-->
  <div>
    <el-card body-style="padding: 0">
      <!-- form表单查询start -->
      <el-form ref="userQueryForm" :model="userQueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="5">
            <el-form-item label="用户昵称:" prop="nickName">
              <el-input id="nickName" v-model="userQueryForm.nickName" placeholder="请输入昵称" />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="手机号:" prop="mobile">
              <el-input id="mobile" v-model="userQueryForm.mobile" placeholder="请输入手机号" />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="是否vip:" prop="isVip">
               <el-select v-model="userQueryForm.isVip" placeholder="请选择是否vip">
                <el-option :label="item.desc" :value="item.id" v-for="(item,index) in vipList" :key="index" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
           <el-form-item label="创建日期:" prop="timeRange">
              <el-date-picker
                v-model="userQueryForm.timeRange"
                type="daterange"
                value-format="yyyy-MM-dd HH:mm:ss"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="2">
            <el-form-item>
              <el-button type="primary" size="small"
                         @click="submitQueryForm()" icon="el-icon-search">
                查询</el-button>
              <el-button type="primary" size="small" plain
                         @click="resetQueryForm('userQueryForm')" icon="el-icon-refresh">
                重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- form表单查询end -->
    </el-card>
    <!-- table数据start -->
    <el-card>
      <el-table :data="tableData" border default-expand-all stripe style="width: 100%;margin-bottom: 20px;">
            <el-table-column prop="nickName" label="用户昵称" width="240" align="center"/>
            <el-table-column prop="mobile" label="手机号" width="180" align="center"/>
            <el-table-column prop="downloadNum" label="可用下载次数" width="130" align="center"/>
            <el-table-column prop="isVipText" label="是否vip" width="130" align="center"/>
            <el-table-column prop="createTime" label="创建时间" width="230" align="center" />
            <el-table-column label="操作" width="200" align="center" fixed="right">
              <template slot-scope="scope">
                 <el-button type="text" v-if="scope.row.isVip" @click="handleStartEdit(scope.$index, scope.row,'关闭vip')" size="medium">关闭vip</el-button>
                 <el-button type="text" v-if="!scope.row.isVip" @click="handleStartEdit(scope.$index, scope.row,'开通vip')" size="medium">开通vip</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            :page-sizes="[10, 20, 30, 50]"
            layout="total, sizes, prev, pager, next, jumper"
            :current-page="pagination.pageNum"
            :page-size="pagination.pageSize"
            :total="pagination.total"
            @size-change="handlePageSizeChange"
            @current-change="handlePageNumChange"
            background
            style="float: right;margin-bottom: 10px">
          </el-pagination>
    </el-card>
    <!-- table数据end -->
  </div>
</template>

<script>
import {queryUserWithPage, updateUser} from '../../api/system/customer'
import MixinCUD from '@/components/MixinCUD'

export default {
  name: "customer",
  mixins: [MixinCUD],
  data() {
    return {
      tableData: [],
      queryFormRefName:"userQueryForm",
      vipList:[
        { id:0, desc:'非vip'},
        { id:1, desc:'vip'}
      ],
      userQueryForm: {
        nickName: "",
        mobile: "",
        isVip: null,
        timeRange: ["",""]
      },
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: null,
      },
      dialogForm: {
        id: 0,
        isVip: null
      },
      formLabelWidth: '100px'
    };
  },
  methods: {
    getData(){
      queryUserWithPage(this.userQueryForm,this.pagination)
        .then(res => { this.setData(res)})
    },
    updateData(){
      updateUser(this.dialogForm)
        .then(res => {
          this.$message({message: "操作成功", type: 'success'});
          this.submitQueryForm();
        })
    },
    handlePageSizeChange(val){
      this.pagination.pageSize = val;
      this.submitQueryForm()
    },
    handlePageNumChange(val){
      this.pagination.pageNum = val;
      this.submitQueryForm()
    },
    setData(res) {
      if (res.success) {
          this.tableData = res.data.records
          this.pagination.pageSize = res.data.pageSize
          this.pagination.total = parseInt(res.data.total) 
       }
    },
    handleStartEdit(index, row, desc){
        this.$confirm(desc + ":["+row.nickName+"]?")
          .then(_ => {
            this.resetDialogForm()
            this.dialogForm = {...row}
            this.updateData();
          });
    },
  },
  beforeRouteEnter(to, from, next) {
    queryUserWithPage({nickName: "", mobile: "", isVip: null, timeRange: ["",""]}, {pageNum: 1, pageSize: 10}).then(res => {
      next(vm => vm.setData(res))
    })
  }
};
</script>

<style scoped>
  .el-form {
    margin-top: 20px;
  }
</style>