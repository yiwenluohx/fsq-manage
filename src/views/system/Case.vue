<template>
  <!--首页5个案例分类管理-->
  <div>
    <el-card body-style="padding: 0">
      <!-- form表单查询start -->
      <el-form ref="caseQueryForm" :model="caseQueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="7">
            <el-form-item label="案例类型:" prop="caseType">
               <el-select v-model="caseQueryForm.caseType" placeholder="请选择案例类型" @change="handleTypeChange">
                <el-option :label="item.desc" :value="item.id" v-for="(item,index) in caseTypeArr" :key="index" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="业务类型:" prop="caseBelongType">
              <el-select v-model="caseQueryForm.caseBelongType" placeholder="请选择业务类型">
                <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in businessTypes" :key="index" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="案例标题:" prop="title">
              <el-input id="title" v-model="caseQueryForm.title" placeholder="请输入案例标题" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
           <el-form-item label="创建日期:" prop="timeRange">
              <el-date-picker
                v-model="caseQueryForm.timeRange"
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
                         @click="resetQueryFormPre('caseQueryForm')" icon="el-icon-refresh">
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
                     icon="el-icon-plus" @click="handleAdd('新增案例')">新增</el-button>
      <el-table :data="tableData" border default-expand-all stripe style="width: 100%;margin-bottom: 20px;">
            <el-table-column prop="title" label="案例标题" width="300" align="center"/>
            <el-table-column prop="caseTypeText" label="案例分类" width="150" align="center"/>
            <el-table-column prop="businessTypeText" label="业务类型" width="150" align="center"/>
            <el-table-column prop="readCount" label="浏览量" width="100" align="center"/>
            <el-table-column prop="completedDate" label="完成日期" width="180" align="center" />
            <el-table-column prop="createTime" label="创建时间" width="220" align="center" />
            <el-table-column label="操作" width="150" align="center" fixed="right">
              <template slot-scope="scope">
                <el-button size="mini" type="primary" icon="el-icon-edit" circle
                           @click="handleEditPre(scope.$index, scope.row,'修改案例')"/>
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogFormVisible" width="60%"
               :before-close="beforeDialogClose">
      <el-form :model="dialogForm" ref="dialogForm" :rules="dialogFormRules">
        <el-form-item label="案例类型" prop="caseType" :label-width="formLabelWidth">
          <el-select v-model="dialogForm.caseType" placeholder="请选择案例类型" @change="handleAddTypeChange">
            <el-option :label="item.desc" :value="item.id" v-for="(item,index) in caseTypeArr" :key="index" />
          </el-select>
        </el-form-item>
        <el-form-item label="业务类型" prop="caseBelongType" :label-width="formLabelWidth">
          <el-select v-model="dialogForm.caseBelongType" placeholder="请选择业务类型">
            <el-option :label="item.itemName" :value="item.itemValue" v-for="(item,index) in businessTypeList" :key="index" />
          </el-select>
        </el-form-item>
        <el-form-item label="案例标题" prop="title" :label-width="formLabelWidth">
          <el-input id="title" v-model="dialogForm.title" maxlength="50" placeholder="请输入标题" show-word-limit autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="案例简述" prop="resume" :label-width="formLabelWidth">
          <el-input id="resume" type="textarea" v-model="dialogForm.resume" maxlength="120" placeholder="请输入案例简述" show-word-limit autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="宣传图片" prop="images" :label-width="formLabelWidth">
          <el-upload
            class="upload-demo"
            :action="this.uploadFileUrl"
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :before-remove="beforeRemove"
            :limit="2"
            :on-exceed="handleExceed"
            :on-success="handleSuccess"
            :file-list="dialogForm.fileList"> 
            <el-button size="small" type="primary">点击上传</el-button>
            <div slot="tip" class="el-upload__tip">只能上传jpg/png文件，且不超过500kb</div>
          </el-upload>
        </el-form-item>
        <el-form-item label="完成日期" prop="completedDate" :label-width="formLabelWidth">
          <el-date-picker id="completedDate" v-model="dialogForm.completedDate" type="date" placeholder="请选择日期" />
        </el-form-item>
        <el-form-item label="内容" prop="desc" :label-width="formLabelWidth">
           <!-- <quill-editor
              class="ql-container"
              v-model="dialogForm.desc"
              :options="editorOption"
              @blur="onEditorBlur($event)"
              @focus="onEditorFocus($event)"
              @change="onEditorChange($event)">
            </quill-editor> -->
            <quill-editor v-model="dialogForm.desc" ref="myQuillEditor" :options="editorOption"></quill-editor>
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
import { queryCaseWithPage, queryCaseBelongType, updateCase, addCase, deleteCase} from '../../api/system/case'
import MixinCUD from '@/components/MixinCUD'
import  { backendServer }  from '@/api/index'
// 编辑器
import {quillEditor} from 'vue-quill-editor'
// 引入样式
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'

