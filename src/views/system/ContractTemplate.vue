<template>
  <!--合同模板管理-->
  <div>
    <el-card body-style="padding: 0">
      <!-- form表单查询start -->
      <el-form ref="templateQueryForm" :model="templateQueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="模板名称:" prop="templateName">
              <el-input id="templateName" v-model="templateQueryForm.templateName" placeholder="请输入任务名称" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="所属行业:" prop="industry">
               <el-select v-model="templateQueryForm.industry" placeholder="请选择所属行业">
                <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in industryList" :key="index" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="模板类型:" prop="templateType">
              <el-select v-model="templateQueryForm.templateType" placeholder="请选择模板类型">
                <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in templateTypeList" :key="index" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
           <el-form-item label="创建日期:" prop="timeRange">
              <el-date-picker
                v-model="templateQueryForm.timeRange"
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
                         @click="resetQueryForm('templateQueryForm')" icon="el-icon-refresh">
                重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- form表单查询end -->
    </el-card>
    <!-- table数据start -->
    <el-card>
      <el-button type="primary" size="small" style="margin: 0 0 10px 20px"
                     icon="el-icon-plus" @click="handleAdd('新增模板')">新增</el-button>
      <el-table :data="tableData" border default-expand-all stripe style="width: 100%;margin-bottom: 20px;">
            <el-table-column prop="templateName" label="模板名称" width="280" align="center"/>
            <el-table-column prop="industryTypeText" label="所属行业" width="220" align="center"/>
            <el-table-column prop="templateTypeText" label="模板类型" width="180" align="center"/>
            <el-table-column prop="downLoadNum" label="下载次数" width="100" align="center"/>
            <el-table-column prop="price" label="下载价格(元)" width="150" align="center"/>
            <el-table-column prop="createTime" label="创建时间" width="280" align="center" />
            <el-table-column label="操作" width="200" align="center" fixed="right">
              <template slot-scope="scope">
                <el-button size="mini" type="primary" icon="el-icon-edit" circle
                           @click="handleEditPre(scope.$index, scope.row,'修改模板')"/>
                <el-button size="mini" type="danger" icon="el-icon-delete" circle
                           @click="handleDelete(scope.$index, scope.row)"/>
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

    <!-- 新增,编辑 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogFormVisible" width="45%"
               :before-close="beforeDialogClose">
      <el-form :model="dialogForm" ref="dialogForm" :rules="dialogFormRules">
        <el-form-item label="模板名称" prop="templateName" :label-width="formLabelWidth">
          <el-input id="templateName" v-model="dialogForm.templateName" maxlength="32" placeholder="请输入模板名称" show-word-limit autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="所属行业" prop="industryType" :label-width="formLabelWidth">
          <el-select v-model="dialogForm.industryType" placeholder="请选择案例类型">
            <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in industryList" :key="index" />
          </el-select>
        </el-form-item>
        <el-form-item label="模板类型" prop="templateType" :label-width="formLabelWidth">
          <el-select v-model="dialogForm.templateType" placeholder="请选择业务类型">
            <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in templateTypeList" :key="index" />
          </el-select>
        </el-form-item>
        <el-form-item label="价格" prop="price" :label-width="formLabelWidth">
          <el-input id="price" type="number" v-model="dialogForm.price" autocomplete="off" ></el-input>
        </el-form-item>
        <el-form-item label="模板文档" prop="templateFile" :label-width="formLabelWidth">
          <el-upload class="upload-demo" :action="this.uploadFileUrl"
            :on-remove="handleRemove"
            :limit="1"
            :on-exceed="handleExceed"
            :before-upload="beforeFileUpload"
            :on-success="handleSuccess"
            :file-list="dialogForm.fileList">
             <el-button size="small" type="primary">点击上传</el-button>
             <div slot="tip" class="el-upload__tip">只能上传Word，且不超过10M</div>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="submitDialogForm" size="mini" type="primary">确 定</el-button>
        <el-button @click="handleCloseDialog" size="mini">取 消</el-button>
      </div> 
    </el-dialog>
  </div>
</template>

<script>
import {queryTemplateWithPage,queryTemplateDict, updateTemplate,addTemplate,deleteTemplate} from '../../api/system/template'
import MixinCUD from '@/components/MixinCUD'
import axios from 'axios'
import  { backendServer }  from '@/api/index'

