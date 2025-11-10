<template>
    <div class="login">
        <el-form class="login-form">
            <h3 class="title">账号登录</h3>

            <el-alert :title="loginForm.errorMsg" type="error" v-show="loginForm.errorVisible">
            </el-alert>
            <el-form-item >
                <el-input v-model="loginForm.username" type="text"
                          auto-complete="off" placeholder="账号">
                </el-input>
            </el-form-item>
            <el-form-item >
                <el-input v-model="loginForm.password" type="password"
                          auto-complete="off" placeholder="密码">
                </el-input>
            </el-form-item>

            <el-form-item style="width:100%;">
              <el-row :gutter="20">
                <el-col>
                  <el-button @click="userpwdLogin" size="medium" type="primary" style="width:100%;">
                    <span>登 录</span>
                  </el-button>
                </el-col>
              </el-row>
            </el-form-item>

        </el-form>
    </div>


</template>

<script>
    import {setJwtToken, setRefreshToken} from '@/lib/utils'
    import {login} from '@/api/system/sys_user'
    export default {
        name: "login",
        data() {
            return {
                loginForm: {
                    username: "",
                    password: "",
                    errorMsg:"",
                    errorVisible: false
                },
                dialogVisible: false
            };
        },
        methods:{
            userpwdLogin(){
                login(this.loginForm.username,
                    this.loginForm.password
                ).then(res =>{
                    setJwtToken(res.data)
                    // setJwtToken(res.data.access_token);
                    localStorage.setItem('token',res.data)
                    this.$router.push("home");
                }).catch(err => {
                    console.log(err.message)
                    this.loginForm.errorMsg = err.message;
                    this.loginForm.errorVisible = true;
                });
            },
            getPassword(){

            }
        }
    }
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
    .login {
        display: flex;
        justify-content:flex-end;
        align-items:center;
        height: 100%;
        background-image: url("../assets/img/login-bg.png");
        background-size: cover;
    }
    .login-form {
        border-radius: 6px;
        background: #ffffff;
        width: 360px;
        margin-right: 20%;
        margin-top: -5%;
        padding: 25px 30px;
        .title{ text-align: center; color:#404655;}
        .el-input {
            height: 38px;
            input {
                height: 38px;
            }
        }

    }
</style>