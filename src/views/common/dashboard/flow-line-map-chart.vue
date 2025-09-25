<template>
  <div ref="worldMap" class="flow-line-map-chart"/>
</template>

<script>
import * as echarts from "echarts"
import world from "@static/plugins/echarts-5.2.2/countries.geo.json"
// +225  -185

const emphasisRegions = [
  { name: "China", itemStyle: { normal: { areaColor: "#4169e1" } } },
  { name: "United States of America", itemStyle: { normal: { areaColor: "#d51700" } } },
  { name: "Canada", itemStyle: { normal: { areaColor: "#d51700" } } },
  { name: "Australia", itemStyle: { normal: { areaColor: "#d51700" } } },
  { name: "New Zealand", itemStyle: { normal: { areaColor: "#d51700" } } },
  { name: "United Kingdom", itemStyle: { normal: { areaColor: "#d51700" } } },
]

// todo: need fix russia and usa label position
const baseGeo = {
  map: "world",
  label: { emphasis: { show: true } },
  zoom: 1.3,
  // 缩放大小比例
  scaleLimit: { min: 1, max: 2 },
  roam: true,
  itemStyle: {
    normal: { areaColor: "#37376e", borderColor: "#000" },
    emphasis: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: "#1E90FF80" },
  },
}


export default {
  name: "FlowLineMapChart",

  props: {
    worldGeoType: {
      type: String,
      default: "general",
      validator: (value) => ["general", "threat"].includes(value),
    },
    flowLineData: Array,
    protocolCheckedList: Array,
  },

  data() {
    return {
      echartsInstance: undefined,
    }
  },

  watch: {
    flowLineData: {
      immediate: true,
      deep: true,
      handler(newVal) {
        if (!this.echartsInstance) return

        if (newVal) {
          this.renderFlowLines(newVal)
        }
      },
    },

    protocolCheckedList: {
      handler(newVal) {
        if (!this.echartsInstance) return

        if (!newVal) return

        this.filterFlowLines(newVal)
      },
    },

    worldGeoType: {
      handler(newVal) {
        this.renderGeo(newVal)
      },
    },
  },

  beforeMount() {
    this.rotateWorld()
  },

  mounted() {
    this.initChart()
  },

  methods: {
    rotateWorld() {
      world.features.map((district) => {
        if (district.properties.name === "Greenland") {
          this.processCoordinatesOffset(district.geometry, this.processLngGe)
        }
        else {
          this.processCoordinatesOffset(district.geometry, this.processLng)
        }
      })

      echarts.registerMap("world", world)
    },

    initChart() {
      this.echartsInstance = echarts.init(this.$refs.worldMap)
      this.renderGeo(this.worldGeoType)
    },

    renderGeo(worldGeoType) {
      // 对不同的区块进行着色
      this.echartsInstance.setOption({
        geo: {
          ...baseGeo,
          regions: worldGeoType === "general" ? emphasisRegions.slice(0, 1) :
              worldGeoType === "threat" ? emphasisRegions : [],
        },
        tooltip: { trigger: "item" },
      })
    },

    processCoordinatesOffset(geometry, processLngOffset) {
      if (geometry.type === "Polygon") {
        geometry.coordinates.map(linearRing => {
              linearRing.map(coordinate => coordinate[0] = processLngOffset(coordinate[0]))
            },
        )
      }
      else if (geometry.type === "MultiPolygon") {
        geometry.coordinates.map(polygon => {
          polygon.map(linearRing => {
            linearRing.map(coordinate => coordinate[0] = processLngOffset(coordinate[0]))
          })
        })
      }
    },

    processLng(lng) {
      return lng > -30 ? lng - 180 : lng + 180
    },

    processLngGe(lng) {
      return lng + 180
    },

    renderFlowLines(flowLineData) {
      let legend = {
        show: false,
        selected: flowLineData.reduce((obj, item) => {
          obj[item.name] = true
          return obj
        }, {}),
      }

      let series = flowLineData.flatMap(protocol => [
        {
          // 飞线
          type: "lines",
          name: protocol.name,
          coordinateSystem: "geo",
          zlevel: 2,
          effect: {
            show: true,
            period: 1,
            trailLength: 0,
            symbolSize: 5,
          },
          // 发光
          blendMode: "lighter",
          tooltip: { show: false },
          lineStyle: {
            normal: {
              width: 1,
              opacity: 0.05,
              curveness: 0.2,
              color: protocol.lineColor,
            },
          },
          data: protocol.linesData,
        },
        {
          // 城市散点
          type: "scatter",
          name: protocol.name,
          coordinateSystem: "geo",
          data: protocol.scatterData,
          symbolSize: 10,
          encode: { value: 2 },
          label: { formatter: "{b}", position: "right", show: false },
          tooltip: { show: true, trigger: "item", formatter: (param) => param.name },
          emphasis: { label: { show: false } },
          dataRange: {
            // 调色板显示与否
            show: false,
            min: 0,
            max: 1000000,
            text: ["High", "Low"],
            realtime: true,
            calculable: true,
          },
          geo: {
            map: "world",
            label: { emphasis: { show: false } },
            roam: false,
            silent: true,
          },
        },
      ])

      this.echartsInstance.setOption(
          { legend: legend, series: series },
          { replaceMerge: ["legend", "series"] },
      )
    },

    filterFlowLines(checkedList) {
      let legend = this.echartsInstance.getOption().legend[0]

      Object.keys(legend.selected).forEach(key => {
        legend.selected[key] = checkedList.length > 0 ? checkedList.includes(key) : true
      })

      this.echartsInstance.setOption({ legend: legend })
    },
  }
  ,
}

</script>

<style lang="scss" scoped>
</style>
