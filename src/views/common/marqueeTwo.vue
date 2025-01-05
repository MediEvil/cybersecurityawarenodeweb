<template>
  <div class="flow" ref="scrollview" @mousewheel="scrollChange">
    <div class="title">
      <h1 class="title-text">威胁链条</h1>
    </div>
    <div class="tree-select-css">
      <treeselect @input="load" v-show="roleId == '9'" noOptionsText="暂无数据" v-model="eqId" :options="orgOptions" :normalizer="normalizer" placeholder="选择机构" />
    </div>
    <div class="inner-item items-group" v-for="(item,index) in dataList" :key="index +'dataList'">
      <div class="i-process end">
        <div class="top-box">
          <p class="tp-left">{{item.internetIp}}</p>
          <p class="tp-right">{{item.localIp}} </p>
        </div>
        <div class="list clearfix">
          <div class="row-box">
            <div class="list-row" v-for="(items,index) in item.ipList" :key="index + 'ip'">
              <el-tooltip placement="left">
                <div slot="content">{{items.server}} : {{items.sniffTime}}</div>
                <div class="btn h poa t-c"
                     style="transform: translate(0px, 0px); opacity: 1;">
                  <div class="light por"></div>
                </div>
              </el-tooltip>
            </div>
          </div>
        </div>
        <div class="bottom-box">
          <p class="bt-left">{{item.dstPosition}}</p>
          <p class="bt-right">{{item.srcPosition}}</p>
        </div>
      </div>
    </div>
    <img src="../common/demo/images/marqueeImg/top.png" v-show="topShow" class="icon-top" @click="goto">
  </div>

</template>

<script>
  import $ from 'jquery'
  import Treeselect from "@riophae/vue-treeselect";
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";

  export default {
    name: "marquee",
    components: {
      Treeselect
    },
    data() {
      return {
        roleId:this.$cookie.get('roleId'),
        eqId:null,
        orgOptions: [],
        dataList: [],
        timer: null,  // 定时器名称
        scrollTop: null,
        topShow: false,
        currentPage: 1,
        limit: 5,
        totalPage: 0,
        loadTimer: null,
      }
    },
    beforeDestroy() {
      clearInterval(this.loadTimer);
      clearInterval(this.timer);
      // 移除监听
      const scrollview = this.$refs['scrollview']
      scrollview.removeEventListener('scroll', this.scrollChange, true)

    },
    destroyed() {
      //清除定时器
      clearInterval(this.loadTimer);
      clearInterval(this.timer);
    },
    watch: {
      scrollTop: {
        handler(newVal, oldVal) {
          if (newVal >= 700) {
            this.topShow = true
          } else {
            this.topShow = false
          }
        },
        immediate: true,
      }
    },
    created() {
      this.getOrgList()
      this.load()
    },
    mounted() {
      // 添加滚动监听，该滚动监听了拖拽滚动条
      const scrollview = this.$refs['scrollview']
      scrollview.addEventListener('scroll', this.scrollChange, true)

      var _this = this
      scrollview.addEventListener('scroll', function () {
        const scrollDistance = scrollview.scrollHeight - scrollview.scrollTop - scrollview.clientHeight;
        if (scrollDistance <= 0) {//等于0证明已经到底，可以请求接口
          if (_this.currentPage < _this.totalPage) {//当前页数小于总页数就请求
            clearInterval(_this.timer);
            _this.currentPage++;//当前页数自增

            var counter = 0;
              for (const m of _this.dataList) {
                for (const key in m.ipList) {
                  counter++;
                }
              }
            _this.$http({
              url: _this.$http.adornUrl('/wxltSummary/ltNew'),
              method: 'post',
              data: _this.$http.adornData({
                page: _this.currentPage,
                limit: 5,
                eqId:_this.eqId
              })
            }).then(({data}) => {
              _this.dataList = _this.dataList.concat(data.data.records)
              $(".i-process .btn").eq(counter).addClass("cur")
              var LightNum = counter
              _this.timer = setInterval(function () {
                LightNum++;
                if (LightNum == $(".i-process .btn").length) {
                  LightNum = counter
                }
                $(".i-process .btn").eq(LightNum).addClass("cur").siblings().removeClass("cur")

              }, 100);


            })
          }
        }
      })
    },
    methods: {
      /** 查询机构 */
      getOrgList() {
        this.$http({
          url: this.$http.adornUrl('/sys/organ/queryOrganList'),
          method: 'get',
        }).then(({data}) => {
          if (data && data.code === 0) {
            this.orgOptions = data.obj
          } else {
            this.$message.warning(data.msg)
            this.orgOptions = []
          }
        })

      },
      /** 转换机构数据结构 */
      normalizer(node) {
        if (node.children && !node.children.length) {
          delete node.children;
        }
        return {
          id: node.eqId,
          label: node.name,
          children: node.children
        };
      },
      scrollChange() {
        this.scrollTop = this.$refs['scrollview'].scrollTop
      },
      goto() {
        this.$refs['scrollview'].scrollTop = 0
      },
      load(eqId) {
        //下拉框查询currentPage设为1
        this.currentPage = 1
        this.$http({
          url: this.$http.adornUrl('/wxltSummary/ltNew'),
          method: 'post',
          data: this.$http.adornData({
            page: this.currentPage,
            limit: 5,
            eqId:eqId
          })
        }).then(({data}) => {
          this.dataList = data.data.records
          this.totalPage = data.data.pages
          this.currentPage++;//当前页数自增

          $(".i-process .btn").eq(0).addClass("cur")
          var LightNum = 0
          this.loadTimer = setInterval(function () {
            LightNum++;
            if (LightNum == $(".i-process .btn").length) {
              LightNum = 0
            }
            $(".i-process .btn").eq(LightNum).addClass("cur").siblings().removeClass("cur")

          }, 100);

        })

      }
    },

  }
