<template>
<div class="chain">
  <div class="outbox"  ref='outbox'>
       <div class="center-window"  ref='movebox'>
        <div class="arrows" v-for="(item,index) in sendVal" :key="index" @mouseover="suspend()" @mouseleave="revert()">
          <!--IP-->
          <div class="top-font">
            <span class="top_source">{{item.internetIp}}</span>
            <span class="top_dest">{{item.localIp}}</span>
          </div>
          <!--箭头体-->
          <div class="arrows-body">
            <span class="circle"></span>
            <span class="triangle-right"></span>
          </div>
          <!--地址-->
          <div class="down-font">
            <span class="down_source">{{item.dstCountry}}&nbsp;&nbsp;{{item.dstRegion}}&nbsp;&nbsp;{{item.dstCity}}</span>
            <span class="down_dest">{{item.srcCountry}}&nbsp;&nbsp;{{item.srcRegion}}&nbsp;&nbsp;{{item.srcCity}}</span>
          </div>

          <!--虚线-->
          <div v-if="item.lineSize>5" class="lines" >
            <div v-for="(value,key) in item.mapList" :key="key" class="lines-group">
              <div v-for="(i,index) in value" :key="index" class="inline">
                <el-tooltip class="item" effect="dark"  placement="top-start">
                  <div slot="content">{{i.server}}&nbsp;——&nbsp;{{i.sniffTime}}</div>
                  <img src="../../assets/img/line.png"  class="lineimg">
                </el-tooltip>
              </div>
            </div>
          </div>

          <!--五条虚线样式-->
          <div v-if="item.lineSize<=5" class="lines">
            <div v-for="(i,index) in item.allList" :key="index" class="lines-group">
              <div class="inline" >
                <div class="f-top-font">{{i.server}}</div>
                <div class="f-bottom-font">{{i.sniffTime}}</div>
                <el-tooltip class="item" effect="dark" placement="top-start">
                  <div slot="content">{{i.server}}&nbsp;——&nbsp;{{i.sniffTime}}</div>
                  <img src="../../assets/img/line.png" class="lineimg ">
                </el-tooltip>
              </div>
            </div>
          </div>
        </div>
        <div class="arrows" v-for="(item,index) in sendVal" :key="(index+1)*100" v-if="isShow"  @mouseover="suspend()" @mouseleave="revert()">
        <!--IP-->
        <div class="top-font">
          <span class="top_source">{{item.internetIp}}</span>
          <span class="top_dest">{{item.localIp}}</span>
        </div>
        <!--箭头体-->
        <div class="arrows-body">
          <span class="circle"></span>
          <span class="triangle-right"></span>
        </div>
        <!--地址-->
        <div class="down-font">
          <span class="down_source">{{item.dstCountry}}&nbsp;&nbsp;{{item.dstRegion}}&nbsp;&nbsp;{{item.dstCity}}</span>
          <span class="down_dest">{{item.srcCountry}}&nbsp;&nbsp;{{item.srcRegion}}&nbsp;&nbsp;{{item.srcCity}}</span>
        </div>

        <!--虚线-->
        <div v-if="item.lineSize>5" class="lines" >
          <div v-for="(value,key) in item.mapList" :key="key" class="lines-group">
            <div v-for="(i,index) in value" :key="index" class="inline">
              <el-tooltip class="item" effect="dark"  placement="top-start">
                <div slot="content">{{i.server}}&nbsp;——&nbsp;{{i.sniffTime}}</div>
                <img src="../../assets/img/line.png"  class="lineimg">
              </el-tooltip>
            </div>
          </div>
        </div>

        <!--五条虚线样式-->
        <div v-if="item.lineSize<=5" class="lines">
          <div v-for="(i,index) in item.allList" :key="index" class="lines-group">
            <div class="inline" >
              <div class="f-top-font">{{i.server}}</div>
              <div class="f-bottom-font">{{i.sniffTime}}</div>
              <el-tooltip class="item" effect="dark" placement="top-start">
                <div slot="content">{{i.server}}&nbsp;——&nbsp;{{i.sniffTime}}</div>
                <img src="../../assets/img/line.png" class="lineimg ">
              </el-tooltip>
            </div>
          </div>
        </div>
      </div>
      </div>
  </div>
</div>
</template>

<script>
  export default {
    name:'marqueee',
    props:{
      sendVal:Array
    },
    data() {
      return {
        isShow:true,
        initTop:0,
        animateTarget:null,
        rafId:null

      }
    },
    mounted:function(){
      this.animateTarget = this.$refs.movebox;
      this.animateFn()
    },
    beforeDestroy() {
      cancelAnimationFrame(this.rafId);
    },
    methods:{
      animateFn(){
        this.initTop++;
        if (this.initTop >= this.animateTarget.offsetHeight / 2) {
          this.initTop = 0;
        }
        this.animateTarget.style = "transform: translateY(-" + this.initTop + "px)";
        this.rafId = requestAnimationFrame(this.animateFn)
      },
      suspend(){
        cancelAnimationFrame(this.rafId)
      },
      revert(){
        this.animateFn()
      }
    }
  }
</script>

<style lang="scss" scoped>
  @import "../../assets/scss/marqueeStyle.scss";
</style>
