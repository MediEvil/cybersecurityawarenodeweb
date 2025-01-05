<template>
  <!--  在线版地图-->
  <div id="demo" :style="{height:insertHeight}">
<!--    <div class="logo">-->
<!--      <img src="../../../assets/img/中交logo.svg" style="width: 100%">-->
<!--    </div>-->
    <div  class="title">智能网络安全矢量监测平台（ICVMP）</div>

    <div class="demoLeft" @mouseover="seen=true" @mouseleave="seen=false">
      <a class="demoLeft-a" v-show="seen" @click="mapBtn">总体态势</a>
      <a class="demoLeft-a" v-show="seen" @click="threatenBtn">威胁态势</a>
      <a class="demoLeft-a" v-show="seen" @click="chainBtn">威胁链条</a>
      <a class="demoLeft-a" v-show="seen" @click="policeBtn">报警报告</a>
      <a class="demoLeft-a" v-show="seen" v-if="roleId == '9' || roleId == '19'" @click="systemBtn">系统管理</a>
    </div>
    <div class="time" >
      <div class="clock-year">
        <div class="digit year">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit year">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit yearTwo">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit yearTwo">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <span class="time-year">-</span>
        <div class="digit month">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit month">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <span class="time-year">-</span>
        <div class="digit data">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit data">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>

        <div class="digit hours">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit hours">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="separator"></div>
        <div class="separator-two"></div>
        <div class="digit minutes">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit minutes">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="separator"></div>
        <div class="separator-two"></div>
        <div class="digit seconds">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
        <div class="digit seconds">
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
          <div class="segment"></div>
        </div>
      </div>
<!--      @mouseover="SystemManagement"  -->
      <img src="../../../assets/img/17.png" class="el-icon-d-arrow-right systemIcon"  @click="SystemManagement">
    </div>

    <div class="rightContainer" v-show="mapshow">
      <p class="more" @click="moreDialog = true">更多<i class="el-icon-more"></i></p>

      <div class="block el-date" @mouseover="warpShow=true" @mouseleave="warpShow=false">
        <treeselect @input="orgChange" v-show="warpShow && roleId == '9'" noOptionsText="暂无数据" v-model="eqId" :options="orgOptions" :normalizer="normalizer" placeholder="选择机构" />
        <!--        <el-date-picker-->
<!--          v-show="warpShow"-->
<!--          v-model="pickerTime"-->
<!--          value-format="yyyy-MM-dd"-->
<!--          type="daterange"-->
<!--          align="right"-->
<!--          unlink-panels-->
<!--          @change="pickerChange"-->
<!--          range-separator="至"-->
<!--          start-placeholder="开始日期"-->
<!--          end-placeholder="结束日期">-->
<!--        </el-date-picker>-->
      </div>
<!--      <div class="probe el-date" @mouseover="warpShow=true" @mouseleave="warpShow=false">-->
<!--        <el-select v-model="probeValue" v-show="warpShow" @change="probeChange" multiple placeholder="请选择探针"-->
<!--                   :popper-append-to-body="false">-->
<!--          <el-option-->
<!--            v-for="item in probeOptions"-->
<!--            :key="item.probeNum"-->
<!--            :label="item.probeName"-->
<!--            :value="item.probeNum"-->
<!--            class="provinces_select">-->
<!--          </el-option>-->
<!--        </el-select>-->
<!--      </div>-->

      <div class="leftContainer-box" @mouseover="warpShow=true" @mouseleave="warpShow=false">
        <div class="wrap" v-show="warpShow">
          <a :class="'btn-'+item.name" @click="checkboxBtn(item.name,$event)" v-for="item in servers" :key="item.id">{{item.name}}</a>
        </div>
      </div>
      <div id="map"></div>
    </div>
    <div class="rightContainer" v-show="threatenshow">
      <p class="more" @click="morewarpDialog = true">更多<i class="el-icon-more"></i></p>
      <div class="block el-date" @mouseover="warpShowTwo=true" @mouseleave="warpShowTwo=false">
        <treeselect @input="orgChangeTwo" v-show="warpShowTwo && roleId == '9'" noOptionsText="暂无数据" v-model="eqIdTwo" :options="orgOptions" :normalizer="normalizer" placeholder="选择机构" />
        <!--        <el-date-picker-->
<!--          v-show="warpShowTwo"-->
<!--          v-model="pickerTimeTwo"-->
<!--          value-format="yyyy-MM-dd"-->
<!--          type="daterange"-->
<!--          align="right"-->
<!--          unlink-panels-->
<!--          @change="pickerChangeTwo"-->
<!--          range-separator="至"-->
<!--          start-placeholder="开始日期"-->
<!--          end-placeholder="结束日期">-->
<!--        </el-date-picker>-->
      </div>