export default {
  components: { quillEditor },
  name: "case",
  mixins: [MixinCUD],
  data() {
    return {
      tableData: [],
      businessTypes: [],
      businessTypeList:[],
      uploadFileUrl: backendServer + "/api/common/upload/tool",
      queryFormRefName:"caseQueryForm",
      caseQueryForm: {
        caseType: null,
        caseBelongType: null,
        title: "",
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
        caseType: null,
        caseBelongType: null,
        title: "",
        resume: "",
        imageName: "",
        imageUrl:"",
        fileList: [],
        completedDate: "",
        desc: ""
      },
      dialogFormRules: {
        caseType: [
          { required: true, message: "请选择案例类型", trigger: "blur" },
        ],
        caseBelongType: [
          { required: true, message: "请选择业务类型", trigger: "blur" },
        ],
        title: [
          { required: true, message: "请填写案例标题", trigger: "blur" },
        ],
        resume: [
          { required: true, message: "请填写案例简介", trigger: "blur" },
        ],
        fileList: [
          { required: true, message: "请上传宣传图片", trigger: "blur" },
        ],
        completedDate: [
          { required: true, message: "请选择完成日期", trigger: "blur" },
        ],
        desc: [
          { required: true, message: "请填写案例描述", trigger: "blur" },
        ],
      },
      formLabelWidth: '100px',
      caseTypeArr: [
        {
          id: 1,
          desc: '金融债务'
        },
        {
          id: 2,
          desc: '债券债务'
        },
        {
          id: 3,
          desc: '合同欠款'
        },
        {
          id: 4,
          desc: '劳动纠纷'
        },
        {
          id: 5,
          desc: '纠纷调解'
        }
      ],
      editorOption: {
        modules: {
          toolbar: {
              container: [
                  ['bold', 'italic', 'underline'], //加粗，斜体，下划线，删除线
                  [{ 'list': 'ordered' }, { 'list': 'bullet' }], //列表
                  [{ 'script': 'sub' }, { 'script': 'super' }], // 上下标
                  [{ 'indent': '-1' }, { 'indent': '+1' }], // 缩进
                  [{ 'size': ['12', '14', '16', '18', '20', '22', '24', '28', '32', '36'] }],
                  [{ 'color': [] }, { 'background': [] }], // 字体颜色，字体背景颜色
                  [{ 'font': [] }], //字体
                  [{ 'align': [] }], //对齐方式
                  ['clean'], //清除字体样式
                  ['image', ['upload']]
              ], // 工具栏
          },
          // placeholder: "请输入内容..."
        }, //编辑器配置项
      },
    };
  },
  methods: {
    getData(){
      queryCaseWithPage(this.caseQueryForm,this.pagination)
        .then(res => { this.setData(res)})
    },
    handleEditPre(index, row, dialogTitle){
      this.handleAddTypeChange();
      this.handleEdit(index, row, dialogTitle);
      this.dialogForm.fileList = [{ name: row.imageName, url: row.imageUrl}];
    },
    updateData(){
      updateCase(this.dialogForm)
        .then(res => {
          this.dialogForm.fileList = [];
          this.$message({message: "更新成功", type: 'success'});
          this.submitQueryForm();
          this.handleCloseDialog();
        })
    },
    addData(){
      addCase(this.dialogForm).then(res => {
        this.dialogForm.fileList = [];
        this.$message({message: "添加成功", type: 'success'});
        this.submitQueryForm();
        this.handleCloseDialog();
      })
    },
    deleteData(row){
       this.$confirm("确定删除该数据?")
        .then(_ => {
          deleteCase(row.id)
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
    resetQueryFormPre(refName){
       this.businessTypes = [];
       this.resetQueryForm(refName);
    },
    setData(res) {
      if (res.success) {
          this.tableData = res.data.records
          this.pagination.pageSize = res.data.pageSize
          this.pagination.total = parseInt(res.data.total) 
       }
    },
    handleTypeChange(){
      if(this.caseQueryForm.caseType !== null){
         queryCaseBelongType(this.caseQueryForm.caseType).then(res => {
            if (res.success) {
              this.businessTypes = res.data
            }
        })
      }
    },
    handleAddTypeChange(){
      if(this.dialogForm.caseType !== null){
         queryCaseBelongType(this.dialogForm.caseType).then(res => {
            if (res.success) {
              this.businessTypeList = res.data
            }
        })
      }
    },
    handleExceed(files, fileList) {
      this.$message.warning(`当前限制选择 1 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
    },
    beforeRemove(file, fileList) {
        return this.$confirm(`确定移除 ${ file.name }？`);
    },
    handleRemove(file, fileList) {
      this.dialogForm.fileList = [];
    },
    handlePreview(file) {
      console.log(file);
    },
    handleSuccess(response, file, fileList){
      if(response.success){
        this.dialogForm.fileList = [{ name: file.name, url: response.data[0]}];
        this.dialogForm.imageName = file.name;
        this.dialogForm.imageUrl = response.data[0];
      }
    },
    onEditorBlur () { }, // 失去焦点触发事件
    onEditorFocus () { }, // 获得焦点触发事件
    onEditorChange () { }, // 内容改变触发事件
    // 图片上传处理函数
    imageHandler() {
      const input = document.createElement('input');
      input.setAttribute('type', 'file');
      input.setAttribute('accept', 'image/*');
      input.click();
 
      input.onchange = async () => {
        const file = input.files[0];
        // 这里可以添加上传图片的逻辑，例如使用FormData上传图片到服务器
        // 这里的uploadImage是一个示例函数，需要替换为你的实际上传函数
        const formData = new FormData();
        formData.append('file', file);
        try {
          const res = await axios.post(this.uploadFileUrl, formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          });
          console.log(response.data);
          if(res.success && res.data.length > 0){
          // 假设服务器返回的图片url是 res.data
          let url = res.data[0];
          this.$refs.myQuillEditor.quill.insertEmbed(1, 'image', url);
          this.$refs.myQuillEditor.quill.setSelection(1);
          }
        } catch (error) {
          console.error(error);
        }
      }
    },
  },
  mounted() {
    // 为Quill编辑器添加图片上传的事件监听
    this.$refs.myQuillEditor.quill.getModule('toolbar').addHandler('image', () => {
      this.imageHandler();
    });
  },
  beforeRouteEnter(to, from, next) {
    queryCaseWithPage({caseType: 0, caseBelongType: 0, title: "", timeRange: ["",""]}, {pageNum: 1, pageSize: 10}).then(res => {
      next(vm => vm.setData(res))
    })
  }
};
</script>

<style>
  .el-form {
    margin-top: 20px;
  }
 .ql-container {
    height: 200px;
  }
  .editor {
      line-height: normal !important;
      height: 400px;
  }
</style>