export default {
  name: "contract_template",
  mixins: [MixinCUD],
  data() {
    return {
      tableData: [],
      templateTypeList: [],
      industryList:[],
      uploadFileUrl: backendServer + "/api/common/upload/tool",
      queryFormRefName:"templateQueryForm",
      templateQueryForm: {
        templateName: "",
        industry: null,
        templateType: null,
        timeRange: ["",""]
      },
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: null,
      },
      dialogFormVisible: false,
      dialogTitle:"",
      dialogRefName:"dialogForm",
      dialogForm: {
        id: 0,
        templateName: "",
        industryType: null,
        templateType: null,
        fileName: "",
        fileUrl:"",
        price: 0.00,
        fileList: []
      },
      dialogFormRules: {
        templateName: [
          { required: true, message: "请输入模板名称", trigger: "blur" },
        ],
        industryType: [
          { required: true, message: "请选择所属行业", trigger: "blur" },
        ],
        templateType: [
          { required: true, message: "请选择模板类型", trigger: "blur" },
        ],
        price: [
          { required: true, message: "请填写价格", trigger: "blur" },
        ],
        fileList: [
          { required: true, message: "请上传模板文档", trigger: "blur" },
        ],
      },
      formLabelWidth: '100px'
    };
  },
  methods: {
    getData(){
      queryTemplateWithPage(this.templateQueryForm,this.pagination)
        .then(res => { this.setData(res)})
    },
    handleEditPre(index, row, dialogTitle){
      this.dialogForm.fileList = [];
      this.handleEdit(index, row, dialogTitle);
      this.dialogForm.fileUrl = row.file;
      this.dialogForm.fileList = [{ name: "模板文档", url: row.file}];
    },
    updateData(){
      updateTemplate(this.dialogForm)
        .then(res => {
          this.dialogForm.fileList = [];
          this.$message({message: "更新成功", type: 'success'});
          this.submitQueryForm();
          this.handleCloseDialog();
        })
    },
    addData(){
      addTemplate(this.dialogForm).then(res => {
        this.$message({message: "添加成功", type: 'success'});
        this.submitQueryForm();
        this.handleCloseDialog();
      })
    },
    deleteData(row){
       this.$confirm("确定删除该数据?")
        .then(_ => {
          deleteTemplate(row.id)
            .then(res => {
            this.submitQueryForm();//删除之后，重新查询table
            this.$message({message: "删除成功", type: 'success'});
            }).catch(err => {
            this.$message({message: err.message, type: 'error'});
          })
        });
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
    setIndustryData(res){
      if (res.success) {
        this.industryList = res.data;
      }
    },
    setTemplateTypeData(res){
      if (res.success) {
        this.templateTypeList = res.data;
      }
    },
    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择 1 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
    },
    handleRemove(file, fileList) {
      this.dialogForm.fileList = [];
    },
    handleSuccess(response, file, fileList){
      if(response.success){
        this.dialogForm.fileList = [{ name: file.name, url: response.data[0]}];
        this.dialogForm.fileName = file.name;
        this.dialogForm.fileUrl = response.data[0];
      }
    },
    beforeFileUpload(file) {
      const allowedTypes = ['application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const isAllowed = allowedTypes.includes(file.type);
      const isLt10M = file.size / 1024 / 1024 < 10; // 限制文件大小小于10MB
      if (!isAllowed) {
        this.$message.error('只能上传Word文件！');
      }
      if (!isLt10M) {
        this.$message.error('上传文件大小不能超过 10MB!');
      }
      return isAllowed && isLt10M;
    },
  },
  beforeRouteEnter(to, from, next) {
    axios.all([
        queryTemplateWithPage({taskName: "", status: null, source: null, timeRange: ["",""]}, {pageNum: 1, pageSize: 10}),
        queryTemplateDict(0), queryTemplateDict(1)])
      .then(axios.spread(function (res1, res2, res3) {
        next(vm => {vm.setData(res1);vm.setIndustryData(res2), vm.setTemplateTypeData(res3)})
    }));
  }
};
</script>

<style scoped>
  .el-form {
    margin-top: 20px;
  }
</style>