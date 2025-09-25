<template>
  <div ref="protocolBar" class="protocol-bar-chart"/>
</template>

<script>
import * as echarts from "echarts"

export default {
  name: "ProtocolBar",

  props: {
    barData: Array,
  },

  data() {
    return {
      echartsInstance: undefined,
    }
  },

  watch: {
    barData: {
      immediate: true,
      deep: true,
      handler(newVal) {
        if (!this.echartsInstance) return

        if (newVal && newVal.length > 0) {
          this.renderBar(newVal)
        }
      },
    },
  },

  mounted() {
    this.initChart()
  },

  methods: {
    initChart() {
      this.echartsInstance = echarts.init(this.$refs.protocolBar)
      this.renderBar(this.barData)
    },

    renderBar(barData) {
      let { yDataList, seriesDataList } = barData.reduce((acc, item) => {
        acc.yDataList.push(item.name)
        acc.seriesDataList.push(item.value)
        return acc
      }, { yDataList: [], seriesDataList: [] })

      console.log(yDataList)
      console.log(seriesDataList)

      let option = {
        tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
        legend: {},
        grid: { left: "12px", right: "12px", top: "12px", bottom: "12px", containLabel: true },
        // x轴刻度线
        xAxis: { "show": false, "splitLine": { "show": false }, type: "value", boundaryGap: [0, 0.01] },
        yAxis: {
          type: "category",
          data: yDataList,
          // 反转Y轴，使大值排在上方
          inverse: true,
          // 更改坐标轴文字颜色、文字大小
          axisLabel: { show: true, textStyle: { color: "#dcdee2", fontSize: 14 } },
          // y轴刻度线
          "axisTick": { "show": false },
          // 网格线
          "splitLine": { "show": false },
        },
        series: [
          {
            type: "bar",
            data: seriesDataList,
            // 柱图宽度
            barWidth: 20,
            itemStyle: {
              normal: {
                color: "#2b85e4",
                // 在上方显示
                label: { show: true, position: [20, 2], textStyle: { color: "#dcdee2", fontSize: 12 } },
              },
            },
          },
        ],
      }

      this.echartsInstance.setOption(option)
    },


  },

}
</script>

<style lang="scss" scoped>

</style>