<template>
  <!-- 统计-->
  <div style="margin-top: 80px; text-align: center">
    <el-container>
      <el-card style="width: 100%">
        <h4>每年中每个部门设备的维修费用总计</h4>
        <el-divider content-position="left"
          ></el-divider>
          
        <div class="chart eq-price-chart" id="eq-price-chart"></div>

        <h4>每种设备每年的故障率统计</h4>
        <el-divider content-position="left"
          ></el-divider
        >
        <div class="chart eq-bad-chart" id="eq-bad-chart"></div>

        <h4>每年购买各种类型设备分别有多少费用</h4>
        <el-divider content-position="left"
          ></el-divider
        >
        <div class="chart eq-typeprice-chart" id="eq-typeprice-chart"></div>
      </el-card>
    </el-container>
  </div>
</template>

<script>
import $ from "jquery";
import qs from "qs";
import { backendServer } from "@/api/index";
import { pwdIsDefault } from "@/api/system/sys_user";
export default {
  name: "Statistical",
  data() {
    return {
      tableData: [{}],
    };
  },
  mounted() {
    this.drawCategory();
    this.drawPie();
    this.drawLine();
  },
  methods: {
    drawLine() {
      let myChart = this.$echarts.init(
        document.getElementById("eq-typeprice-chart")
      );
      let data = {},
        that = this;
      data.year = "2021";
      $.ajax({
        headers: {
          JWTHeaderName: localStorage.getItem("token"),
        },
        type: "GET",
        url: "http://49.232.217.148:8203/statistic/getTypeFee",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          if (res.code && res.code == 200) {
            let xDatas = [],
              yDatas = [];

            res.data.forEach((item) => {
              xDatas.push(item.typeName);
              yDatas.push(item.totalFee == null ? 0 : item.totalFee);
            });
            /*绘制图表开始*/
            // 指定图表的配置项和数据
            var option = {
              //标题
              title: {
                text: "设备费用统计",
              },
              //工具箱
              //保存图片
              toolbox: {
                show: true,
                feature: {
                  saveAsImage: {
                    show: true,
                  },
                },
              },
              //图例-每一条数据的名字叫销量
              legend: {
                data: ["费用"],
              },
              //x轴
              xAxis: {
                // data: ["苹果", "橘子", "橙子", "香蕉", "菠萝", "榴莲"],
                data: xDatas,
              },
              //y轴没有显式设置，根据值自动生成y轴
              yAxis: {},
              //数据-data是最终要显示的数据
              series: [
                {
                  name: "费用",
                  type: "line",
                  // data: [40, 20, 35, 60, 55, 10],
                  data: yDatas,
                },
              ],
            };
            //使用刚刚指定的配置项和数据项显示图表
            myChart.setOption(option);
            /*结束*/
          } else {
            that.msg = "暂无数据";
          }
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
    drawPie() {
      let myChart = this.$echarts.init(
        document.getElementById("eq-price-chart")
      );
      let data = {},
        that = this;
      data.year = "2021";
      $.ajax({
        headers: {
          JWTHeaderName: localStorage.getItem("token"),
        },
        type: "GET",
        url: "http://49.232.217.148:8203/statistic/statisticsDeptRepairFee",
        data: qs.stringify(data),
        async: true,
        success: function (res) {
          if (res.code && res.code == 200) {
            let Datas = [];
            res.data.forEach((item) => {
              let itemData = {};
              itemData.value = item.repairFee == null ? 0 : item.repairFee;
              itemData.name = item.orgName;
              Datas.push(itemData);
            });
            /*绘制图表开始*/
            // 指定图表的配置项和数据
            //饼图
            myChart.setOption({
              series: [
                {
                  name: "访问来源",
                  type: "pie", // 设置图表类型为饼图pie
                  radius: "55%", // 饼图的半径，外半径为可视区尺寸（容器高宽中较小一项）的 55% 长度。
                  // data: [
                  //   // 数据数组，name 为数据项名称，value 为数据项值
                  //   { value: 235, name: "视频广告" },
                  //   { value: 274, name: "联盟广告" },
                  //   { value: 310, name: "邮件营销" },
                  //   { value: 335, name: "直接访问" },
                  //   { value: 400, name: "搜索引擎" },
                  // ],
                  data: Datas,
                },
              ],
            });
            /*结束*/
          } else {
            that.msg = "暂无数据";
          }
        },
        error: function (e) {
          console.log(e);
        },
      });
    },
    drawCategory() {
      let myChart = this.$echarts.init(document.getElementById("eq-bad-chart"));
      let data = {},
        that = this;
      data.year = "2021";

        $.ajax({
          headers: {
           JWTHeaderName: localStorage.getItem("token"),
          },
          type: "GET",
          url: "http://49.232.217.148:8203/statistic/statisticsHitchRate",
          data: qs.stringify(data),
          async: true,
          success: function (res) {
            if (res.code && res.code == 200) {
              let types = [],
                Nums = [];

              res.data.forEach((item) => {
                types.push(item.typeName);
                Nums.push(item.hitchRate);
              });
            // 绘制图表
            /*开始*/
            // 指定图表的配置项和数据
 //柱图
      let option = {
        grid: {
          left: 10,
          right: 65,
          top: 114,
          bottom: 100,
        },
        xAxis: [
          {
            type: "category", //横向网格
            splitLine: {
              show: true,
              lineStyle: {
                color: "#e1e1e1",
              },
            },
            axisTick: {
              show: false,
            }, //是否显示x轴线
            axisLine: {
              show: false,
            }, //x轴字体设置
            axisLabel: {
              rotate: 0,
              show: true,
              textStyle: {
                fontSize: "22px",
                fontFamily: "PingFang-SC-Medium",
                // padding: [5,0,0,0],
                color: "#000000",
              },
            },
            // data: ["A区", "B区", "C区", "D区", "E区", "F区"],
            data:types,
          },
        ],
        yAxis: [
          {
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "#e1e1e1",
              },
            },
            axisTick: {
              show: false,
            },
            axisLine: {
              show: false,
            },
            axisLabel: {
              show: true,
              textStyle: {
                fontSize: 20,
                color: "#838383",
              },
            },
          },
        ],
        series: [
          {
            type: "bar",
            // data: [145, 159, 6, 145, 149, 50],
            data:Nums,
            barWidth: 30, //柱子的宽度
            silent: true,
            itemStyle: {
              normal: {
                color: function (params) {
                  //设置默认某一行颜色以及点击之后颜色变化，颜色均为渐变色
                  return new echarts.graphic.LinearGradient(
                    0,
                    1,
                    0,
                    0,
                    [
                      {
                        offset: 0,
                        color: "#1a79c9", // 0% 处的颜色
                      },
                      {
                        offset: 1,
                        color: "#46aafd", // 100% 处的颜色
                      },
                    ],
                    false
                  );
                },
                label: {
                  show: true,
                  position: "top",
                  // formatter: '{b}\n{c}'
                  formatter: function (a) {
                    return a.value + "%";
                  },
                },
              },
            },
          },
        ],
      };
      myChart.setOption(option);
            /*结束*/
        } else {
          that.msg = "暂无数据";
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
.chart {
  width: 100%;
  height: 400px;
}
</style>