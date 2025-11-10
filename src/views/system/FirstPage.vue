<template>
<!-- 法颂契统计页 -->
  <div style="margin-top: 80px; text-align: center">
    <h2>欢迎登录法颂契后台管理系统！</h2>
    <!-- <Statistical></Statistical> -->
  </div>
</template>

<script>
import $ from "jquery";
import { pwdIsDefault } from "@/api/system/sys_user";
import Statistical from './Statistical';
export default {
  name: "FirstPage",
  components:{
    Statistical:Statistical,
  },
  data() {
    return {
      tableData: [{}],
      queryFormRefName: "QueryForm",
      QueryForm: {
        username: "",
        phone: "",
        enabled: "",
        email: "",
        orgId: null,
        type: "",
        status: "",
        timeRange: ["", ""],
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
        username: "",
        phone: "",
        email: "",
        orgId: null,
      },
      dialogFormRules: {
        username: [
          { required: true, message: "请输入用户名称", trigger: "blur" },
        ],
        orgId: [{ required: true, message: "请选择用户组织", trigger: "blur" }],
        email: [
          { type: "email", message: "请输入正确的邮箱地址", trigger: "blur" },
        ],
        phone: [
          {
            pattern: /^1[34578]\d{9}$/,
            message: "目前只支持中国大陆的手机号码",
            trigger: "blur",
          },
        ],
      },
      DialogVisible: false, //分配弹窗
      curEqNumber: null, //当前分配设备
      checkedPeopele: ["复选框 A"],
    };
  },
  created: function () {
    // pwdIsDefault().then(res => {
    //   if(res.isok && res.data){//表示正在使用默认密码
    //     this.$confirm("您仍在使用系统初始化密码，建议您去修改", '提示', {
    //       confirmButtonText: '现在就去',
    //       cancelButtonText: '以后再说',
    //       type: 'warning'
    //     })
    //     .then(_ => {
    //       this.$router.push({name:"personal"})
    //     });
    //   }
    // })
  },
  methods: {
    handleDist(parame) {
      this.DialogVisible = true;
      //  this.curEqNumber = parame.curEqNumber;
    },
    handleAdd(parame) {
      console.log(parame);
      this.dialogFormVisible = true;
      //新增时所有dialogform表单数据置空
      this.$set(this.dialogForm, "username", "");
      this.$set(this.dialogForm, "phone", "");
      this.$set(this.dialogForm, "email", "");
    },
    handleEdit(parame) {
      console.log(parame);
      this.dialogFormVisible = true;
      //新增时所有dialogform表单数据置空
      this.$set(this.dialogForm, "username", parame.username);
      this.$set(this.dialogForm, "phone", parame).phone;
      this.$set(this.dialogForm, "email", parame.email);
      this.$set(this.dialogForm, "id", parame.id);
    },
    saveDist() {
      this.DialogVisible = false;
    },
    submitDialogForm() {
      this.dialogFormVisible = false;
      let data = {},
        that = this;
      data.eqName = this.ruleForm.eqName;
      data.eqNumber = this.ruleForm.eqNumber;
      data.eqStatus = Number(this.ruleForm.eqStatus);
      data.eqType = Number(this.ruleForm.eqType);
      data.borrowPeople = Number(this.ruleForm.borrowPeople);
      data.priceRange = Number(this.ruleForm.priceRange);
      data.eqPrice = Number(this.ruleForm.eqPrice);
      data.id = Number(this.ruleForm.id);
      data.borrowName = this.ruleForm.borrowName;
      data.borrowDesc = this.ruleForm.borrowDesc;
      data.borrowTime = this.ruleForm.borrowTime;
      data.createBy = "tt";
      // data.createTime = (new Date()).toString();
      data.createTime = this.ruleForm.createTime;
      data.updateBy = "tt";
      // data.updateTime = (new Date()).toString();
      data.updateTime = this.ruleForm.updateTime;
      data.returnTime = this.ruleForm.returnTime;
      // $.ajax({
      //   headers: {
      //     Authorization: "Bearer " + localStorage.getItem("token"),
      //   },
      //   type: "POST",
      //   url: "http://49.232.217.148:8201/eq/add",
      //   data: JSON.stringify(data),
      //   async: true,
      //   dataType: "json",
      //   contentType: "application/json;charset=utf-8",
      //   success: function (res) {
      //     var resData = res.data;
      //     if (res.code == 200) {
      //       that.$message({
      //             type: "success",
      //             message: "添加成功～",
      //           });
      //           setTimeout(function(){
      //               that.$router.push({ name: "EquipIndex", params: {} });
      //           },1500);
      //     } else {
      //       //   this.$message.error(res.message);
      //       that.errorMsg = res.message;
      //       that.$message({
      //         message: that.errorMsg,
      //         type: "warning",
      //       });
      //     }
      //   },
      //   error: function (e) {
      //     console.log(e);
      //   },
      // });
    },
  },
};
</script>

<style scoped>
.addbtn {
  float: right;
}
</style>