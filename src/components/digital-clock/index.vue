<template>
  <div class="digital-clock">
    <template v-for="(char, index) in formattedDatetime">
      <digit v-if="!isNaN(parseInt(char))" ref="digits" :key="index"/>
      <span v-else-if="char === '/'" class="digital-clock__date-separator">-</span>
      <template v-else-if="char === ':'">
        <div class="digital-clock__time-separator digital-clock__time-separator--upper"/>
        <div class="digital-clock__time-separator digital-clock__time-separator--lower"/>
      </template>
    </template>
  </div>
</template>

<script>
import Digit from "./digit.vue"

export default {
  name: "DigitalClock",

  components: { Digit },

  data() {
    return {
      formattedDatetime: "",
    }
  },

  mounted() {
    this.timer = setInterval(() => {
      const options = {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        // 使用 24 小时制
        hour12: false,
        // 设置时区（可选）
        timeZone: "Asia/Shanghai",
      }

      const formatter = new Intl.DateTimeFormat("zh-CN", options)
      this.formattedDatetime = formatter.format(new Date())
      this.renderDigits()
    }, 1000)

  },

  beforeDestroy() {
    clearInterval(this.timer)
  },

  methods: {
    renderDigits() {
      let digits = this.formattedDatetime.match(/\d/g).map(Number)

      digits.forEach((digit, index) => {
        if (!this.$refs.digits[index]) return
        this.$refs.digits[index].setNumber(digit)
      })
    },
  },

}

</script>

<style scoped lang="scss">
.digital-clock {
  text-align: center;

  &__date-separator {
    font-size: 2.5rem;
    color: #FFFFFF;
  }

  &__time-separator {
    width: 2.5px;
    height: 2.5px;
    background: #FFFFFF;
    border-radius: 12%;
    display: inline-block;
    position: relative;

    &--upper {
      top: -15px;
      left: 3px;
    }

    &--lower {
      top: -5px;
      left: -3px;
    }
  }
}
</style>
