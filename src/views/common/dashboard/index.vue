<template>
  <div class="dashboard">
    <div class="dashboard__header">
      <div class="dashboard__header--left"/>
      <div class="dashboard__header--middle dashboard__title">智能网络安全矢量监测平台</div>
      <div class="dashboard__header--right">
        <digital-clock class="dashboard__digital-clock"/>
        <img alt="返回"
             class="el-icon-d-arrow-right dashboard__back-icon"
             src="~@/assets/img/double-arrow-right.png"
             @click="handleBackClick">
      </div>
    </div>

    <div class="dashboard__control-panel">
      <label v-for="item in panelButtons"
             :style="{filter: item.filter}"
             class="dashboard__control-panel-button"
             @click="item.clickMethod">{{ item.name }}</label>
    </div>

    <map-view v-show="current === 'mapView'" :world-geo-type="situationType"/>
    <!--    <threat-chain v-show="current === 'threatChain1'"/>-->

    <!--    <protocol-bar-container class="dashboard__protocol-bar-container"/>-->
    <div class="dashboard__copyright">Copyright 中交信息工程(大连)有限公司</div>
  </div>
</template>


<script>
import DigitalClock from "@/components/digital-clock"
import MapView from "./map-view.vue"
// import mapViewContainer from "./flow-line-dashboard-container.vue"
// import ProtocolBarContainer from "./protocol-bar-container.vue"
import ThreatChain from "./threat-chain.vue"

export default {
  components: {
    DigitalClock,
    MapView,
    // ProtocolBarContainer,
    ThreatChain,
  },

  data() {
    return {
      situationType: "general",
      panelButtons: [
        { name: "总体态势", clickMethod: this.handleGeneralClick, filter: "hue-rotate(150deg)" },
        { name: "威胁态势", clickMethod: this.handleThreatClick, filter: "" },
        { name: "威胁链条", clickMethod: this.handleChainClick, filter: "hue-rotate(270deg)" },
        { name: "报警报告", clickMethod: "", filter: "hue-rotate(400deg)" },
        { name: "系统管理", clickMethod: "", filter: "hue-rotate(70deg)" },
      ],
      current: "mapView",
    }
  },

  methods: {
    handleBackClick() {
      this.$router.replace({ name: "sys-dashboardSettings" })
    },

    handleGeneralClick() {
      this.situationType = "general"
      this.current = "mapView"
    },

    handleThreatClick() {
      this.situationType = "threat"
      this.current = "mapView"
    },

    handleChainClick() {
      this.current = "threatChain"
    },

  },
}
</script>


<style lang="scss" scoped>
.dashboard {
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: -1;
  background: url('~@/assets/img/dashboard-background.gif') no-repeat;
  background-size: 100% 100%;
}

.dashboard__header {
  width: 100%;
  height: 10%;
  position: absolute;
  z-index: 1200;
  background: url('~@/assets/img/dashboard-header-background.png') center/cover no-repeat;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;

  &--left {
    grid-column: 1 / 2;
  }

  &--middle {
    grid-column: 2 / 3;
  }

  &--right {
    margin-bottom: -4rem;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    grid-column: 3 / 4;
  }


  .dashboard__title {
    text-align: center;
    font-size: 2vw;
    color: #fafafa;
    letter-spacing: 0;
    text-shadow: 0 1px 0 #999, 0 2px 0 #888, 0 3px 0 #777, 0 4px 0 #666, 0 5px 0 #555, 0 6px 0 #444, 0 7px 0 #333, 0 8px 7px #001135;
  }

  .dashboard__digital-clock {
    margin-right: 1rem;
    font-size: 6vh;
  }

  .dashboard__back-icon {
  }
}

.dashboard__control-panel {
  width: 10%;
  height: 50%;
  position: absolute;
  top: 10%;
  right: 2%;
  z-index: 1200;
  padding-top: 1%;
  cursor: pointer;

  label {
    width: 200px;
    height: 80px;
    line-height: 80px;
    font-size: 30px;
    padding-top: 0;
    display: block;
  }

  .dashboard__control-panel-button {
    position: relative;
    width: 200px;
    text-align: center;
    margin: 10px;
    text-decoration: none;
    color: aqua;
    font-size: 20px;
    padding: 10px 20px;
    text-transform: uppercase;
    transition: 0.5s;
    overflow: hidden;
    -webkit-box-reflect: below 1px linear-gradient(transparent, #1113);

    &::before, &::after {
      content: '';
      position: absolute;
      width: 20px;
      height: 20px;
      transition: 0.5s;
      transition-delay: 0.5s;
    }

    &::before {
      top: 0;
      left: 0;
      border-top: 2px solid aqua;
      border-left: 2px solid aqua;
    }

    &::after {
      bottom: 0;
      right: 0;
      border-bottom: 2px solid aqua;
      border-right: 2px solid aqua;
    }

    &:hover {
      background-color: aqua;
      color: #000;
      box-shadow: 0 0 50px #21ebff;
      transition-delay: 0.3s;
    }

    &:hover::before, &:hover::after {
      width: 100%;
      height: 100%;
      transition-delay: 0s;
    }
  }
}

.dashboard__protocol-bar-container {
  position: absolute;
  bottom: 2%;
  width: 100%;
  height: 15%;
  background-color: rgba(255, 255, 255, 0.1);
  z-index: 1200;
}

.dashboard__copyright {
  width: 100%;
  height: 2%;
  position: absolute;
  bottom: 0;
  text-align: center;
  color: #dcdee2;
  background-color: rgba(211, 211, 211, 0.1);
  z-index: 1200;
}
</style>