<!--      <div class="probe el-date" @mouseover="warpShowTwo=true" @mouseleave="warpShowTwo=false">-->
<!--        <el-select v-model="probeValueTwo" v-show="warpShowTwo" @change="probeChangeTwo" multiple placeholder="请选择探针"-->
<!--                   :popper-append-to-body="false">-->
<!--          <el-option-->
<!--            v-for="item in probeOptionsTwo"-->
<!--            :key="item.probeNum"-->
<!--            :label="item.probeName"-->
<!--            :value="item.probeNum"-->
<!--            class="provinces_select">-->
<!--          </el-option>-->
<!--        </el-select>-->
<!--      </div>-->

      <div class="leftContainer-box" @mouseover="warpShowTwo=true" @mouseleave="warpShowTwo=false">
        <div class="wrap " v-show="warpShowTwo">
          <a :class="'btn-'+item.name" @click="checkboxBtnThreaten(item.name,$event)" v-for="item in servers"
             :key="item.id">{{item.name}}</a>
        </div>
      </div>
      <div id="mapThreaten"></div>
    </div>
    <ul v-show="mapshow === true||threatenshow === true" class="mapBottomOne">
      <li class="mapBottom-box">
        <p class="mapBottom-title" style="color:#2b85e4;">ICMP</p>
      </li>
      <li class="mapBottom-box">
        <p class="mapBottom-title" style="color: #ff9900">FTP</p>
      </li>
      <li class="mapBottom-box">
        <p class="mapBottom-title" style="color: #FFD700">SMTP</p>
      </li>
      <li class="mapBottom-box">
        <p class="mapBottom-title" style="color: #5cadff">HTTP</p>
      </li>
      <li class="mapBottom-box">
        <p class="mapBottom-title" style="color: #19be6b">DNS</p>
      </li>
      <li class="mapBottom-box">
        <p class="mapBottom-title" style="color:#c23531;">威胁事件</p>
      </li>
    </ul>
    <div class="mapBottom" v-show="mapshow === true || threatenshow === true">
      <div class="page-example3">
<!--        <vue-seamless-scroll :data="listDataIcmp" :class-option="defaultOption">-->
          <div id="IcmpEcharts" v-show="mapshow" ></div>
          <div id="IcmpEchartsTwo" v-show="threatenshow" ></div>
<!--        </vue-seamless-scroll>-->
      </div>
      <div class="page-example3">
<!--        <vue-seamless-scroll :data="listDataFtp" :class-option="defaultOption">-->
          <div id="FtpEcharts" v-show="mapshow " ></div>
          <div id="FtpEchartsTwo" v-show="threatenshow" ></div>
<!--        </vue-seamless-scroll>-->

      </div>
      <div class="page-example3" >
<!--        <vue-seamless-scroll :data="listDataSmtp" :class-option="defaultOption">-->
          <div id="SmtpEcharts" v-show="mapshow " ></div>
          <div id="SmtpEchartsTwo" v-show="threatenshow" ></div>
<!--        </vue-seamless-scroll>-->

      </div>
      <div class="page-example3" >
<!--        <vue-seamless-scroll :data="listDataHttp" :class-option="defaultOption">-->
          <div id="HttpEcharts" v-show="mapshow" ></div>
          <div id="HttpEchartsTwo" v-show="threatenshow"></div>
<!--        </vue-seamless-scroll>-->
      </div>
      <div class="page-example3" >
<!--        <vue-seamless-scroll :data="listDataDns" :class-option="defaultOption">-->
          <div id="DnsEcharts" v-show="mapshow " ></div>
          <div id="DnsEchartsTwo" v-show="threatenshow" ></div>
<!--        </vue-seamless-scroll>-->
      </div>
      <div class="page-example3">
<!--        <vue-seamless-scroll :data="listDataWxsj" :class-option="defaultOption">-->
          <div id="WxsjEcharts" v-show="mapshow"></div>
          <div id="WxsjEchartsTwo" v-show="threatenshow"></div>
<!--        </vue-seamless-scroll>-->
      </div>
    </div>
    <div class="bottom-title" v-show="mapshow === true||threatenshow === true">
<!--      Copyright 中交信息工程(大连)有限公司-->
    </div>
    <chain v-if="chainShow"></chain>
    <police v-if="policeShow"></police>
    <system v-if="systemShow"></system>

    <el-dialog :modal-append-to-body="true" width="50%" v-if="moreDialog" append-to-body :visible.sync="moreDialog">
      <div class="scroll_big">
        <p class="scroll_big_title">国家</p>
        <p class="scroll_big_title">ICMP</p>
        <p class="scroll_big_title">FTP</p>
        <p class="scroll_big_title">SMTP</p>
        <p class="scroll_big_title">HTTP</p>
        <p class="scroll_big_title">DNS</p>
        <p class="scroll_big_title">威胁事件</p>
      </div>
      <div style="width: 100%;height:34rem;overflow: hidden">
        <vue-seamless-scroll style="height: 2rem" :data="moreData" :class-option="defaultOption">
          <div class="scoll-big" v-for="(item, index) in moreData" :key='index'>
            <p class="title-big">{{item.dstCountry}}</p>
            <p class="title-big">{{item.icmp}}</p>
            <p class="title-big">{{item.ftp}}</p>
            <p class="title-big">{{item.smtp}}</p>
            <p class="title-big">{{item.http}}</p>
            <p class="title-big">{{item.dns}}</p>
            <p class="title-big">{{item.threat}}</p>
          </div>
        </vue-seamless-scroll>
      </div>
    </el-dialog>
    <el-dialog :modal-append-to-body="true" width="50%" v-if="morewarpDialog" append-to-body
               :visible.sync="morewarpDialog">
      <div class="scroll_big-two">
        <p class="scroll_big_title-two">协议名</p>
        <p class="scroll_big_title-two">威胁事件</p>
        <p class="scroll_big_title-two">主动跨境</p>
        <p class="scroll_big_title-two">非标协议</p>
        <p class="scroll_big_title-two">境外内连</p>
        <p class="scroll_big_title-two">跨境泄露</p>
      </div>
      <div style="width: 100%;height:34rem;overflow: hidden">
        <vue-seamless-scroll style="height: 2rem" :data="moreDataTwo" :class-option="defaultOption">
          <div class="scoll-big-two" v-for="(item, index) in moreDataTwo" :key='index'>
            <p class="title-big-two">{{item.name}}</p>
            <p class="title-big-two">{{item.wxsj}}</p>
            <p class="title-big-two">{{item.zdkj}}</p>
            <p class="title-big-two">{{item.fbxy}}</p>
            <p class="title-big-two">{{item.jwnl}}</p>
            <p class="title-big-two">{{item.kjxl}}</p>
          </div>
        </vue-seamless-scroll>
      </div>
    </el-dialog>
  </div>
