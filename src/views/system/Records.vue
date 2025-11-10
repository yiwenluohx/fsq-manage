<template>
<!-- 用户维修记录-->
  <div style="margin-top: 80px; text-align: center">
    <!-- <h2>不想再首页加太多内容，干干净净，你用起来也方便。注意：系统每逢小时整点会自动清理数据！</h2> -->
    <el-card body-style="padding: 15px">
      <!-- form表单查询start -->
      <el-form ref="QueryForm" :model="QueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="5">
            <el-form-item label="设备名称" prop="deviceName">
              <el-input
                v-model="QueryForm.deviceName"
                placeholder="请输入设备名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="维修人姓名" prop="repairName">
              <el-input
                v-model="QueryForm.repairName"
                placeholder="请输入维修人姓名"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="状态">
              <el-select v-model="QueryForm.status" placeholder="请选择状态">
                <el-option label="全部" value=""></el-option>
                <el-option label="待审批" value="0"></el-option>
                <el-option label="已审批" value="1"></el-option>
                <el-option label="审批未通过" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="维修开始日期" prop="timeRange">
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
          label="维修人姓名"
          width="200"
          align="center"
        />
        <el-table-column
          prop="repairFee"
          label="维修费用"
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
          prop="remark"
          label="维修备注"
          width="150"
          align="center"
        />
        <el-table-column
          prop="repairTime"
          label="维修时间"
          width="200"
          align="center"
        />
        <el-table-column label="操作" width="300" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="success"
              @click="handleDist(scope.row)"
            >
              维修
            </el-button>
            <el-button
              size="mini"
              type="success"
              @click="handleDone(scope.row)"
            >
              完成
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
  </div>
</template>

<script>
import $ from "jquery";
import qs from	'qs'
import  { backendServer }  from '@/api/index'
import { pwdIsDefault } from "@/api/system/sys_user";
export default {
  name: "Records",
  data() {
    return {
      tableData: [{}],
      queryFormRefName: "QueryForm",
      QueryForm: {
        deviceName: "",
        repairName: "",
        startTime: "",
        endTime: "",
        status: null,
        timeRange: ["", ""],
        pageNum: 1,
        pageSize: 20,
      },
      pagination: {
        pageNum: 1,
        pageSize: 20,
        total: null,
      },
    };
  },
  created: function () {
    this.getInfo();
  },
  methods: {
    submitQueryForm(){
      //条件查询
      this.getInfo();
    },
     getInfo() {
      let data = {},
        that = this;
      data.deviceName = this.QueryForm.deviceName;
      data.repairName = this.QueryForm.repairName;
      data.status = this.QueryForm.status==null?-1:Number(this.QueryForm.status);
      data.pageNum = Number(this.QueryForm.pageNum);
      data.pageSize = Number(this.QueryForm.pageSize);
      data.startTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[0]:this.QueryForm.startTime;
      data.endTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[1]:this.QueryForm.endTime;
      $.ajax({
        headers: {
          JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/dr/query",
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
          } else {
            that.tableData = [];
          }
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
    handleDone(parame){
      let data = {},
      that = this;
      data.id = parame.id;
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/dr/endRepair",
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
    handleDist(parame) {
      //审核
      let data = {},
      that = this;
      data.id = parame.id;
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/dr/updateById",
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

<style>
.addbtn {
  float: right;
}
.el-form-item__label{
  white-space: nowrap;
}
</style>