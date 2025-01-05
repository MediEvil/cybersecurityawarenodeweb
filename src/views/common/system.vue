<template>
    <div class="system" style="color: #fff">
      <div class="border">
        <table>
          <thead>
          <th width="10%">序号</th>
          <th width="15%">系统状态</th>
          <th width="15%">账号</th>
          <th width="15%">登陆类型</th>
          <th width="20%">登陆IP</th>
          <th width="25%">登陆时间</th>
          </thead>
        </table>
        <vue-seamless-scroll :data="listData" :class-option="defaultOption" class="ul-scoll">
          <ul >
            <li v-for="(item, index) in listData" :key='index'>
              <span class="title1">{{index+1}}</span>
              <span class="title2">{{item.xtzt}}</span>
              <span class="title2">{{item.userName}}</span>
              <span class="title2">{{item.operation}}</span>
              <span class="title3">{{item.ip}}</span>
              <span class="title4">{{item.createDate}}</span>
            </li>
          </ul>
        </vue-seamless-scroll>
      </div>
    </div>
</template>

<script>
  import vueSeamlessScroll from 'vue-seamless-scroll'

  export default {
    name: 'system',
    components: {
      vueSeamlessScroll
    },
    data() {
// 这里存放数据
      return {
        listData: []
      }
    },
// 监听属性 类似于data概念
    computed: {
      defaultOption() {
        return {
          step: 0.5, // 数值越大速度滚动越快
          limitMoveNum: 2, // 开始无缝滚动的数据量 this.dataList.length
          hoverStop: true, // 是否开启鼠标悬停stop
          direction: 1, // 0向下 1向上 2向左 3向右
          openWatch: true, // 开启数据实时监控刷新dom
          singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
          singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
          waitTime: 1000 // 单步运动停止的时间(默认值1000ms)
        }
      }

    },
// 方法集合
    methods: {},
// 监控data中的数据变化
    watch: {},
// 生命周期 - 创建完成（可以访问当前this实例）
    created() {

    },
// 生命周期 - 挂载完成（可以访问DOM元素）
    created() {
      this.$http({
        url: this.$http.adornUrl('/xtgl/getXtglList'),
        method: 'post',
      }).then(({data}) => {
        if (data && data.code === 0) {
          this.listData = data.data
        }
      })
    }

  }
</script>

<style scoped lang="scss">
  * {
    margin: 0;
    padding: 0;
  }
  table {
    width: 100%;
  }
  th {
    height: 40px;
    line-height: 40px;
    font-size: 16px;
    background-color: rgba(180, 181, 198, 0.1);
  }
  ul,li{list-style:none}
  .system {
    width: 100%;
    height: 100%;
    position: fixed;
    background: url('./demo/images/14.gif') no-repeat;
  }
  .border {
    box-shadow: 0px 0px 10px #00bfff;
    background: linear-gradient(#00bfff,#00bfff) left top,
    linear-gradient(#00bfff,#00bfff) left bottom,
    linear-gradient(#00bfff,#00bfff) right top,
    linear-gradient(#00bfff,#00bfff) right bottom;
    background-size: 2px 2px;
    background-repeat: no-repeat;
    margin-top: 6%;
    overflow: hidden;
    border: 1px solid #283dff;
    height: 86%;
  }
  .ul-scoll {
    width: 100%;
    height: 100%;
    overflow: hidden;
    li {
      height: 30px;
      line-height: 30px;
      width: 100%;
      text-align: center;
      background: transparent;
      display: flex; //设置flex布局，否则span标签无法设置宽度
      .title1{
        width: 10%;
      }
      .title2{
        width: 15%;
      }
      .title3{
        width: 20%;
      }
      .title4{
        width: 25%;
      }
    }
  }
</style>



