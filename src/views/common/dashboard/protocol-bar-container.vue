<template>
  <div class="protocol-bar-container">
    <ul class="protocol-bar-container__title-group">
      <li v-for="item in barData" class="protocol-bar-container__title-item">
        <p :style="{ color: item.color}" class="protocol-bar-container__title-text">
          {{ item.name }}
        </p>
      </li>
    </ul>
    <protocol-bar-chart v-for="item in barData" :bar-data="item.barData" class="map__protocol-bar"/>
  </div>
</template>

<script>
import ProtocolBarChart from "./protocol-bar-chart.vue"

export default {
  name: "ProtocolBarContainer",

  components: { ProtocolBarChart },

  data() {
    return {
      barData: [],
    }
  },

  mounted() {
    this.getBarData()
  },

  methods: {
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
      ]
    },
  },
}
</script>

<style lang="scss" scoped>
.protocol-bar-container__title-group {
  position: absolute;
  bottom: 5%;
  width: 100%;
  height: 15%;
  z-index: 1200;

  .protocol-bar-container__title-item {
    width: 15.6%;
    float: left;
    list-style-type: none;

    .protocol-bar-container__title-text {
      font-size: 1rem;
      font-weight: 600;
      text-align: center;
      text-shadow: 0 1px 1px #fff;
    }
  }
}


.map__protocol-bar {
  width: 16.55%;
  height: 100%;
  //margin-top: 1.5%;
  float: left;
  overflow: hidden;
  color: white;
}
</style>