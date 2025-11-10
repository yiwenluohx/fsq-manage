<template>
<!-- 设备列表 -->
  <div style="margin-top: 80px; text-align: center">
    <!-- <h2>不想再首页加太多内容，干干净净，你用起来也方便。注意：系统每逢小时整点会自动清理数据！</h2> -->
    <el-card body-style="padding: 15px">
      <!-- form表单查询start -->
      <el-form ref="QueryForm" :model="QueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="设备编号" prop="deviceNo">
              <el-input
                v-model="QueryForm.deviceNo"
                placeholder="请输入设备编号"
              />
            </el-form-item>
          </el-col>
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
            <el-form-item label="入库日期" prop="timeRange">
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
          prop="deviceModel"
          label="设备型号"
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
          prop="manufacturer"
          label="生产厂商"
          width="120"
          align="center"
        />
        <el-table-column
          prop="supplier"
          label="供应商"
          width="150"
          align="center"
        />
        <el-table-column
          prop="price"
          label="购买价格"
          width="150"
          align="center"
        />
        <el-table-column prop="email" label="状态" width="150" align="center" />
        <el-table-column
          prop="inboundTime"
          label="入库时间"
          width="200"
          align="center"
        />
        <el-table-column label="操作" width="300" align="center" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              icon="el-icon-edit"
              circle
              @click="handleEdit(scope.row)"
              v-if="scope.row.status==0"
            />
            <el-button
              size="mini"
              type="danger"
              icon="el-icon-delete"
              circle
              @click="handleDelete(scope.row)"
              v-if="scope.row.status==0"
            />
            <el-button
              size="mini"
              type="success"
              @click="handleDist(scope.row)"
              v-if="scope.row.status==0"
            >
              分配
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
              <el-input v-model="dialogForm.deviceName" label="设备名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备编号" prop="deviceNo">
              <el-input v-model="dialogForm.deviceNo" label="设备编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="设备型号" prop="deviceModel">
              <el-input
                v-model="dialogForm.deviceModel"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>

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
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="设备功率" prop="devicePower">
              <el-input v-model="dialogForm.devicePower" label="设备功率"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="生产商" prop="deviceProd">
              <el-input v-model="dialogForm.deviceProd" label="生产商"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
         <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="供应商" prop="deviceSupplier">
              <el-input v-model="dialogForm.deviceSupplier" label="供应商"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出厂日期" prop="deviceMfg">
              <el-date-picker
                v-model="dialogForm.deviceMfg"
                type="date"
                placeholder="选择设备出厂日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="购买价格" prop="price">
              <el-input  v-model="dialogForm.price" label="购买价格"></el-input>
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

    <!-- 分配 -->
    <el-dialog title="分配" :visible.sync="DialogVisible">
      <el-checkbox-group v-model="checkedPeopele">
        <!-- <el-checkbox :label="item.id" v-for="(item,index) in allPeople" :key="index">{{item.userName}}</el-checkbox> -->
        <el-radio :label="item.id"  v-model="checkedPeopele"  v-for="(item,index) in allPeople" :key="index">{{item.userName}}</el-radio>
      </el-checkbox-group>
      <el-button
        type="primary"
        size="small"
        style="float: right"
        @click="saveDist"
      >
        保存分配
      </el-button>
    </el-dialog>
  </div>
</template>

