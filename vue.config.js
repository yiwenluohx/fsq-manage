const path = require('path')
const resolve = dir => path.join(__dirname,dir)

module.exports = {
  publicPath:process.env.NODE_ENV === 'production'?"/":"/",
  chainWebpack: config =>{
    console.log(process.env.NODE_ENV)
    config.resolve.alias
      .set('@',resolve('src'))
  },
  // devServer: {
  //   proxy: {
  //     '/api': {
  //       target: 'http://localhost:8090', // 目标服务器地址
  //       changeOrigin: true, // 是否改变源地址
  //       pathRewrite: {
  //         '^/api': '' // 重写路径
  //       }
  //     }
  //   }
  // }
}