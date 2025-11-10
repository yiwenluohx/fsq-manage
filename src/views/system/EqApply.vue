<template>
  <!-- 用户申请设备 -->
  <div style="margin-top: 80px; text-align: center">
    <!-- <h2>不想再首页加太多内容，干干净净，你用起来也方便。注意：系统每逢小时整点会自动清理数据！</h2> -->
    <el-card body-style="padding: 15px">
      <!-- form表单查询start -->
      <el-form ref="QueryForm" :model="QueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="申请人姓名" prop="userName">
              <el-input
                v-model="QueryForm.userName"
                placeholder="请输入申请人姓名"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申请人部门" prop="departId">
              <el-input
                v-model="QueryForm.departId"
                placeholder="请输入申请人部门"
              />
            </el-form-item>
          </el-col>
          <el-col :span="5">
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
            <el-form-item label="申请状态">
              <el-select
                v-model="QueryForm.status"
                placeholder="请选择申请状态"
              >
               <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in eqStatus" :key="index"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申请日期" prop="timeRange">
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
      <el-button
        class="addbtn"
        type="primary"
        size="small"
        style="margin: 0 0 10px 20px"
        icon="el-icon-plus"
        @click="handleAdd('新增')"
        >新增</el-button
      >
      <el-table
        :data="tableData"
        border
        default-expand-all
        stripe
        style="width: 100%; margin-bottom: 20px"
      >
        <el-table-column
          prop="userName"
          label="申请人"
          width="100"
          align="center"
        />
        <el-table-column
          prop="orgName"
          label="所属部门"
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
          prop="deviceTypeTxt"
          label="设备类型"
          width="200"
          align="center"
        />
        <el-table-column
          prop="statusTxt"
          label="申请状态"
          width="120"
          align="center"
        />
        <el-table-column
          prop="updateTime"
          label="更新时间"
          width="200"
          align="center"
        />
        <el-table-column
          prop="updateBy"
          label="更新人"
          width="150"
          align="center"
        />
         <el-table-column
          prop="createTime"
          label="申请日期"
          width="200"
          align="center"
        />
        <el-table-column
          prop="remark"
          label="备注"
          width="200"
          align="center"
        />
        <el-table-column label="操作" width="210" align="left" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              icon="el-icon-edit"
              circle
              @click="handleEdit(scope.row)"
            />
            <el-button
              size="mini"
              type="danger"
              icon="el-icon-delete"
              circle
              @click="handleDelete(scope.row)"
            />
            <el-button
              size="mini"
              type="success"
              v-if="scope.row.status === 0"
              @click="handleDist(scope.row)"
            >
              审核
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

    <!-- 新增,编辑 -->
    <el-dialog
      :visible.sync="dialogFormVisible"
    >
      <el-form
        :model="dialogForm"
        ref="dialogForm"
        :rules="dialogFormRules"
        label-width="80px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="设备名称" prop="deviceName">
              <el-input
                v-model="dialogForm.deviceName"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="dialogForm.remark" label="备注描述"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="设备类型" prop="deviceType">
              <el-select
                v-model="dialogForm.deviceType"
                placeholder="请选择设备类型"
              >
                <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in eqTypes" :key="index"></el-option>
              </el-select>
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
  name: "EqApply",
  data() {
    return {
      tableData: [{}],
      queryFormRefName: "QueryForm",
      QueryForm: {
        deviceName: "",
        departId: null,
        deviceType: null,
        status: null,
        userName: "",
        startTime: "",
        endTime: "",
        timeRange:[],
        pageNum:1,
        pageSize:20,
      },
      pagination: {
        pageNum: 1,
        pageSize: 20,
        total: null,
      },
      dialogFormVisible: false,
      dialogForm: {
        id: 0,
        departId: 0,
        deviceType: 0,
        status: 0,
        userId: 0,
        createBy: "",
        createTime: "",
        remark: "",
        updateBy: "",
        updateTime: "",
        userName: "",
        deviceName: "",
      },
      dialogFormRules: {
        deviceName: [
          { required: true, message: "请输入设备名称", trigger: "blur" },
        ],
      },
      currentDo:'',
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
    getAllEqStatus(){
      let data = {},
      that = this;
      data.groupName = "申请状态";
      data.groupCode = "apply_status";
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
    submitQueryForm(){
      //条件查询
      this.getInfo();
    },
     getInfo() {
      let data = {},
        that = this;
      data.deviceName = this.QueryForm.deviceName;
      data.userName = this.QueryForm.userName;
      data.status = this.QueryForm.status==null?-1:Number(this.QueryForm.status);
      data.deviceType = this.QueryForm.deviceType==null?-1:Number(this.QueryForm.deviceType);
      data.departId = this.QueryForm.departId==null?-1:Number(this.QueryForm.departId);
      data.pageNum = Number(this.QueryForm.pageNum);
      data.pageSize = Number(this.QueryForm.pageSize);
      data.startTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[0]:this.QueryForm.startTime;
      data.endTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[1]:this.QueryForm.endTime;
      $.ajax({
        headers: {
          JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/ua/query",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          // console.log([res,res.data,res.data.records]);
          if (res.data.records && res.data.records.length > 0) {
            res.data.records.forEach((item) => {
              if (item.updateTime == null || item.updateTime == "") {
                item.updateTime = item.createTime;
              }
              // if (item.updateBy == null || item.updateBy == "") {
              //   item.updateBy = item.createBy;
              // }
            });
            console.log(res)
            that.tableData = res.data.records;
            console.log(that.tableData)
          }else{
            that.tableData =[];
          } 
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
    handleDelete(parame){
      let data = {},
      that = this;
      data.id = parame.id;
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/ua/delete",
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
      data.id = Number(parame.id);
      data.status = Number(parame.status);
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/ua/updateById",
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
    handleAdd(parame) {
      console.log(parame);
      this.dialogFormVisible = true;
      //新增时所有dialogform表单数据置空
      this.$set(this.dialogForm, "username", "");
      this.$set(this.dialogForm, "phone", "");
      this.$set(this.dialogForm, "email", "");
      this.currentDo ='add';
    },
    handleEdit(parame) {
      console.log(parame);
      this.dialogFormVisible = true;
      //新增时所有dialogform表单数据置空
      this.$set(this.dialogForm, "createBy", parame.createBy);
      this.$set(this.dialogForm, "createTime", parame).createTime;
      this.$set(this.dialogForm, "remark", parame.remark);
      this.$set(this.dialogForm, "id", parame.id);
      this.$set(this.dialogForm, "departId", parame.departId);
      this.$set(this.dialogForm, "deviceType", parame.deviceType);
      this.$set(this.dialogForm, "status", parame.status);
      this.$set(this.dialogForm, "userId", parame.userId);
      this.$set(this.dialogForm, "updateBy", parame.updateBy);
      this.$set(this.dialogForm, "updateTime", parame.updateTime);
      this.$set(this.dialogForm, "userName", parame.userName);
      this.$set(this.dialogForm, "deviceName", parame.deviceName);
      this.currentDo ='edit';
    },
    submitDialogForm() {
      this.dialogFormVisible = false;
      let data = {},
        that = this;
      if(that.currentDo=='add'){
        data.createBy = this.dialogForm.createBy;
        data.createTime = this.dialogForm.createTime;
        data.id = Number(this.dialogForm.id);
        data.deviceType = Number(this.dialogForm.deviceType);
        data.departId = this.dialogForm.departId==null?-1:Number(this.dialogForm.departId);
        data.userId = this.dialogForm.userId==null?0:Number(this.dialogForm.userId);
        data.status = Number(this.dialogForm.status);
        data.deviceName = this.dialogForm.deviceName;
        data.remark = this.dialogForm.remark;
        data.updateBy = this.dialogForm.updateBy;
        data.updateTime = this.dialogForm.updateTime;
        data.userName = this.dialogForm.userName;
      }else{
        data.id = Number(this.dialogForm.id);
        data.deviceType = Number(this.dialogForm.deviceType);
        data.deviceName = this.dialogForm.deviceName;
        data.remark = this.dialogForm.remark;
      }

      let tempurl = backendServer +"/ua/"+(that.currentDo=='add'?'add':'update');
      
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: tempurl,
        data: JSON.stringify(data),
        async: true,
        dataType: "json",
        contentType: "application/json;charset=utf-8",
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
.el-form-item__label {
  white-space: nowrap;
}
</style>