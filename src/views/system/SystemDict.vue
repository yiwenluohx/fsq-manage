<template>
  <div>
    <el-card body-style="padding: 0">
      <el-form ref="queryForm" :model="queryForm" label-width="80px">
        <el-row :gutter="20">
          <!-- <el-col :span="6">
            <el-form-item label="分组名称" prop="groupName">
              <el-input v-model="queryForm.groupName"
                        placeholder="请输入数据字典分组名称"/>
            </el-form-item>
          </el-col> -->
          <el-col :span="6">
            <el-form-item label="分组编码" prop="groupCode">
              <el-input id="groupCode" v-model="queryForm.groupCode"
                        placeholder="请输入数据字典分组编码"/>
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="6">
            <el-form-item>
              <el-button type="primary" size="small"
                         @click="submitQueryForm()" icon="el-icon-search">
                查询</el-button>
              <el-button type="primary" size="small" plain
                         @click="resetQueryForm()" icon="el-icon-refresh">
                重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-card>
      <el-button type="primary" size="small" style="margin: 0 0 10px 20px"
                 icon="el-icon-plus" @click="handleAdd('新增字典项')">新增</el-button>

      <el-table :data="tableData" :row-key="record=>record.dictId" border default-expand-all stripe style="width: 100%;margin-bottom: 20px;">
        <el-table-column prop="groupName" label="分组名称" width="200" align="center" />
        <el-table-column prop="dictCode" label="分组编码" width="200" align="center"/>
        <el-table-column prop="itemName" label="字典项名称" width="200" align="center"/>
        <el-table-column prop="itemValue" label="字典项Value" width="200" align="center"/>
        <el-table-column prop="desc" label="字典项描述" width="" align="center"/>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" type="primary" icon="el-icon-edit" circle
                       @click="handleEditPre(scope.$index, scope.row,'修改字典项')"/>
            <el-button size="mini" type="danger" icon="el-icon-delete" circle
                       @click="handleDelete(scope.$index, scope.row)"/>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog :title="dialogTitle" :visible.sync="dialogFormVisible"
               :before-close="beforeDialogClosePre">
      <el-form :model="dialogForm" ref="dialogForm"
               :rules="dialogFormRules" label-width="100px">
            <el-form-item label="所属分组" prop="groupId">
              <el-select v-model="dialogForm.groupId" :disabled="editDisabled" placeholder="请选择分组" @change="handleGroupChange">
                <el-option :label="item.desc" :value="item.dictId" v-for="(item,index) in groups" :key="index" />
              </el-select>
            </el-form-item>
            <el-form-item label="字典编码" prop="dictCode" v-show="dictCodeHidden">
              <el-input id="dictCode" :disabled="editDisabled" v-model="dialogForm.dictCode" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="字典项名称" prop="itemName">
              <el-input id="itemName" v-model="dialogForm.itemName" autocomplete="off" ></el-input>
            </el-form-item>
            <el-form-item label="字典项Value" prop="itemValue">
              <el-input id="itemValue" v-model="dialogForm.itemValue" autocomplete="off" ></el-input>
            </el-form-item>
            <el-form-item label="字典项描述" prop="desc">
              <el-input id="desc" v-model="dialogForm.desc" autocomplete="off" ></el-input>
            </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="submitDialogForm" size="mini" type="primary">确 定</el-button>
        <el-button @click="handleCloseDialogPre" size="mini">取 消</el-button>
      </div> 
    </el-dialog>

  </div>
</template>

<script>
  import {getAllSysDict,getDictGroup,getSysDict,updateSysDict,addSysDict,deleteSysDict} from '../../api/system/sys_dict'

  import MixinCUD from '@/components/MixinCUD'
  import axios from 'axios'

  export default {
    name: "SystemDict",
    mixins:[MixinCUD],
    data() {
      return {
        tableData: [],
        groups:[],
        dictCodeHidden: true,
        queryFormRefName:"queryForm",
        queryForm:{
          groupCode: ""
        },
        dialogFormVisible: false,
        editDisabled: false,
        dialogTitle:"",
        dialogRefName:"dialogForm",
        dialogForm: {
          id: null,
          groupId: 0,
          dictCode: '',
          itemName: '',
          itemValue: 0,
          desc: ''
        },
        dialogFormRules: {
          itemName: [
            {required: true, message: '请输入字典项名称', trigger: 'blur'},
          ],
          itemValue: [
            {required: true, message: '请输入为正整数的字典项Value', trigger: 'blur'},
          ]
        }
      }
    },
    methods: {
      handleRefresh(){
        this.$store.dispatch("refreshDict")
          .then(res => {
            this.$message({message: "刷新配置参数到应用中成功！", type: 'success'});
          })
      },
      getData(){
        getSysDict(this.queryForm.groupCode)
          .then(res => {
            this.setData(res)
          })
      },
      updateData(){
        updateSysDict(this.dialogForm)
          .then(res => {
            this.editDisabled=false;
            this.$message({message: "更新成功", type: 'success'});
            this.submitQueryForm();//修改之后，重新查询table
            this.handleCloseDialog();
          })
      },
      addData(){
        addSysDict(this.dialogForm).then(res => {
          this.$message({message: "添加成功", type: 'success'});
          this.submitQueryForm();//新增之后，重新查询table
          this.handleCloseDialog();
        })
      },
      deleteData(row){
        this.$confirm("确定删除数据字典:["+row.groupName+":"+row.itemName+"]?")
          .then(_ => {
            deleteSysDict(row.id)
              .then(res => {
                this.submitQueryForm();//删除之后，重新查询table
                this.$message({message: "删除成功", type: 'success'});
              }).catch(err => {
                this.$message({message: err.message, type: 'error'});
              })
          });
      },
      beforeDialogClosePre(done){
        this.$confirm('确认关闭？')
          .then(_ => {
            this.$refs[this.dialogRefName].resetFields();
            this.dictCodeHidden = true;
            this.editDisabled=false;
            done();
          }).catch(_ => {});
      },
      setData(res) {
        if (res.success) {
          this.tableData = res.data
        }
      },
      setGroupData(res){
        if (res.success) {
          this.groups = res.data
        }
      },
      handleGroupChange(value){
        this.dialogForm.groupId=value;
        this.dictCodeHidden=false;
      },
      handleCloseDialogPre(){
        this.editDisabled=false;
        this.dictCodeHidden = true;
        this.handleCloseDialog()
      },
      handleEditPre(index, row, dialogTitle){
        this.editDisabled=true;
        this.handleEdit(index, row,dialogTitle)
      }
    },
    beforeRouteEnter(to, from, next) {
      axios.all([
        getAllSysDict(),
        getDictGroup()])
      .then(axios.spread(function (res1, res2) {
        next(vm => {vm.setData(res1);vm.setGroupData(res2)})
      }));
    },
  }
</script>

<style scoped>
  .el-form {
    margin-top: 20px;
  }
</style>