</template>
<script>
  import vueSeamlessScroll from 'vue-seamless-scroll'
  import chain from '../chain'
  import police from '../police'
  import system from '../system'
  import Treeselect from "@riophae/vue-treeselect";
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";
  // import bubblesCursor from '../demo/bubbleCursor'

  export default {
    name: 'demo',
    components: {
      chain,
      police,
      system,
      vueSeamlessScroll,
      Treeselect
    },
    data() {
      return {
        limitSize:5,
        eqId:null,
        eqIdTwo:null,
        orgOptions: [],
        roleId: this.$cookie.get('roleId'),
        probeValue: [],
        probeVal:'',
        probeOptions: [],
        probeValueTwo: [],
        probeValTwo:'',
        probeOptionsTwo: [],
        moreData: [],
        moreDataTwo: [],
        moreDialog: false,
        morewarpDialog: false,
        pickerTime: '',
        pickerTimeTwo: '',
        nowTime: '',
        isShow: true,
        initTop: 0,
        animateTarget: null,
        rafId: null,
        // 中美之间，同时显示中国与美国
        startPoint: [12.77862, 17.600615],
        // 地图皮肤样式
        mapStyleJson: [],
        checkedServerNames: [],
        servers: [],
        res: {},
        resThreaten: {},
        checkedThreatenNames: [],

        seen: false,
        warpShow: false,
        warpShowTwo: false,
        listDataChain: [],
        listDataIcmp: [],
        listDataFtp: [],
        listDataSmtp: [],
        listDataHttp: [],
        listDataDns: [],
        listDataWxsj: [],
        listDataIcmpTwo: [],
        listDataFtpTwo: [],
        listDataSmtpTwo: [],
        listDataHttpTwo: [],
        listDataDnsTwo: [],
        listDataWxsjTwo: [],
        insertHeight: '',
        mapshow: true,
        threatenshow: false,
        chainShow: false,
        policeShow: false,
        systemShow: false,
        wxsjCountry: [],
        wxsjQty: [],
        wxsjAccounted: [],
        dnsQty: [],
        dnsCountry: [],
        httpQty: [],
        httpCountry: [],
        smtpQty: [],
        smtpCountry: [],
        ftpQty: [],
        ftpCountry: [],
        icmpQty: [],
        icmpCountry: [],
        icmpQtyTwo: [],
        icmpCountryTwo: [],
        ftpQtyTwo: [],
        ftpCountryTwo: [],
        smtpQtyTwo: [],
        smtpCountryTwo: [],
        httpQtyTwo: [],
        httpCountryTwo: [],
        dnsQtyTwo: [],
        dnsCountryTwo: [],
        wxsjQtyTwo: [],
        wxsjCountryTwo: [],
        startTime: '',
        endTime: '',
        startTimeTwo: '',
        endTimeTwo: '',
      }
    },
    computed: {
      defaultOption() {
        return {
          // observer: true,
          // observeParents: true,
          // step: 0.5, // 数值越大速度滚动越快
          // limitMoveNum: 2, // 开始无缝滚动的数据量 this.dataList.length
          // hoverStop: true, // 是否开启鼠标悬停stop
          // direction: 1, // 0向下 1向上 2向左 3向右
          // openWatch: true, // 开启数据实时监控刷新dom
          // singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
          // singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
          // waitTime: 1000, // 单步运动停止的时间(默认值1000ms)
          // pagination: '.swiper-pagination',
          // paginationType: 'fraction',
        }
      }

    },
    watch: {
      threatenshow(val, newval) {
        if (val == true) {
          let demoMapthreaten = document.getElementById('mapThreaten')
          demoMapthreaten.style.width = window.innerWidth + 'px'
          demoMapthreaten.style.height = window.innerHeight + 'px'
          echarts.init(demoMapthreaten)
          let that = this
          async function initMapThreaten() {
            await that.prepareData()
            await that.initEchartsMapThreaten()
          }
          initMapThreaten()
        }
      },

    },
    mounted() {
      // this.$http({
      //   url: this.$http.adornUrl('/ztts/getProbe'),
      //   method: 'post',
      // }).then(({data}) => {
      //   this.probeOptions = data.probe
      //   this.probeOptionsTwo =  data.probe
      // })
      this.$http({
        url: this.$http.adornUrl('/readJson'),
        method: 'post',
      }).then(({data}) => {
        this.mapStyleJson = data
      })



      this.initTime()
      let that = this
      let demoMap = document.getElementById('map')
      demoMap.style.width = window.innerWidth + 'px'
      demoMap.style.height = window.innerHeight + 'px'
      echarts.init(demoMap)

      async function initMap() {
        await that.prepareData()
        await that.initEchartsMap()
      }

      initMap()

      //获取机构
      this.getOrgList()
      //第一页
      this.firstPageBar()
      //第二页
      this.secondPageBar()
    },
    methods: {
      firstPageBar(val){
        //第一页
        this.$http({
          url: this.$http.adornUrl('/zttsSummary/icmp'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
            'limitSize':this.limitSize
          })
        }).then(({data}) => {
          this.icmpCountry = []
          this.icmpQty = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.icmpCountry.push(data.data[i].dstCountry)
            this.icmpQty.push(data.data[i].qty)
          }
          this.listDataIcmp = data.data
          this.icmpEchart()
        })

        this.$http({
          url: this.$http.adornUrl('/zttsSummary/ftp'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
            'limitSize':this.limitSize
          })
        }).then(({data}) => {
          this.ftpCountry = []
          this.ftpQty = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.ftpCountry.push(data.data[i].dstCountry)
            this.ftpQty.push(data.data[i].qty)
          }
          this.listDataFtp = data.data
          this.ftpEchart()

        })
        this.$http({
          url: this.$http.adornUrl('/zttsSummary/smtp'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
            'limitSize':this.limitSize
          })
        }).then(({data}) => {
          this.smtpCountry = []
          this.smtpQty = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.smtpCountry.push(data.data[i].dstCountry)
            this.smtpQty.push(data.data[i].qty)
          }
          this.listDataSmtp = data.data
          this.smtpEchart()

        })

        this.$http({
          url: this.$http.adornUrl('/zttsSummary/http'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
            'limitSize':this.limitSize
          })
        }).then(({data}) => {
          this.httpCountry = []
          this.httpQty = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.httpCountry.push(data.data[i].dstCountry)
            this.httpQty.push(data.data[i].qty)
          }
          this.listDataHttp = data.data
          this.httpEchart()
        })
        this.$http({
          url: this.$http.adornUrl('/zttsSummary/dns'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
            'limitSize':this.limitSize
          })
        }).then(({data}) => {
          this.dnsCountry = []
          this.dnsQty = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.dnsCountry.push(data.data[i].dstCountry)
            this.dnsQty.push(data.data[i].qty)
          }
          this.listDataDns = data.data
          this.dnsEchart()

        })
        this.$http({
          url: this.$http.adornUrl('/zttsSummary/wxsj'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
            'limitSize':this.limitSize
          })
        }).then(({data}) => {
          this.wxsjCountry = []
          this.wxsjQty = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.wxsjCountry.push(data.data[i].dstCountry)
            this.wxsjQty.push(data.data[i].qty)
          }
          this.listDataWxsj = data.data
          this.wxsjEchart();
        })

        this.$http({
          url: this.$http.adornUrl('/zttsSummary/more'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.moreData = data.data
        })
      },
      secondPageBar(val){
        //第二页
        this.$http({
          url: this.$http.adornUrl('/wSummary/icmp'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.icmpCountryTwo = []
          this.icmpQtyTwo = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.icmpCountryTwo.push(data.data[i].name)
            this.icmpQtyTwo.push(data.data[i].value)
          }
          this.listDataIcmpTwo = data.data
          this.icmpEchartTwo()

        })

        this.$http({
          url: this.$http.adornUrl('/wSummary/ftp'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.ftpCountryTwo = []
          this.ftpQtyTwo = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.ftpCountryTwo.push(data.data[i].name)
            this.ftpQtyTwo.push(data.data[i].value)
          }
          this.listDataFtpTwo = data.data
          this.ftpEchartTwo()
        })
        this.$http({
          url: this.$http.adornUrl('/wSummary/smtp'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.smtpCountryTwo = []
          this.smtpQtyTwo = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.smtpCountryTwo.push(data.data[i].name)
            this.smtpQtyTwo.push(data.data[i].value)
          }
          this.listDataSmtpTwo = data.data
          this.smtpEchartTwo()
        })
        this.$http({
          url: this.$http.adornUrl('/wSummary/http'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.httpCountryTwo = []
          this.httpQtyTwo = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.httpCountryTwo.push(data.data[i].name)
            this.httpQtyTwo.push(data.data[i].value)
          }
          this.listDataHttpTwo = data.data
          this.httpEchartTwo()
        })
        this.$http({
          url: this.$http.adornUrl('/wSummary/dns'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.dnsCountryTwo = []
          this.dnsQtyTwo = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.dnsCountryTwo.push(data.data[i].name)
            this.dnsQtyTwo.push(data.data[i].value)
          }
          this.listDataDnsTwo = data.data
          this.dnsEchartTwo()
        })
        this.$http({
          url: this.$http.adornUrl('/wSummary/wxsj'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.wxsjCountryTwo = []
          this.wxsjQtyTwo = []
          for (var i = data.data.length - 1; i >= 0; i--) {
            this.wxsjCountryTwo.push(data.data[i].level)
            this.wxsjQtyTwo.push(data.data[i].sumSL)
          }
          this.listDataWxsjTwo = data.data
          this.wxsjEchartTwo()
        })
        this.$http({
          url: this.$http.adornUrl('/wSummary/more'),
          method: 'get',
          params: this.$http.adornParams({
            'eqId': val,
          })
        }).then(({data}) => {
          this.moreDataTwo = data.data
        })
      },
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
      orgChange(val) {
          //第一页柱状图
          this.firstPageBar(val)
          let that = this
          async function initMap() {
            await that.prepareData()
            await that.initEchartsMap()
          }
          initMap()
      },
      orgChangeTwo(val) {
          //第二页柱状图
          this.secondPageBar(val)
          let that = this
          async function initMapThreaten() {
            await that.prepareData()
            await that.initEchartsMapThreaten()
          }
          initMapThreaten()

      },
      probeChange(val) {
        if (val) {
          this.probeVal = val.join(',')
          let that = this
          async function initMap() {
            await that.prepareData()
            await that.initEchartsMap()
          }
          initMap()
        }
      },
      probeChangeTwo(val) {
        if (val) {
          this.probeValTwo = val.join(',')
          let that = this
          async function initMapThreaten() {
            await that.prepareData()
            await that.initEchartsMapThreaten()
          }
          initMapThreaten()
        }
      },
      pickerChange(val) {
        if (val) {
          this.startTime = val[0]
          this.endTime = val[1]
          let that = this

          async function initMap() {
            await that.prepareData()
            await that.initEchartsMap()
          }

          initMap()
        }

      },
      pickerChangeTwo(val) {
        if (val) {
          this.startTimeTwo = val[0]
          this.endTimeTwo = val[1]

          let that = this

          async function initMapThreaten() {
            await that.prepareData()
            await that.initEchartsMapThreaten()
          }

          initMapThreaten()
        }
      },
      initTime() {
        var digitSegments = [
          [1, 2, 3, 4, 5, 6],
          [2, 3],
          [1, 2, 7, 5, 4],
          [1, 2, 7, 3, 4],
          [6, 7, 2, 3],
          [1, 6, 7, 3, 4],
          [1, 6, 5, 4, 3, 7],
          [1, 2, 3],
          [1, 2, 3, 4, 5, 6, 7],
          [1, 2, 7, 3, 6]
        ]
        var _year = document.querySelectorAll('.year');
        var _years = document.querySelectorAll('.yearTwo');
        var _month = document.querySelectorAll('.month');
        var _data = document.querySelectorAll('.data');
        var _hours = document.querySelectorAll('.hours');
        var _minutes = document.querySelectorAll('.minutes');
        var _seconds = document.querySelectorAll('.seconds');

        setInterval(function () {
          var date = new Date();
          var yearOne = date.getFullYear();
          var yearOneStr = yearOne.toString().slice(0, 2)
          var yearTwo = date.getFullYear();
          var yearTwoStr = yearOne.toString().slice(2, 4)
          var year = yearOneStr, years = yearTwoStr, month = date.getMonth() + 1, data = date.getDate(),
            hours = date.getHours(), minutes = date.getMinutes(), seconds = date.getSeconds();


          setNumber(_year[0], Math.floor(year / 10), 1);
          setNumber(_year[1], year % 10, 1);

          setNumber(_years[0], Math.floor(years / 10), 1);
          setNumber(_years[1], years % 10, 1);

          setNumber(_month[0], Math.floor(month / 10), 1);
          setNumber(_month[1], month % 10, 1);

          setNumber(_data[0], Math.floor(data / 10), 1);
          setNumber(_data[1], data % 10, 1);

          setNumber(_hours[0], Math.floor(hours / 10), 1);
          setNumber(_hours[1], hours % 10, 1);

          setNumber(_minutes[0], Math.floor(minutes / 10), 1);
          setNumber(_minutes[1], minutes % 10, 1);

          setNumber(_seconds[0], Math.floor(seconds / 10), 1);
          setNumber(_seconds[1], seconds % 10, 1);
        }, 1000);

        var setNumber = function (digit, number, on) {
          var segments = digit.querySelectorAll('.segment');
          var current = parseInt(digit.getAttribute('data-value'));
          // only switch if number has changed or wasn't set
          if (!isNaN(current) && current != number) {
            // unset previous number
            digitSegments[current].forEach(function (digitSegment, index) {
              setTimeout(function () {
                segments[digitSegment - 1].classList.remove('on');
              }, index * 45)
            });
          }

          if (isNaN(current) || current != number) {
            // set new number after
            setTimeout(function () {
              digitSegments[number].forEach(function (digitSegment, index) {
                setTimeout(function () {
                  segments[digitSegment - 1].classList.add('on');
                }, index * 45)
              });
            }, 250);
            digit.setAttribute('data-value', number);
          }
        }

        var year = new Date().getFullYear()
        var month = new Date().getMonth() + 1
        var date = new Date().getDate()
        this.nowTime = year + '-' + month + '-' + date
      },
      checkboxBtn(item, event) {
        if (event.currentTarget.className.indexOf("active") != -1) {
          event.currentTarget.classList.remove('active')
        } else {
          event.currentTarget.classList.add('active')
        }
        if (this.checkedServerNames.includes(item)) {
          for (var i = 0; i < this.checkedServerNames.length; i++) {
            if (this.checkedServerNames[i] == item)
              this.checkedServerNames.splice(i, 1)
          }
        } else {
          this.checkedServerNames.push(item)
        }
        this.refreshMap()
      },
      getLineSeries(checkedServers) {
        let series = []
        for (let i = 0; i < checkedServers.length; i++) {
          if (!this.res.mapList[checkedServers[i].name + 'List']) {
            continue
          }
          series.push(
            //飞线
            {
              type: 'lines',
              coordinateSystem: 'bmap',
              zlevel: 2,
              effect: {
                show: true,
                period: 1,
                trailLength: 0,
                symbolSize: 5,
              },
              blendMode: 'lighter',//发光
              tooltip: {
                show: false,
              },
              lineStyle: {
                normal: {
                  color: checkedServers[i].lineColor,
                  width: 1,
                  opacity: 0.05,
                  curveness: 0.2,
                },
              },
              data: this.convertListToLines(this.res.mapList[checkedServers[i].name + 'List']),
            },
          )
        }
        return series


      },
      getPointSeries(checkedServers, series = []) {
        for (let i = 0; i < checkedServers.length; i++) {
          if (!this.res[checkedServers[i].name + 'LonLat']) {
            continue
          }
          series.push(
            {
              type: 'scatter',
              coordinateSystem: 'bmap',
              data: this.res[checkedServers[i].name + 'LonLat'],
              symbolSize: 10,
              // color: checkedServers[i].lineColor,
              encode: {
                value: 2,
              },
              label: {
                formatter: '{b}',
                position: 'right',
                show: false,
              },
              tooltip: {
                show: true,
                trigger: 'item',
                formatter: (param) => {
                  return param.name
                }
              },
              emphasis: {
                label: {
                  show: false,
                },
              },
            },
          )
        }
        return series
      },
      refreshMap() {
        let checkedServers = []
        for (let i = 0; i < this.checkedServerNames.length; i++) {
          for (let j = 0; j < this.servers.length; j++) {
            if (this.checkedServerNames[i] === this.servers[j].name) {
              checkedServers.push(this.servers[j])
            }
          }
        }
        let mapChart = this.prepareMapChart()
        let bmap = this.prepareBmap()

        let series = this.getLineSeries(checkedServers.length > 0 ? checkedServers : this.servers)
        series = this.getPointSeries(checkedServers.length > 0 ? checkedServers : this.servers, series)
        let option = this.prepareOption(bmap, series)


        mapChart.setOption(option, true)
      },
      prepareMapChart() {
        return echarts.init(document.getElementById('map'))
      },
      initEchartsMap() {
        return new Promise(resolve => {
          let mapChart = this.prepareMapChart()
          let bmap = this.prepareBmap()
          let series = this.getLineSeries(this.servers)
          series = this.getPointSeries(this.servers, series)
          let option = this.prepareOption(bmap, series)
          mapChart.setOption(option)
          resolve()
        })
      },

      checkboxBtnThreaten(item, event) {
        if (event.currentTarget.className.indexOf("active") != -1) {
          event.currentTarget.classList.remove('active')
        } else {
          event.currentTarget.classList.add('active')
        }
        if (this.checkedThreatenNames.includes(item)) {
          for (var i = 0; i < this.checkedThreatenNames.length; i++) {
            if (this.checkedThreatenNames[i] == item)
              this.checkedThreatenNames.splice(i, 1)
          }
        } else {
          this.checkedThreatenNames.push(item)
        }
        this.refreshMapThreaten()

      },
      getLineSeriesThreaten(checkedServers) {

        let series = []
        for (let i = 0; i < checkedServers.length; i++) {
          if (!this.resThreaten.mapList[checkedServers[i].name + 'List']) {
            continue
          }
          series.push(
            //飞线
            {
              type: 'lines',
              coordinateSystem: 'bmap',
              zlevel: 2,
              effect: {
                show: true,
                period: 1,
                trailLength: 0,
                symbolSize: 5,
              },
              blendMode: 'lighter',//发光
              tooltip: {
                show: false,
              },
              label: {
                show: false,
              },
              lineStyle: {
                normal: {
                  color: checkedServers[i].lineColor,
                  width: 1,
                  opacity: 0.05,
                  curveness: 0.2,
                },
              },
              data: this.convertListToLines(this.resThreaten.mapList[checkedServers[i].name + 'List']),
            },
          )
        }
        return series
      },
      getPointSeriesThreaten(checkedServers, series = []) {
        for (let i = 0; i < checkedServers.length; i++) {
          if (!this.resThreaten[checkedServers[i].name + 'LonLat']) {
            continue
          }
          series.push(
            {
              type: 'scatter',
              coordinateSystem: 'bmap',
              data: this.resThreaten[checkedServers[i].name + 'LonLat'],
              symbolSize: 10,
              // color: checkedServers[i].lineColor,
              encode: {
                value: 2,
              },
              label: {
                formatter: '{b}',
                position: 'right',
                show: false,
              },
              tooltip: {
                show: true,
                trigger: 'item',
                formatter: (param) => {
                  return param.name
                }
              },
              emphasis: {
                label: {
                  show: false,
                },
              },
            },
          )
        }
        return series
      },
      refreshMapThreaten() {
        let checkedServers = []
        for (let i = 0; i < this.checkedThreatenNames.length; i++) {
          for (let j = 0; j < this.servers.length; j++) {
            if (this.checkedThreatenNames[i] === this.servers[j].name) {
              checkedServers.push(this.servers[j])
            }
          }
        }
        let mapChart = this.prepareMapChartThreaten()
        let bmap = this.prepareBmap()
        let series = this.getLineSeriesThreaten(checkedServers.length > 0 ? checkedServers : this.servers)
        series = this.getPointSeriesThreaten(checkedServers.length > 0 ? checkedServers : this.servers, series)
        let option = this.prepareOption(bmap, series)
        mapChart.setOption(option, true)
      },
      prepareMapChartThreaten() {
        return echarts.init(document.getElementById('mapThreaten'))
      },
      initEchartsMapThreaten() {
        return new Promise(resolve => {

          let mapChart = this.prepareMapChartThreaten()
          let bmap = this.prepareBmap()
          let series = this.getLineSeriesThreaten(this.servers)
          series = this.getPointSeriesThreaten(this.servers, series)
          let option = this.prepareOption(bmap, series)
          mapChart.setOption(option)
          resolve()
        })
      },

      prepareData() {
        return new Promise(resolve => {
          this.$http({
            url: this.$http.adornUrl('/zttsSummary/getServer'),
            method: 'get',
          }).then(({data}) => {
            this.servers = data.data
            this.$http({
              url: this.$http.adornUrl('/wSummary/getAllFlyLatitudeLongitude'),
              method: 'get',
              params: this.$http.adornParams({
                'eqId': this.eqIdTwo,
              })
              // params: this.$http.adornParams({
              //   'startTime': this.startTimeTwo,
              //   'endTime': this.endTimeTwo,
              //   'TZ':this.probeValTwo
              // })
            }).then(({data}) => {
              this.resThreaten = data.data
              this.$http({
                url: this.$http.adornUrl('/zttsSummary/getAllFlyLatitudeLongitude'),
                method: 'get',
                params: this.$http.adornParams({
                  'eqId': this.eqId,
                })
                // params: this.$http.adornParams({
                //   'startTime': this.startTime,
                //   'endTime': this.endTime,
                //   'TZ':this.probeVal
                // })
              }).then(({data}) => {
                this.res = data.data
                console.log(this.res)
                resolve()
              })
            })

          })
        })
      },
      convertListToLines(list) {
        let res = [];
        for (let i = 0; i < list.length; i++) {
          res.push({
            coords: [[list[i].srcLongitude, list[i].srcLatitude], [list[i].dstLongitude, list[i].dstLatitude]],
          })
        }
        return res;
      },
      prepareBmap() {
        return {
          center: this.startPoint,
          zoom: 1,
          roam: true,
          mapStyle: {
            styleJson: this.mapStyleJson,
          },
        }
      },
      prepareOption(bmap, series) {
        return {
          bmap: bmap,
          tooltip: {
            trigger: 'item',
          },
          series: series,
        }
      },
      mapBtn() {
        this.mapshow = true;
        this.threatenshow = false;
        this.chainShow = false;
        this.policeShow = false;
        this.systemShow = false;

      },
      threatenBtn() {
        this.mapshow = false;
        this.threatenshow = true;
        this.chainShow = false;
        this.policeShow = false;
        this.systemShow = false;

      },
      chainBtn() {
        this.mapshow = false;
        this.threatenshow = false;
        this.chainShow = true;
        this.policeShow = false;
        this.systemShow = false;
      },
      policeBtn() {
        this.mapshow = false;
        this.threatenshow = false;
        this.chainShow = false;
        this.policeShow = true;
        this.systemShow = false;
      },
      systemBtn() {
        // this.mapshow = false;
        // this.threatenshow = false;
        // this.chainShow = false;
        // this.policeShow = false;
        // this.systemShow = true;
        this.$router.replace({name: 'sys-log'})
      },
      SystemManagement() {
        // this.$router.replace({name: 'alarm-assetManagement'})
        this.$router.replace({name: 'sys-mapSettings'})
      },
      wxsjEchart() {
        let  myCharts=document.getElementById('WxsjEcharts')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('WxsjEcharts'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          color: ['#c23531'],
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.wxsjCountry,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.wxsjQty,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#d48265',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        myChart.clear()
        if (this.wxsjCountry.length == 1) {
          myChart.resize({height:"70px"});
        } else if (this.wxsjCountry.length == 2) {
          myChart.resize({height:"95px"});
        } else if (this.wxsjCountry.length == 3) {
          myChart.resize({height:"120px"});
        } else if (this.wxsjCountry.length == 4) {
          myChart.resize({height:"145px"});
        } else if (this.wxsjCountry.length == 5) {
          myChart.resize({height:"170px"});
        }
        option && myChart.setOption(option);

      },
      dnsEchart() {
        let  myCharts=document.getElementById('DnsEcharts')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('DnsEcharts'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.dnsCountry,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.dnsQty,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#19be6b',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        myChart.clear()
        if (this.dnsCountry.length == 1) {
          myChart.resize({height:"70px"});
        } else if (this.dnsCountry.length == 2) {
          myChart.resize({height:"95px"});
        } else if (this.dnsCountry.length == 3) {
          myChart.resize({height:"120px"});
        } else if (this.dnsCountry.length == 4) {
          myChart.resize({height:"145px"});
        } else if (this.dnsCountry.length == 5) {
          myChart.resize({height:"170px"});
        }
        option && myChart.setOption(option);

      },
      httpEchart() {
        let  myCharts=document.getElementById('HttpEcharts')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('HttpEcharts'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.httpCountry,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.httpQty,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#5cadff',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        myChart.clear()
        if (this.httpCountry.length == 1) {
          myChart.resize({height:"70px"});
        } else if (this.httpCountry.length == 2) {
          myChart.resize({height:"95px"});
        } else if (this.httpCountry.length == 3) {
          myChart.resize({height:"120px"});
        } else if (this.httpCountry.length == 4) {
          myChart.resize({height:"145px"});
        } else if (this.httpCountry.length == 5) {
          myChart.resize({height:"170px"});
        }
        option && myChart.setOption(option);

      },
      smtpEchart() {
        let  myCharts=document.getElementById('SmtpEcharts')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('SmtpEcharts'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.smtpCountry,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.smtpQty,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#FFD700',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        myChart.clear();
        if (this.smtpCountry.length == 1) {
          myChart.resize({height:"70px"});
        } else if (this.smtpCountry.length == 2) {
          myChart.resize({height:"95px"});
        } else if (this.smtpCountry.length == 3) {
          myChart.resize({height:"120px"});
        } else if (this.smtpCountry.length == 4) {
          myChart.resize({height:"145px"});
        } else if (this.smtpCountry.length == 5) {
          myChart.resize({height:"170px"});
        }
        option && myChart.setOption(option);

      },
      ftpEchart() {
        let  myCharts=document.getElementById('FtpEcharts')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('FtpEcharts'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.ftpCountry,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.ftpQty,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#ff9900',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        myChart.clear();
        if (this.ftpCountry.length == 1) {
          myChart.resize({height:"70px"});
        } else if (this.ftpCountry.length == 2) {
          myChart.resize({height:"95px"});
        } else if (this.ftpCountry.length == 3) {
          myChart.resize({height:"120px"});
        } else if (this.ftpCountry.length == 4) {
          myChart.resize({height:"145px"});
        } else if (this.ftpCountry.length == 5) {
          myChart.resize({height:"170px"});
        }
        option && myChart.setOption(option);

      },
      icmpEchart() {
        let  myCharts=document.getElementById('IcmpEcharts')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('IcmpEcharts'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },

            type: 'value',
            boundaryGap: [0, 0.01],

          },
          yAxis: {
            type: 'category',
            data: this.icmpCountry,
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            },
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
          },
          series: [
            {
              type: 'bar',

              data: this.icmpQty,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#2b85e4',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        myChart.clear()
        if (this.icmpCountry.length == 1) {
          myChart.resize({height:"70px"});
        } else if (this.icmpCountry.length == 2) {
          myChart.resize({height:"95px"});
        } else if (this.icmpCountry.length == 3) {
          myChart.resize({height:"120px"});
        } else if (this.icmpCountry.length == 4) {
          myChart.resize({height:"145px"});
        } else if (this.icmpCountry.length == 5) {
          myChart.resize({height:"170px"});
        }
        option && myChart.setOption(option);

      },
      icmpEchartTwo() {
        let  myCharts=document.getElementById('IcmpEchartsTwo')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('IcmpEchartsTwo'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.icmpCountryTwo,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.icmpQtyTwo,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#2b85e4',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        option && myChart.setOption(option);


      },
      ftpEchartTwo() {
        let  myCharts=document.getElementById('FtpEchartsTwo')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('FtpEchartsTwo'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.ftpCountryTwo,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.ftpQtyTwo,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#ff9900',

                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        option && myChart.setOption(option);

      },
      smtpEchartTwo() {
        let  myCharts=document.getElementById('SmtpEchartsTwo')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('SmtpEchartsTwo'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.smtpCountryTwo,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.smtpQtyTwo,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {

                  color: '#FFD700',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        option && myChart.setOption(option);

      },
      httpEchartTwo() {
        let  myCharts=document.getElementById('HttpEchartsTwo')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('HttpEchartsTwo'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.httpCountryTwo,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.httpQtyTwo,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#5cadff',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        option && myChart.setOption(option);

      },
      dnsEchartTwo() {
        let  myCharts=document.getElementById('DnsEchartsTwo')
        myCharts.style.width=window.innerWidth/6 + 'px'
        var myChart = echarts.init(document.getElementById('DnsEchartsTwo'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.dnsCountryTwo,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.dnsQtyTwo,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#19be6b',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        option && myChart.setOption(option);

      },
      wxsjEchartTwo() {
        let  myCharts=document.getElementById('WxsjEchartsTwo')
        myCharts.style.width=window.innerWidth /6 + 'px'
        var myChart = echarts.init(document.getElementById('WxsjEchartsTwo'));
        var option;
        option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '12px',
            right: '12px',
            top: '12px',
            bottom: '12px',
            containLabel: true
          },
          color: ['#c23531'],
          xAxis: {
            "show": false, //x轴刻度线
            "splitLine": {
              "show": false
            },
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: this.wxsjCountryTwo,
            axisLabel: {
              show: true,
              textStyle: {
                color: '#dcdee2',  //更改坐标轴文字颜色
                fontSize: 14      //更改坐标轴文字大小
              }
            },
            "axisTick": {       //y轴刻度线
              "show": false
            },
            "splitLine": {     //网格线
              "show": false
            }
          },
          series: [
            {
              type: 'bar',
              data: this.wxsjQtyTwo,
              barWidth: 20,//柱图宽度
              itemStyle: {
                normal: {
                  color: '#d48265',
                  label: {
                    show: true,  //开启显示
                    position: [20, 2],  //在上方显示
                    textStyle: {  //数值样式
                      color: '#dcdee2',
                      fontSize: 12
                    },
                  },
                }
              }
            },
          ]
        };
        option && myChart.setOption(option);

      },
    },

  }
</script>

<style scoped lang="scss">
  @import "../../../assets/scss/lineAnimation";
  @import "../../../assets/scss/style";
  @import "../demo/css/style";
  /*页面css样式*/
  @import "../../../assets/scss/onlineStyle.scss";

</style>
