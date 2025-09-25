<template>
  <div class="map-view">
    <div class="map-view__protocol-sidebar"
         @mouseleave="protocolCheckboxGroupShow=false"
         @mouseover="protocolCheckboxGroupShow=true">
      <div v-show="protocolCheckboxGroupShow"
           class="map-view__protocol-checkbox-group">
        <label v-for="item in flowLineData"
               :key="item.name"
               :class="['map-view__protocol-checkbox', 'map-view__protocol-checkbox--' + item.name]"
               :style="{'--border-color': item.borderColor, '--button-color': item.buttonColor}"
               @click="handleProtocolCheckboxClick(item.name)">
          <span>{{ item.name }}</span>
        </label>
      </div>
    </div>
    <more-dialog :visible.sync="moreDialogVisible"/>
    <div class="map-view__more-btn" @click="moreDialogVisible = true">更多<i class="el-icon-more"/></div>
    <flow-line-map-chart :flow-line-data="flowLineData"
                         :protocol-checked-list="protocolCheckedList"
                         :world-geo-type="worldGeoType"
                         class="fullscreen"/>
    <div class="map-view__protocol-bar-chart-container">
      <div v-for="item in barData" class="map-view__protocol-bar-chart">
        <div :style="{ color: item.color}" class="map-view__protocol-title">
          {{ item.name }}
        </div>
        <protocol-bar-chart :bar-data="item.barData" class="full-cover"/>
      </div>
    </div>
  </div>
</template>

<script>
import FlowLineMapChart from "./flow-line-map-chart.vue"
import ProtocolBarChart from "./protocol-bar-chart.vue"
import MoreDialog from "./more-dialog.vue"

