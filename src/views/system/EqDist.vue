<template>
<!-- 设备分配表 -->
  <div style="margin-top: 80px; text-align: center">
    <!-- <h2>不想再首页加太多内容，干干净净，你用起来也方便。注意：系统每逢小时整点会自动清理数据！</h2> -->
    <el-card body-style="padding: 15px">
      <!-- form表单查询start -->
      <el-form ref="QueryForm" :model="QueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="设备名称" prop="deviceName">
              <el-input
                v-model="QueryForm.deviceName"
                placeholder="请输入设备名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="设备类型">
              <el-select v-model="QueryForm.deviceType" placeholder="请选择设备类型">
                <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in eqTypes" :key="index"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="设备状态">
              <el-select
                v-model="QueryForm.status"
                placeholder="请选择设备状态"
              >
                <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in eqStatus" :key="index"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="分配日期" prop="timeRange">
              <el-date-picker
                v-model="QueryForm.timeRange"
                type="daterange"
                value-format="yyyy-MM-dd hh:mm:ss"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="6" padding="0 20px">
            <el-button
              type="primary"
              size="small"
              @click="submitQueryForm()"
              icon="el-icon-search"
            >
              查询</el-button
            >
            <!-- <el-button
              type="primary"
              size="small"
              plain
              @click="resetQueryForm('QueryForm')"
              icon="el-icon-refresh"
            >
              重置</el-button
            > -->
          </el-col>
        </el-row>
      </el-form>
      <!-- form表单查询end -->
    </el-card>
    <!-- table数据start -->
    <el-card>
      <el-table
        :data="tableData"
        border
        default-expand-all
        stripe
        style="width: 100%; margin-bottom: 20px"
      >
        <el-table-column
          prop="deviceNo"
          label="设备编号"
          width="100"
          align="center"
        />
        <el-table-column
          prop="deviceName"
          label="设备名称"
          width="200"
          align="center"
        />
        <el-table-column
          prop="userName"
          label="员工姓名"
          width="200"
          align="center"
        />
        <el-table-column
          prop="orgName"
          label="所属部门"
          width="200"
          align="center"
        />
        <el-table-column
          prop="statusTxt"
          label="状态"
          width="120"
          align="center"
        />
        <el-table-column
          prop="allocateTime"
          label="分配日期"
          width="150"
          align="center"
        />
        <el-table-column
          prop="allocator"
          label="分配人"
          width="150"
          align="center"
        />
        <el-table-column label="操作" width="300" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="success"
              @click="handleDist(scope.row,0)"
            >
              维修申请
            </el-button>
             <el-button
              size="mini"
              type="success"
              @click="handleDist(scope.row,1)"
            >
              报废申请
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        :page-sizes="[20, 50, 100, 200]"
        layout="total, sizes, prev, pager, next, jumper"
        :current-page="pagination.pageNum"
        :page-size="pagination.pageSize"
        :total="pagination.total"
        background
        style="float: right; margin-bottom: 10px"
      >
      </el-pagination>
    </el-card>
    <!-- table数据end -->

    <!-- 备注信息 -->
    <el-dialog
      :visible.sync="dialogFormVisible"
    >
      <el-form
        :model="dialogForm"
        ref="dialogForm"
        label-width="80px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="申请备注" prop="remark">
              <el-input v-model="dialogForm.remark" label="申请备注"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="submitDialogForm()" size="mini" type="primary"
          >确 定</el-button
        >
        <el-button @click="dialogFormVisible = false" size="mini"
          >取 消</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import $ from "jquery";
import qs from	'qs'
import  { backendServer }  from '@/api/index'
import { pwdIsDefault } from "@/api/system/sys_user";
export default {
  name: "EqDist",
  data() {
    return {
      tableData: [{}],
      queryFormRefName: "QueryForm",
      QueryForm: {
        deviceName: "",
        endTime: "",
        startTime: "",
        deviceType: null,
        status: null,
        timeRange: [],
        pageNum: 1,
        pageSize: 20,
      },
      pagination: {
        pageNum: 1,
        pageSize: 20,
        total: null,
      },
      dialogFormVisible: false,
      dialogRefName: "dialogForm",
      dialogForm: {
        remark: "",
      },
      id:null,
      type:null,
       eqTypes:[],
       eqStatus:[]
    };
  },
  created: function () {
    this.getAllEqType();
    this.getAllEqStatus();
    this.getInfo();
  },
  methods: {
    getAllEqStatus(){
      let data = {},
      that = this;
      data.groupName = "设备状态";
      data.groupCode = "device_status";
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/sysdict/query",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          var resData = res.data;
          if (res.code == 200) {
            that.eqStatus = res.data;
          } else {
            that.$message({
              message: res.messageg,
              type: "warning",
            });
          }
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
    getAllEqType(){
      let data = {},
      that = this;
      data.groupName = "设备类型";
      data.groupCode = "device_type";
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/sysdict/query",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          var resData = res.data;
          if (res.code == 200) {
            that.eqTypes = res.data;
          } else {
            that.$message({
              message: res.messageg,
              type: "warning",
            });
          }
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
    submitQueryForm(){
      //条件查询
      this.getInfo();
    },
     getInfo() {
       console.log(this.QueryForm.timeRange)
      let data = {},
        that = this;
      data.deviceName = this.QueryForm.deviceName;
      data.status = this.QueryForm.status==null?-1:Number(this.QueryForm.status);
      data.deviceType = this.QueryForm.deviceType==null?-1:Number(this.QueryForm.deviceType);
      data.pageNum = Number(this.QueryForm.pageNum);
      data.pageSize = Number(this.QueryForm.pageSize);
      data.startTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[0]:this.QueryForm.startTime;
      data.endTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[1]:this.QueryForm.endTime;
      $.ajax({
        headers: {
          JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/dal/query",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          if (res.data.records && res.data.records.length > 0) {
            res.data.records.forEach((item) => {
              if (item.updateTime == null || item.updateTime == "") {
                item.updateTime = item.createTime;
              }
              if (item.updateBy == null || item.updateBy == "") {
                item.updateBy = item.createBy;
              }
            });
            that.tableData = res.data.records;
            that.msg = null;
          } else{
            that.tableData =[];
          } 
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
    handleDist(parame,type) {
      // console.log(parame);
      //申请
      this.dialogFormVisible =true;
       this.id = parame.id;
       this.type =Number(type);
    },
    submitDialogForm() {
      this.dialogFormVisible = false;
      let data = {},
        that = this;
      data.id = that.id;
      data.type = Number(that.type);
      data.remark = this.dialogForm.remark;
      let tempurl = backendServer +"/dal/apply";
      
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: tempurl,
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          var resData = res.data;
          if (res.code == 200) {
            that.$message({
                  type: "success",
                  message: "操作成功～",
                });
          } else {
            that.$message({
              message: res.messageg,
              type: "warning",
            });
          }
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
  },
};
</script>

<style scoped>
.addbtn {
  float: right;
}
</style>