</script>

<style scoped lang="scss">

  /* 公共样式表css */

  .clearfix::after {
    clear: both;
    content: ".";
    display: block;
    height: 0;
    visibility: hidden;
  }

  .row-box {
    width: 1080px;
    height: 333px;
    display: flex;
    justify-content: space-between;
    flex-wrap: nowrap;
    margin-left: 20px;
  }

  .list-row {
    margin-top: 102px;
  }

  /* 必要布局样式css */
  .i-process .list {
    background: url("demo/images/marqueeImg/line-3.png") no-repeat center;
    margin: 0 auto;
    width: 1200px;
    height: 333px;
  }

  .fl {
    float: left;
    display: inline;
  }

  .fr {
    float: right;
    display: inline;
  }

  .por {
    position: relative;
  }

  .poa {
    position: absolute;
  }

  .flow, .cooperation {
    background-color: #fff;
  }

  .flow {
    height: 100vh;
    text-align: center;
    background: url('./demo/images/14.gif') no-repeat;
    position: relative;
    overflow: auto;

  }

  .title {
    padding: 60px 0 40px 0;
  }

  .title-text {
    position: relative;
    padding-bottom: 20px;
    font-size: 34px;
    color: #666666;
    font-weight: normal;
  }

  .title-text:after {
    content: '';
    display: block;
    position: absolute;
    left: 50%;
    bottom: 0;
    width: 110px;
    height: 6px;
    margin-left: -52px;
    background-color: #43cdab;
  }

  .title-description {
    margin-top: 40px;
    color: #b0b0b0;
  }

  .title-description {
    margin-top: 30px;
  }

  .roll-box {
    width: 100%;
    height: 333px;
    overflow: auto;
  }

  .inner-item {
    margin: 0 auto;
    position: relative;
    background: url("demo/images/marqueeImg/border.png") no-repeat center;
  }

  .i-process {
    position: relative;
    width: 1200px;
    margin: 0 auto;
  }

  .i-process .hold {
    width: 1106px;
    height: 352px;
    margin: 0 auto;
  }

  .i-process .btn {
    width: 68px;
    height: 130px;
    line-height: 3;
    color: #8f8f95;
    text-align: center;
    transform: translateX(50px);
    opacity: 0;
  }


  .i-process .btn.cur {
    color: #43cdab;
  }

  /*中心圆点*/
  .i-process .btn .light {
    float: left;
    width: 10px;
    height: 10px;
    border-radius: 5px;
    background: #fff;
    margin: 58px 28px;
  }

  .i-process .btn .light:after {
    content: "";
    position: absolute;
    left: -10px;
    top: -10px;
    z-index: -1;
    width: 30px;
    height: 30px;
    border-radius: 15px;
    background: #43cdab;
    opacity: 0.3;
  }

  .i-process .btn.cur .light:after {
    animation: Circle 1.2s infinite linear;
  }

  .i-process .btn.cur .light:after {
    animation: Circle 1.2s infinite linear;
  }

  .i-process .btn .circle {
    width: 68px;
    height: 68px;
    border-radius: 34px;
    background: #edeff1;
    margin: 12px 0;
  }

  .i-process .btn.cur .circle {
    background: #43cdab;
  }

  .i-process .btn .circle:after {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    width: 68px;
    height: 68px;
  }

  .i-process .btn.cur .circle:after {
    background-position: 0 -68px;
  }


  .i-process {
    /* height: 350px; */
  }

  .w-f {
    width: 100%;
  }

  .h-f {
    height: 100%;
  }

  .fwn {
    font-weight: normal;
  }

  .tac {
    text-align: center;
  }

  .t-f {
    transition: all 0.5s;
  }

  .t-c {
    transition: color 0.5s;
  }

  .t-bg {
    transition: background 0.5s;
  }

  @keyframes Circle {
    0% {
      transform: scale(0.5);
      opacity: 0;
    }

    50% {
      transform: scale(1);
      opacity: 0.3;
    }

    100% {
      transform: scale(0.5);
      opacity: 0;
    }
  }

  .bottom-box {
    position: absolute;
    width: 100%;
    top: 195px;
    left: 0;
    color: #8f8f95;

    .bt-left {
      float: left;
      margin-left: 3%;
    }

    .bt-right {
      float: right;
      margin-right: 3%;
    }
  }

  .top-box {
    position: absolute;
    width: 100%;
    top: 105px;
    left: 0;
    color: #8f8f95;

    .tp-left {
      float: left;
      margin-left: 3%;
    }

    .tp-right {
      float: right;
      margin-right: 3%;
    }
  }

  .icon-top {
    position: fixed;
    right: 5%;
    bottom: 5%;
    width: 40px;
    height: 40px;
  }

  .vue-treeselect /deep/ .vue-treeselect__control {
    background-color: #ebeef51c;
  }

  .vue-treeselect /deep/ .vue-treeselect__menu {
    background-color: #1e395b;
  }

  .vue-treeselect /deep/ .vue-treeselect__single-value {
    color: #FFFFFF;
  }

  /deep/ .vue-treeselect--single .vue-treeselect__option--selected {
    background: rgba(153, 174, 253, 1) !important;
    color: #ffffff;
  }

  /deep/ .vue-treeselect--single .vue-treeselect__option {
    //background: transparent;
    background: #1e395b;
    color: #ffffff;
  }

  /deep/ .vue-treeselect--single .vue-treeselect__option:hover {
    background: rgba(153, 174, 253, 1);
  }
  /deep/.vue-treeselect--focused:not(.vue-treeselect--open) .vue-treeselect__control {
    border-color: #17B3A3;
    //box-shadow: 0 0 0 3px rgba(3, 155, 229, 0.1);
  }
  .tree-select-css{
    margin-left: 20%;
    width: 300px;
    padding-bottom: 20px;
  }
</style>
