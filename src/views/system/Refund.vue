<template>
  <!--首页跑马灯回款管理 -->
  <div>
    <el-card body-style="padding: 0">
      <!-- form表单查询start -->
      <el-form ref="refundQueryForm" :model="refundQueryForm" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="所属行业:" prop="industryName">
              <el-input
                id="industryName"
                v-model="refundQueryForm.industryName"
                placeholder="请输入所属行业"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
           <el-form-item label="创建日期:" prop="timeRange">
              <el-date-picker
                v-model="refundQueryForm.timeRange"
                type="daterange"
                value-format="yyyy-MM-dd HH:mm:ss"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="6">
            <el-form-item>
              <el-button type="primary" size="small"
                         @click="submitQueryForm()" icon="el-icon-search">
                查询</el-button>
              <el-button type="primary" size="small" plain
                         @click="resetQueryForm('refundQueryForm')" icon="el-icon-refresh">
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
                     icon="el-icon-plus" @click="handleAdd('新增回款')">新增</el-button>
      <el-table :data="tableData" border default-expand-all stripe style="width: 100%;margin-bottom: 20px;">
            <el-table-column prop="customer" label="客户名称" width="220" align="center"/>
            <el-table-column prop="industryTypeText" label="所属行业" width="220" align="center"/>
            <el-table-column prop="refundMoneyHandle" label="回款金额(万元)" width="230" align="center"/>
            <el-table-column prop="createTime" label="创建时间" width="280" align="center" />
            <el-table-column label="操作" width="200" align="center" fixed="right">
              <template slot-scope="scope">
                <el-button size="mini" type="primary" icon="el-icon-edit" circle
                           @click="handleEdit(scope.$index, scope.row,'修改回款')"/>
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogFormVisible" width="35%"
               :before-close="beforeDialogClose">
      <el-form :model="dialogForm" ref="dialogForm" :rules="dialogFormRules">
        <el-form-item label="客户名称" prop="customer" :label-width="formLabelWidth">
          <el-input id="customer" v-model="dialogForm.customer" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="所属行业" prop="industryTypeText" :label-width="formLabelWidth">
          <el-input id="industryTypeText" v-model="dialogForm.industryTypeText" autocomplete="off" ></el-input>
        </el-form-item>
        <el-form-item label="回款金额" prop="refundMoney" :label-width="formLabelWidth">
          <el-input id="refundMoney" v-model="dialogForm.refundMoney" @input="handleInput" autocomplete="off" ></el-input>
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
import {queryRefundWithPage,updateRefund,addRefund,deleteRefund} from '../../api/system/refund'
import MixinCUD from '@/components/MixinCUD'

export default {
  name: "refund",
  mixins: [MixinCUD],
  data() {
    return {
      tableData: [],
      queryFormRefName:"refundQueryForm",
      refundQueryForm: {
        industryName: "",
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
        customer: "",
        industryTypeText: "",
        refundMoney: 0
      },
      dialogFormRules: {
        customer: [
          { required: true, message: "请输入客户名称", trigger: "blur" },
        ],
        industryTypeText: [
          { required: true, message: "请填写所属行业", trigger: "blur" },
        ],
        refundMoney: [
          { required: true, message: "请填写回款金额(只能输入数字且只有两位小数)", trigger: "blur" },
        ],
      },
      formLabelWidth: '100px'
    };
  },
  methods: {
    getData(){
      queryRefundWithPage(this.refundQueryForm,this.pagination)
        .then(res => { this.setData(res)})
    },
    updateData(){
      updateRefund(this.dialogForm)
        .then(res => {
          this.$message({message: "更新成功", type: 'success'});
          this.submitQueryForm();
          this.handleCloseDialog();
        })
    },
    addData(){
      addRefund(this.dialogForm).then(res => {
        this.$message({message: "添加成功", type: 'success'});
        this.submitQueryForm();
        this.handleCloseDialog();
      })
    },
    deleteData(row){
       this.$confirm("确定删除该数据?")
        .then(_ => {
          deleteRefund(row.id)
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
    handleInput(value){
      // 将输入值转换为浮点数
      let newValue = parseFloat(value);
      //如果输入值不是数字/值小于0，则设置为0
      if (isNaN(newValue) || newValue < 0) {
        newValue = 0;
      }
      // 限制小数点后最多两位
      newValue = newValue.toFixed(2);
      this.dialogForm.refundMoney = newValue;
    },
    setData(res) {
      if (res.success) {
          this.tableData = res.data.records
          this.pagination.pageSize = res.data.pageSize
          this.pagination.total = parseInt(res.data.total) 
       }
    },
  },
  beforeRouteEnter(to, from, next) {
    queryRefundWithPage({industryName: "", timeRange: ["",""]}, {pageNum: 1, pageSize: 10}).then(res => {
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