<script>
import $ from "jquery";
import qs from	'qs'
import  { backendServer }  from '@/api/index'
import { pwdIsDefault } from "@/api/system/sys_user";
export default {
  name: "EqList",
  data() {
    return {
      tableData: [{}],
      queryFormRefName: "QueryForm",
      QueryForm: {
        deviceName: "",
        deviceNo: "",
        endTime: "",
        startTime: "",
        deviceType: null,
        status: null,
        timeRange:[],
        pageNum: 1,
        pageSize: 20,
      },
      pagination: {
        pageNum: 1,
        pageSize: 20,
        total: null,
      },
      filterText: "",
      orgData: [],
      defaultProps: {
        children: "children",
        label: "orgName",
      },
      dialogFormVisible: false,
      dialogTitle: "",
      dialogRefName: "dialogForm",
      dialogForm: {
        id: null,
        deviceType: null,
        price: null,
        status: null,
        deviceMfg: "",
        deviceModel: "",
        deviceName: "",
        deviceNo: null,
        devicePower: null,
        deviceProd: null,
        deviceSupplier: null,
      },
      dialogFormRules: {
        deviceName: [
          { required: true, message: "请输入设备名称", trigger: "blur" },
        ],
      },
      DialogVisible: false, //分配弹窗
      curEqNumber: null, //当前分配设备
      checkedPeopele:null,
      eqTypes:[],
      Curparame:null,
      allPeople:[],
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
    getAllpeople(id){//获取所有待分配人员
      let data = {},
      that = this;
      data.id = id;
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/di/getAllocateUsers",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          var resData = res.data;
          if (res.code == 200) {
            that.allPeople = res.data;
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
      //  console.log(this.QueryForm.timeRange);
      let data = {},
        that = this;
      data.deviceName = this.QueryForm.deviceName;
      data.deviceNo = this.QueryForm.deviceNo;
      data.status = this.QueryForm.status==null?0:Number(this.QueryForm.status);
      data.deviceType = this.QueryForm.deviceType==null?0:Number(this.QueryForm.deviceType);
      data.pageNum = Number(this.QueryForm.pageNum);
      data.pageSize = Number(this.QueryForm.pageSize);
      data.startTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[0]:this.QueryForm.startTime;
      data.endTime = this.QueryForm.timeRange.length>0?this.QueryForm.timeRange[1]:this.QueryForm.endTime;
      $.ajax({
        headers: {
          JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/di/query",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          if (res.data.records && res.data.records.length > 0) {
            res.data.records.forEach((item) => {
              if (item.updateTime == null || item.updateTime == "") {
                item.updateTime = item.createTime;
              }
              // if (item.updateBy == null || item.updateBy == "") {
              //   item.updateBy = item.createBy;
              // }
            });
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
        url: backendServer + "/di/delete",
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
      this.DialogVisible = true;
      this.Curparame = parame;
      this.checkedPeopele = null;
      this.getAllpeople(parame.id);
    },
    handleAdd(parame) {
      console.log(parame);
      this.dialogFormVisible = true;
      //新增时所有dialogform表单数据置空
      this.$set(this.dialogForm, "createBy", "");
      this.$set(this.dialogForm, "createTime", "");
      this.$set(this.dialogForm, "deviceMfg", "");
      this.$set(this.dialogForm, "deviceModel", "");
      this.$set(this.dialogForm, "deviceName", "");
      this.$set(this.dialogForm, "deviceNo", "");
      this.$set(this.dialogForm, "devicePower", "");
      this.$set(this.dialogForm, "deviceProd", "");
      this.$set(this.dialogForm, "deviceSupplier", "");
      this.$set(this.dialogForm, "updateBy", "");
      this.$set(this.dialogForm, "updateTime", "");
      this.$set(this.dialogForm, "id", null);
      this.$set(this.dialogForm, "price", null);
      this.$set(this.dialogForm, "status", null);
      this.$set(this.dialogForm, "deviceType", null);
      this.currentDo ='add';
    },
    handleEdit(parame) {
      console.log(parame);
      this.dialogFormVisible = true;
      //新增时所有dialogform表单数据置空
      this.$set(this.dialogForm, "createBy", parame.createBy);
      this.$set(this.dialogForm, "createTime", parame.createTime);
      this.$set(this.dialogForm, "deviceMfg", parame.deviceMfg);
      this.$set(this.dialogForm, "deviceModel", parame.deviceModel);
      this.$set(this.dialogForm, "deviceName", parame.deviceName);
      this.$set(this.dialogForm, "deviceNo", parame.deviceNo);
      this.$set(this.dialogForm, "devicePower", parame.devicePower);
      this.$set(this.dialogForm, "deviceProd", parame.deviceProd);
      this.$set(this.dialogForm, "deviceSupplier", parame.deviceSupplier);
      this.$set(this.dialogForm, "updateBy", parame.updateBy);
      this.$set(this.dialogForm, "updateTime", parame.updateTime);
      this.$set(this.dialogForm, "id", parame.id);
      this.$set(this.dialogForm, "price", parame.price);
      this.$set(this.dialogForm, "status", parame.status);
      this.$set(this.dialogForm, "deviceType", parame.deviceType);
      this.currentDo ='edit';
    },
    saveDist(){
      //分配
      console.log(this.checkedPeopele)
      let data = {},
      that = this;
      data.applyId = Number(that.checkedPeopele);
      data.deviceId = Number(that.Curparame.id);
      $.ajax({
        headers: {
         JWTHeaderName:localStorage.getItem("token"),
        },
        type: "POST",
        url: backendServer + "/di/allocate",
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
    submitDialogForm() {
      this.dialogFormVisible = false;
      let data = {},
        that = this;
      data.createBy = this.dialogForm.createBy;
      data.createTime = this.dialogForm.createTime;
      data.id = this.dialogForm.id==null?0:Number(this.dialogForm.id);
      data.price = this.dialogForm.price==null?0:Number(this.dialogForm.price);
      data.status = this.dialogForm.status==null?0:Number(this.dialogForm.status);
      data.deviceType = this.dialogForm.deviceType==null?0:Number(this.dialogForm.deviceType);
      data.deviceName = this.dialogForm.deviceName;
      data.deviceMfg = this.dialogForm.deviceMfg;
      data.deviceModel = this.dialogForm.deviceModel;
      data.deviceNo = this.dialogForm.deviceNo;
      data.devicePower = this.dialogForm.devicePower;
      data.deviceSupplier = this.dialogForm.deviceSupplier;
      data.deviceProd = this.dialogForm.deviceProd;
      data.updateBy = this.dialogForm.updateBy;
      data.updateTime = this.dialogForm.updateTime;

      let tempurl = backendServer +"/di/"+(that.currentDo=='add'?'add':'update');
      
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

<style scoped>
.addbtn {
  float: right;
}
</style>