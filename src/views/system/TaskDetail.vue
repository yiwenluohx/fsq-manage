<template>
  <!--任务管理-任务详情单页-->
  <div>
    <el-card body-style="padding: 0">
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
          <div class="ivu-description-detail"><a style="color:#00bfff" href="javascript:;" v-if="taskDetail.deliverFileName != ''" @click="handlePreview(taskDetail.deliverFileUrl)">{{taskDetail.deliverFileName}}</a></div>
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
          <div class="ivu-card-head"><p><span>任务来源</span></p></div>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="7">
          <div class="ivu-description-term">客户名称:</div>
          <div class="ivu-description-detail">{{taskDetail.sourceInfo.customer}}</div>
        </el-col>
        <el-col :span="7">
          <div class="ivu-description-term">客户手机号:</div>
          <div class="ivu-description-detail">{{taskDetail.sourceInfo.mobile}}</div>
        </el-col>
        <el-col :span="10">
          <div class="ivu-description-term">来源分类:</div>
          <div class="ivu-description-detail">{{taskDetail.sourceInfo.clueTypeText}}</div>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="7">
          <div class="ivu-description-term">业务类型:</div>
          <div class="ivu-description-detail">{{taskDetail.sourceInfo.businessTypeText}}</div>
        </el-col>
        <el-col :span="7">
          <div class="ivu-description-term">创建时间:</div>
          <div class="ivu-description-detail">{{taskDetail.sourceInfo.createTime}}</div>
        </el-col>
        <el-col :span="10">
          <div class="ivu-description-term">来源文档:</div>
          <div class="ivu-description-detail">
            <a style="color:#00bfff" href="javascript:;" v-if="taskDetail.sourceInfo.fileUrlName != ''" @click="handlePreview(taskDetail.sourceInfo.fileUrl)">
                {{taskDetail.sourceInfo.fileUrlName}}
            </a>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="3">
          <div class="ivu-description-term" style="text-align: right;">来源图片:</div>
        </el-col>
        <el-col :span="2" v-for="(image, index) in taskDetail.sourceInfo.picList" :key="index">
          <el-image style="width: 100px; height: 100px"  :src="image" fit="contain" :preview-src-list="taskDetail.sourceInfo.picList"></el-image>
        </el-col>
        <!-- <el-col :span="5">
          <div class="ivu-description-detail">
            <div class="demo-image">
              <div class="block" v-for="pic in taskDetail.sourceInfo.picList" :key="pic">
                <el-image style="width: 100px; height: 100px" :src="pic" :preview-src-list="taskDetail.sourceInfo.picList"></el-image>
              </div>
            </div>
          </div>
        </el-col> -->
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
    </el-card>
    <!--预览doc文件-->
    <el-dialog :visible.sync="dialogDocVisible" width="70%">
       <div style="text-align: center">
         <iframe v-if="docUrl" :src="docUrl" frameborder="0" width="100%" height="600px"></iframe>
       </div>
    </el-dialog>
  </div>
</template>

<script>
import {queryTaskDetail} from '../../api/system/task'
import MixinCUD from '@/components/MixinCUD'
import axios from 'axios'

export default {
  name: "task",
  mixins: [MixinCUD],
  data() {
    return {
      taskDetail: {},
      docUrl: "",
      dialogDocVisible: false
    }
  },
  methods: {
    setData(res) {
      if (res.success) {
        this.taskDetail = res.data;
      }
    },
    handlePreview(fileUrl){
      this.dialogDocVisible = true;
      if (fileUrl.indexOf('doc') !== -1 || fileUrl.indexOf('xls') !== -1) {
        this.docUrl = 'https://view.xdocin.com/xdoc?_xdoc=' + encodeURIComponent(fileUrl);
      }
    }
  },
  beforeRouteEnter(to, from, next) {
    console.log(to.query.id)
    queryTaskDetail(to.query.id).then(res => {
      next(vm => vm.setData(res))
    })
  }
}  
</script>
<style scoped>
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
    font-size: 14px;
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