export default {
  name: "MapView",

  components: { FlowLineMapChart, ProtocolBarChart, MoreDialog },

  props: {
    worldGeoType: {
      type: String,
      default: "general",
      validator: (value) => ["general", "threat"].includes(value),
    },
  },

  data() {
    return {
      protocolCheckboxGroupShow: true,
      protocolCheckedList: [],
      flowLineData: [],
      barData: [],
      moreDialogVisible: false,
    }
  },

  watch: {
    worldGeoType: {
      handler() {
        this.getFlowLineData()
      },
    },
  },

  mounted() {
    this.getFlowLineData()
    this.getBarData()
  },

  methods: {
    getFlowLineData() {
      if (this.worldGeoType === "general") {
        this.flowLineData = [
          {
            name: "dns",
            lineColor: "#19be6b",
            borderColor: "",
            linesData: [
              { coords: [[120, 66], [162, 15]] },
              { coords: [[116.4074, 39.9042], [2.3522, 48.8566]] },
            ],
            scatterData: [
              { name: "cityA", value: [120, 66] },
              { name: "cityB", value: [162, 15] },
              { name: "cityC", value: [116.4074, 39.9042] },
              { name: "cityD", value: [2.3522, 48.8566] },
            ],
          },
          {
            name: "icmp",
            buttonColor: "#be876e",
            borderColor: "",
            lineColor: "#000",
            linesData: [
              { coords: [[22, 66], [33, 15]] },
              { coords: [[88, 11], [99, -66]] },
            ],
          },
        ]
      }
      else {
        this.flowLineData = []
      }
    },

    getBarData() {
      this.barData = [
        {
          name: "icmp",
          color: "#2b85e4",
          barData: [
            { name: "美国", value: 100 },
            { name: "俄罗斯", value: 10 },
          ],
        },
        {
          name: "ftp",
          color: "#ff9900",

          barData: [
            { name: "美国", value: 100 },
            { name: "俄罗斯", value: 10 },
          ],
        },
        {
          name: "SMTP",
          color: "#FFD700",
          barData: [
            { name: "美国", value: 100 },
            { name: "俄罗斯", value: 10 },
          ],
        },
        {
          name: "http",
          color: "#FFD700",
          barData: [
            { name: "美国", value: 100 },
            { name: "俄罗斯", value: 10 },
          ],
        },
        {
          name: "dns",
          color: "#FFD700",
          barData: [
            { name: "美国", value: 100 },
            { name: "俄罗斯", value: 10 },
          ],
        },
        {
          name: "weixie",
          color: "#FFD700",
          barData: [
            { name: "美国", value: 100 },
            { name: "俄罗斯", value: 10 },
          ],
        },
      ]
    },

    handleProtocolCheckboxClick(item) {
      if (this.protocolCheckedList.includes(item)) {
        for (let i = 0; i < this.protocolCheckedList.length; i++) {
          if (this.protocolCheckedList[i] === item)
            this.protocolCheckedList.splice(i, 1)
        }
      }
      else {
        this.protocolCheckedList.push(item)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.map-view__protocol-sidebar {
  width: 6%;
  height: 60vh;
  position: absolute;
  top: 10%;
  left: 2%;
  z-index: 1200;
  cursor: pointer;

  .map-view__protocol-checkbox {
    position: relative;
    display: block;
    text-align: center;
    text-decoration: none;
    color: aqua;
    transition: 0.5s;
    padding: 10px 20px;
    line-height: 80px;
    margin: 20px auto;
    height: 100px;
    width: 200px;
    text-transform: uppercase;
    overflow: hidden;
    border: 2px solid currentColor;
    font-size: 35px;
    -webkit-box-reflect: below 1px linear-gradient(transparent, #1113);

    &::before, &::after, span::before, span:after {
      content: '';
      z-index: -1;
      width: 0;
      height: 0;
      -webkit-transform: rotate(360deg);
      border-style: solid;
      border-width: 0 0 0 0;
      position: absolute;
      transition: 0.5s;
      transition-delay: 0.5s;
    }

    &::before {
      top: 0;
      left: 0;
    }

    &::after {
      top: 0;
      right: 0;
    }

    span::before {
      bottom: 0;
      left: 0;
    }

    span::after {
      bottom: 0;
      right: 0;
    }

    &:hover {
      outline: 0;
      text-decoration: none;
      background-color: aqua;
      color: #000;
      box-shadow: 0 0 50px #21ebff;
      transition-delay: 0.3s;

      &::before, &::after, span::before, span:after {
        width: 100%;
        height: 100%;
        transition-delay: 0s;
      }
    }
  }

  .map-view__protocol-checkbox--icmp {
    color: #be876e;
    filter: hue-rotate(150deg);

    &:active {
      background: #b27254;
    }

    &::before {
      border-color: #6b4432 transparent transparent transparent;
    }

    &:hover {
      color: #ecdcd4;
    }

    &:hover::before {
      border-width: 330px 330px 0 0;
    }
  }

  .map-view__protocol-checkbox--ftp {
    color: #bc4b41;

    &:active {
      background: #b02b20;
    }

    span::before {
      border-color: transparent transparent transparent #6a1a13;
    }

    span::after {
      border-color: transparent transparent #6a1a13 transparent;
    }

    &:hover {
      color: #ebcac7;
    }

    &:hover span::before {
      border-width: 206.25px 0 0 206.25px;
    }

    &:hover span::after {
      border-width: 0 0 206.25px 206.25px;
    }
  }

  .map-view__protocol-checkbox--smtp {
    color: #48a6b1;
    filter: hue-rotate(150deg);

    &:active {
      background: #2896a3;
    }

    span::before {
      border-color: transparent transparent transparent #185a62;
    }

    &::after {
      border-color: transparent #185a62 transparent transparent;
    }

    &:hover {
      color: #c9e5e8;
    }

    &:hover span::before {
      border-width: 165px 0 0 165px;
    }

    &:hover::after {
      border-width: 0 165px 165px 0;
    }
  }

  .map-view__protocol-checkbox--http {
    color: #ad96a0;
    filter: hue-rotate(400deg);

    &:active {
      background: #9e838f;
    }

    &::before {
      border-color: #5f4f56 transparent transparent transparent;
    }

    &::after {
      border-color: transparent #5f4f56 transparent transparent;
    }

    span::before {
      border-color: transparent transparent transparent #5f4f56;
    }

    span::after {
      border-color: transparent transparent #5f4f56 transparent;
    }

    &:hover {
      color: #e7e0e3;
    }

    &:hover::before {
      border-width: 165px 165px 0 0;
    }

    &:hover::after {
      border-width: 0 165px 165px 0;
    }

    &:hover span::before {
      border-width: 165px 0 0 165px;
    }

    &:hover span::after {
      border-width: 0 0 165px 165px;
    }
  }

  .map-view__protocol-checkbox--dns {
    color: #8d53b3;
    filter: hue-rotate(70deg);

    &:active {
      background: #7935a6;
    }

    &::before {
      border-color: #492064 transparent transparent transparent;
    }

    &::after {
      border-color: transparent #492064 transparent transparent;
    }

    span::before {
      border-color: transparent transparent transparent #492064;
    }

    span::after {
      border-color: transparent transparent #492064 transparent;
    }

    &:hover {
      color: #decde9;
    }

    &:hover::before,
    &:hover::after,
    &:hover span::before,
    &:hover span::after {
      border-width: 20px 62.5px;
    }
  }

  .map-view__protocol-checkbox--威胁事件 {
    color: #808695;

    &:active {
      background: #697182;
    }

    &::after {
      border-color: transparent #3f444e transparent transparent;
    }

    span::before {
      border-color: transparent transparent transparent #3f444e;
    }

    &:hover {
      color: #dadce0;
    }

    &:hover::after,
    &:hover span::before {
      border-width: 80px 262.5px;
    }
  }

}

.fullscreen {
  position: fixed;
  width: 100%;
  height: 100%;
}

.full-cover {
  width: 100%;
  height: 100%;
}

.map-view__more-btn {
  position: absolute;
  bottom: 17%;
  right: 2%;
  z-index: 1300;
  font-size: 1rem;
  color: #dcdee2;
}

.map-view__protocol-bar-chart-container {
  position: absolute;
  bottom: 2%;
  width: 100%;
  height: 15%;
  background-color: rgba(255, 255, 255, 0.1);
  z-index: 1200;

  .map-view__protocol-bar-chart {
    height: 100%;
    width: 15.6%;
    float: left;
    list-style-type: none;

    .map-view__protocol-title {
      margin-top: -8%;
      font-size: 1rem;
      font-weight: 600;
      text-align: center;
      text-shadow: 0 1px 1px #fff;
    }
  }
}
</style>
