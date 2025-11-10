<template>
  <!--品牌侵权检测-->
  <div>
    <el-card body-style="padding: 0">
      <!-- form表单查询start -->
      <el-form ref="detectionQueryForm" :model="detectionQueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="5">
            <el-form-item label="检测公司:" prop="companyName">
              <el-input id="companyName" v-model="detectionQueryForm.companyName" placeholder="请输入公司名称" />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="联系人:" prop="linkMan">
              <el-input id="linkMan" v-model="detectionQueryForm.linkMan" placeholder="请输入联系人" />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="手机号码:" prop="mobile">
              <el-input id="mobile" v-model="detectionQueryForm.mobile" placeholder="请输入手机号码" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
           <el-form-item label="创建日期:" prop="timeRange">
              <el-date-picker
                v-model="detectionQueryForm.timeRange"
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
                         @click="resetQueryForm('detectionQueryForm')" icon="el-icon-refresh">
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
            <el-table-column prop="companyName" label="检测公司" width="240" align="center"/>
            <el-table-column prop="linkMan" label="联系人" width="120" align="center"/>
            <el-table-column prop="mobile" label="手机号码" width="120" align="center"/>
            <el-table-column prop="detectionContent" label="检测内容" width="320" align="center"/>
            <el-table-column prop="statusTxt" label="状态" width="320" align="center"/>
            <el-table-column prop="createTime" label="创建时间" width="230" align="center" />
            <el-table-column label="操作" width="100" align="center" fixed="right">
              <template slot-scope="scope">
                 <el-button type="text" v-if="!scope.row.status" @click="handleStartEdit(scope.$index, scope.row,'已处理')" size="medium">处理</el-button>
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
import {queryDetectionWithPage, updateDetection} from '../../api/system/infringementDetection'
import MixinCUD from '@/components/MixinCUD'

export default {
  name: "detection",
  mixins: [MixinCUD],
  data() {
    return {
      tableData: [],
      queryFormRefName:"detectionQueryForm",
      detectionQueryForm: {
        companyName: "",
        mobile: "",
        linkMan: "",
        timeRange: ["",""]
      },
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: null,
      },
      dialogForm: {
        id: 0,
        status: null
      },
      formLabelWidth: '100px'
    };
  },
  methods: {
    getData(){
      queryDetectionWithPage(this.detectionQueryForm,this.pagination)
        .then(res => { this.setData(res)})
    },
    updateData(){
      updateDetection(this.dialogForm)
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
        this.$confirm(desc + ":["+row.companyName+"]品牌侵权检测?")
          .then(_ => {
            this.resetDialogForm()
            this.dialogForm = {...row}
            this.updateData();
          });
    },
  },
  beforeRouteEnter(to, from, next) {
    queryDetectionWithPage({companyName: "", mobile: "", linkMan: "", timeRange: ["",""]}, {pageNum: 1, pageSize: 10}).then(res => {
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