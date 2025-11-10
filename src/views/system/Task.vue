<template>
  <!--任务管理-->
  <div>
    <el-card body-style="padding: 0">
      <!-- form表单查询start -->
      <el-form ref="taskQueryForm" :model="taskQueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="5">
            <el-form-item label="任务名称:" prop="taskName">
              <el-input id="taskName" v-model="taskQueryForm.taskName" placeholder="请输入任务名称" />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="任务状态:" prop="status">
               <el-select v-model="taskQueryForm.status" placeholder="请选择任务状态">
                <el-option :label="item.desc" :value="item.id" v-for="(item,index) in statusList" :key="index" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="任务来源:" prop="source">
              <el-select v-model="taskQueryForm.source" placeholder="请选择业务类型">
                <el-option :label="item.desc" :value="item.id" v-for="(item,index) in sourceList" :key="index" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
           <el-form-item label="创建日期:" prop="timeRange">
              <el-date-picker
                v-model="taskQueryForm.timeRange"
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
                         @click="resetQueryForm('taskQueryForm')" icon="el-icon-refresh">
                重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- form表单查询end -->
    </el-card>
    <!-- table数据start -->
    <el-card>
      <el-button type="primary" size="small" v-if="roleCode=='admin'" style="margin: 0 0 10px 20px"
                     icon="el-icon-plus" @click="handleAdd('新增任务')">新增任务</el-button>
      <el-table :data="tableData" border default-expand-all stripe style="width: 100%;margin-bottom: 20px;">
            <el-table-column prop="taskName" label="任务名称" width="220" align="center"/>
            <el-table-column prop="customer" label="客户名称" width="150" align="center"/>
            <el-table-column prop="mobile" label="客户手机号" width="120" align="center"/>
            <el-table-column prop="docTypeName" label="文档类型" width="130" align="center"/>
            <el-table-column prop="statusText" label="状态" width="100" align="center"/>
            <el-table-column prop="sourceText" label="来源" width="120" align="center"/>
            <el-table-column prop="deliverFileName" label="交付文件" width="130" align="center"/>
            <el-table-column prop="completedDate" label="完成日期" width="180" align="center" />
            <el-table-column prop="createTime" label="创建时间" width="180" align="center" />
            <el-table-column label="操作" width="200" align="center" fixed="right">
              <template slot-scope="scope">
                <el-button @click="handleView(scope.row)" type="text" size="medium">查看</el-button>
                <el-button type="text" v-if="scope.row.status==0" @click="handleEdit(scope.$index, scope.row,'任务分配')" size="medium">分配</el-button>
                <el-button type="text" v-if="scope.row.status==1" @click="handleStartEdit(scope.$index, scope.row,'开始处理')" size="medium">开始处理</el-button>
                <el-button type="text" v-if="scope.row.status==2" @click="handleEdit(scope.$index, scope.row,'上传方案')" size="medium">上传方案</el-button>
                <el-button type="text" v-if="scope.row.status==3" @click="handleEdit(scope.$index, scope.row,'方案审核')" size="medium">方案审核通过</el-button>
                <el-button type="text" v-if="scope.row.status>=3" @click="handlePreview(scope.$index, scope.row,'预览方案')" size="medium">预览方案</el-button>
                <el-button type="text" v-if="scope.row.status==4" @click="handleStartEdit(scope.$index, scope.row,'交付')" size="medium">交付</el-button>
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

    <!-- 操作 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogFormVisible" width="35%"
               :before-close="beforeDialogClose">
      <el-form :model="dialogForm" ref="dialogForm" :rules="dialogFormRules">
        <el-form-item label="任务名称" v-if="dialogForm.status==null" prop="taskName" :label-width="formLabelWidth">
          <el-input id="taskName" v-model="dialogForm.taskName" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="客户手机号" v-if="dialogForm.status==null" prop="mobile" :label-width="formLabelWidth">
          <el-input id="mobile" v-model="dialogForm.mobile" @change="handleMobileChange" autocomplete="off" ></el-input>
        </el-form-item>
        <el-form-item label="文档类型名" v-if="dialogForm.status==null" prop="docTypeName" :label-width="formLabelWidth">
          <el-input id="docTypeName" v-model="dialogForm.docTypeName" autocomplete="off" ></el-input>
        </el-form-item>
        <el-form-item label="任务简介" v-if="dialogForm.status==null" prop="taskDesc" :label-width="formLabelWidth">
          <el-input id="taskDesc" type="textarea" v-model="dialogForm.taskDesc" maxlength="200" placeholder="请输入任务简介" show-word-limit autocomplete="off"></el-input>
        </el-form-item>

        <el-form-item label="法律顾问:" v-if="dialogForm.status==0" prop="assignUser">
          <el-select v-model="dialogForm.assignUser" id="assignUser" placeholder="请选择法律顾问">
            <el-option :label="item.name" :value="item.sysUserId" v-for="(item,index) in sysUsers" :key="index" />
          </el-select>
        </el-form-item>
        <el-form-item label="上传文件方案" v-if="dialogForm.status==2" prop="fileScheme" :label-width="formLabelWidth">
          <el-upload class="upload-demo" :action="this.uploadFileUrl"
            :on-remove="handleRemove"
            :limit="1"
            :on-exceed="handleExceed"
            :before-upload="beforeFileUpload"
            :on-success="handleSuccess"
            :file-list="dialogForm.fileList">
             <el-button size="small" type="primary">点击上传</el-button>
             <div slot="tip" class="el-upload__tip">只能上传Excel、Word、PDF文件，且不超过10M</div>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="submitDialogForm" size="mini" type="primary">确 定</el-button>
        <el-button @click="handleCloseDialog" size="mini">取 消</el-button>
      </div> 
    </el-dialog>
    <!-- 查看 -->
    <el-dialog :visible.sync="dialogDesVisible" width="70%">
      <el-row :gutter="24">
        <el-col :span="24">
          <div class="ivu-card-head"><p><span>任务信息</span></p></div>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="7">
          <div class="ivu-description-term">任务名称:</div>
          <div class="ivu-description-detail">{{taskDetail.taskName}}</div>
        </el-col>
        <el-col :span="7">
          <div class="ivu-description-term">文档类型:</div>
          <div class="ivu-description-detail">{{taskDetail.docTypeName}}</div>
        </el-col>
        <el-col :span="10">
          <div class="ivu-description-term">状态:</div>
          <div class="ivu-description-detail">{{taskDetail.statusText}}</div>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="7">
          <div class="ivu-description-term">来源:</div>
          <div class="ivu-description-detail">{{taskDetail.sourceText}}</div>
        </el-col>
        <el-col :span="7">
          <div class="ivu-description-term">交付文件:</div>
          <div class="ivu-description-detail">{{taskDetail.deliverFileName}}</div>
        </el-col>
        <el-col :span="10">
          <div class="ivu-description-term">文件提交时间:</div>
          <div class="ivu-description-detail">{{taskDetail.submitTime}}</div>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="10">
          <div class="ivu-description-term">创建时间:</div>
          <div class="ivu-description-detail">{{taskDetail.createTime}}</div>
        </el-col>
        <el-col :span="8">
        </el-col>
        <el-col :span="6">
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <div class="ivu-description-term">任务描述:</div>
          <div class="ivu-description-detail">{{taskDetail.taskDesc}}</div>
        </el-col>
      </el-row>

      <el-row :gutter="24">
        <el-col :span="24">
          <div class="ivu-card-head"><p><span>任务记录</span></p></div>
        </el-col>
      </el-row>
      <div style=" margin-top: 20px;">
        <el-timeline>
          <el-timeline-item
            v-for="(item, index) in taskDetail.recordList"
            :key="index"
            :timestamp="item.createTime">
            {{item.statusDescText}}
            <p>负责人: {{item.kahunaName}} </p>
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-dialog>
    <!--预览doc文件-->
    <el-dialog :visible.sync="dialogDocVisible" width="70%">
       <div style="text-align: center">
         <iframe v-if="docUrl" :src="docUrl" frameborder="0" width="100%" height="600px"></iframe>
       </div>
    </el-dialog>
  </div>
