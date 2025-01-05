<template>
  <div class="mod-demo-echarts">


    <el-table
      :data="tableData">
      <el-table-column
        prop="date"
        label="日期"
        width="180">
      </el-table-column>
      <el-table-column
        prop="name"
        label="姓名"
        width="180">
      </el-table-column>
      <el-table-column prop="name">
        <template slot-scope="scope">
          <div style="height: 200px;width:400px" :ref="'echarts'+scope.row.id"></div>
        </template>
      </el-table-column>
    </el-table>


  </div>
</template>

<script>
  var echart = require('echarts')
  export default {
    data () {
      return {
        tableData: []
      }
    },
    mounted () {
      this.init()
    },

    methods: {
      init() {
        this.$http({
          url: this.$http.adornUrl('/wxts/more'),
          method: 'get',
        }).then(({data}) => {
          this.tableData = [
            {
              date: '2016-05-02',
              name: '王小虎',
              id: '1',
              number:[{value: 123, name: '一产'}, {value: 20, name: '二产'}, {value: 52, name: '三产'}],//个数

            }, {
              id: '2',
              date: '2016-05-04',
              name: '王小虎',
              number:[{value: 123, name: '一产'}, {value: 20, name: '二产'}, {value: 52, name: '三产'}],//个数

            }, {
              id: '3',
              date: '2016-05-01',
              name: '王小虎',
              number:[{value: 123, name: '一产'}, {value: 20, name: '二产'}, {value: 52, name: '三产'}],//个数
            }, {
              id: '4',
              date: '2016-05-03',
              name: '王小虎',
              number:[{value: 123, name: '一产'}, {value: 20, name: '二产'}, {value: 52, name: '三产'}],//个数

            }
          ];
        })
        this.getEcharts()
      },
      getEcharts() {
        setTimeout(_ => {
          this.tableData.forEach(e => {
            let myChart = echarts.init(this.$refs['echarts' + e.id]);
            myChart.setOption({
              tooltip: {
                trigger: 'item',
                formatter: "{a} <br/>{b}: {c} ({d}%)"
              },
              toolbox: {
                show: true,
                y: '-10',
                iconStyle:{
                  normal:{
                    color:'#fff',//设置颜色
                  }
                },
              },
              series: [
                {
                  name: '项目个数',
                  type: 'pie',
                  radius: [0, '30%'],
                  color: ['#99d2dd', '#88b0bb', '#1c7099', ],
                  label: {
                    normal: {
                      position: 'inner'
                    }
                  },
                  data: e.number
                },
               ]

            });
            window.addEventListener("resize", () => {
              myChart.resize();
            });
          })
        }, 1000)
      }
    }
  }
</script>

<style lang="scss">
  .mod-demo-echarts {
    > .el-alert {
      margin-bottom: 10px;
    }
    > .el-row {
      margin-top: -10px;
      margin-bottom: -10px;
      .el-col {
        padding-top: 10px;
        padding-bottom: 10px;
      }
    }
    .chart-box {
      min-height: 400px;
    }
  }
</style>