</template>

<script>
import {queryTaskWithPage, queryTaskDetail, addTask, updateTask, queryLawConsultant} from '../../api/system/task'
import {queryUserByMobile} from '../../api/system/customer'
import MixinCUD from '@/components/MixinCUD'
import axios from 'axios'
import  { backendServer }  from '@/api/index'

export default {
  name: "task",
  mixins: [MixinCUD],
  data() {
    return {
      tableData: [],
      sysUsers:[],
      uploadFileUrl: backendServer + "/api/common/upload/tool",
      docUrl: "",
      queryFormRefName:"taskQueryForm",
      taskDetail: {},
      statusList:[
        { id:0, desc:'待分配'},
        { id:1, desc:'已分配'},
        { id:2, desc:'开始处理'},
        { id:3, desc:'内部审核'},
        { id:4, desc:'交付'},
        { id:5, desc:'客户确认'},
        { id:6, desc:'驳回'},
        { id:7, desc:'服务完成'},
        { id:8, desc:'服务中止'}
      ],
      sourceList:[
        { id:0, desc:'合同审查'},
        { id:1, desc:'企业合规预警'},
        { id:2, desc:'法律文书'},
        { id:3, desc:'我的关注'},
        { id:4, desc:'身份核验'}
      ],
      taskQueryForm: {
        taskName: "",
        status: null,
        source: null,
        timeRange: ["",""]
      },
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: null,
      },
      dialogDesVisible: false,
      dialogFormVisible: false,
      dialogDocVisible: false,
      dialogTitle:"",
      dialogRefName:"dialogForm",
      dialogForm: {
        id: 0,
        taskName:"",
        mobile:"",
        docTypeName:"",
        taskDesc:"",
        assignUser: 0,
        fileName: "",
        fileUrl:"",
        status: -1,
        fileList: []
      },
      dialogFormRules: {
        taskName: [
          { required: true, message: "请填写任务名称", trigger: "blur" },
        ],
        mobile: [
          { required: true, message: "请填写关联客户手机号", trigger: "blur" },
        ],
        docTypeName: [
          { required: true, message: "请填写相关业务文档类型名称", trigger: "blur" },
        ],
        taskDesc: [
          { required: true, message: "请填写任务简介", trigger: "blur" },
        ],
        assignUser: [
          { required: true, message: "请选择法律顾问", trigger: "blur" },
        ]
      },
      formLabelWidth: '100px'
    };
  },
  methods: {
    getData(){
      queryTaskWithPage(this.taskQueryForm,this.pagination)
        .then(res => { this.setData(res)})
    },
    updateData(){
      updateTask(this.dialogForm)
        .then(res => {
          this.dialogForm.fileList = [];
          this.$message({message: "处理成功", type: 'success'});
          this.submitQueryForm();
          if(!(this.dialogForm.status == 1 || this.dialogForm.status == 3)){
             this.handleCloseDialog();
          }
        })
    },
    addData(){
      addTask(this.dialogForm).then(res => {
        this.dialogForm.fileList = [];
        this.$message({message: "添加成功", type: 'success'});
        this.submitQueryForm();
        this.handleCloseDialog();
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
    setSysUserData(res){
      if (res.success) {
        this.sysUsers = res.data;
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
      const allowedTypes = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/msword', 'application/pdf'];
      const isAllowed = allowedTypes.includes(file.type);
      const isLt10M = file.size / 1024 / 1024 < 10; // 限制文件大小小于10MB
      if (!isAllowed) {
        this.$message.error('只能上传Excel、Word、PDF文件！');
      }
      if (!isLt10M) {
        this.$message.error('上传文件大小不能超过 10MB!');
      }
      return isAllowed && isLt10M;
    },
    handleStartEdit(index, row, desc){
        this.$confirm(desc + "任务:["+row.taskName+"]?")
          .then(_ => {
            this.resetDialogForm()
            this.dialogForm = {...row}
            this.updateData();
          });
    },
    handleMobileChange(val){
      const loading = this.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
      });
      setTimeout(() => {
          queryUserByMobile(val)
          .then(res => { 
            loading.close();
            if (res.success && res.data.userId==null) {
               this.$message.error('该号码不存在对应的客户');
               this.dialogForm.mobile="";
            }
            if (res.success && res.data.userId!=null) {
              this.$message({
                message: '存在对应的关联客户',
                type: 'success'
              });
            }
          })
        }, 1000);
    },
    handleView(row){
      this.$router.push({
        path: 'tkdetail',
        query: {
           id: row.id
        }
      });
      // const loading = this.$loading({
      //   lock: true,
      //   text: 'Loading',
      //   spinner: 'el-icon-loading',
      //   background: 'rgba(0, 0, 0, 0.7)'
      // });
      // setTimeout(() => {
      //   queryTaskDetail(row.id)
      //   .then(res => { 
      //     if (res.success) {
      //       this.taskDetail = res.data;
      //     }
      //   })
      //   loading.close();
      //   this.dialogDesVisible = true;
      // }, 1000);
    },
    handlePreview(index, row, desc){
      this.dialogDocVisible = true;
      if (row.deliverFileUrl.indexOf('doc') !== -1 || row.deliverFileUrl.indexOf('xls') !== -1) {
        // 1、微软的链接：文档地址得是公网的 （重复访问会有打不开的情况，原因不明。）
        this.docUrl = 'https://view.officeapps.live.com/op/view.aspx?src=' + encodeURIComponent(row.deliverFileUrl);
        // // 2、XDOC的链接：文档地址可以是非公网  文档地址为http时使用
        // this.docUrl = 'http://view.xdocin.com/xdoc?_xdoc=' + encodeURIComponent(row.deliverFileUrl);
        // 3、XDOC的链接：文档地址可以是非公网  文档地址为https时使用
        // this.docUrl = 'https://view.xdocin.com/xdoc?_xdoc=' + encodeURIComponent(row.deliverFileUrl);
      }
    }
  },
  computed: {
    roleCode() {
      return this.$store.state.system.userInfo.roleCode;
    }
  },
  beforeRouteEnter(to, from, next) {
    axios.all([
        queryTaskWithPage({taskName: "", status: null, source: null, timeRange: ["",""]}, {pageNum: 1, pageSize: 10}),
        queryLawConsultant()])
      .then(axios.spread(function (res1, res2) {
        next(vm => {vm.setData(res1);vm.setSysUserData(res2)})
    }));
  }
};
</script>

<style scoped>
  .el-form {
    margin-top: 20px;
  }

  /* .box-card{
    height: 89px;
  }
  .el-row-col{
    margin: 16px 0;
    font-size: 14px;
  } */

  .ivu-card-head {
    border-bottom: 1px solid #e8eaec;
    padding: 5px 16px 15px;
    margin-bottom: 15px;
    height: 36px;
    line-height: 1;
  }
  .ivu-card-head p {
    display: inline-block;
    width: 100%;
    height: 18px;
    line-height: 18px;
    font-size: 16px;
    color: #17233d;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
  .ivu-description-detail, .ivu-description-term {
    display: table-cell;
    padding: 12px 0px;
    line-height: 20px;
  }
  .ivu-description-term {
      color: #17233d;
      white-space: nowrap;
      padding-right: 12px;
      width: 100px;
      text-align: right;
  }
</style>