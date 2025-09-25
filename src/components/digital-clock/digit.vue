<template>
  <div class="digital-clock__digit">
    <div v-for="i in 7"
         :key="i"
         :class="[
           'digital-clock__segment',
          `digital-clock__segment--${i}`,
           {'digital-clock__segment--is_active': activeDigitSegments.includes(i)}
         ]"/>
  </div>
</template>

<script>
import { isNumber } from "@/utils/validate"

export default {
  name: "Digit",
  data() {
    return {
      digitNumber: undefined,
      digitSegments: [
        [1, 2, 3, 4, 5, 6],
        [2, 3],
        [1, 2, 7, 5, 4],
        [1, 2, 7, 3, 4],
        [6, 7, 2, 3],
        [1, 6, 7, 3, 4],
        [1, 6, 5, 4, 3, 7],
        [1, 2, 3],
        [1, 2, 3, 4, 5, 6, 7],
        [1, 2, 7, 3, 6],
      ],
      activeDigitSegments: [],
    }
  },
  methods: {
    async setNumber(number) {
      // only switch if number has changed or wasn't set
      if (isNumber(this.digitNumber) && this.digitNumber !== number) {
        await this.unsetPreviousNumber()
      }

      if (!isNumber(this.digitNumber) || this.digitNumber !== number) {
        await new Promise(resolve => setTimeout(resolve, 250))
        await this.setNewNumber(this.digitSegments[number])
        this.digitNumber = number
      }
    },

    async unsetPreviousNumber() {
      while (this.activeDigitSegments.length > 0) {
        this.activeDigitSegments.shift()
        await new Promise(resolve => setTimeout(resolve, 45))
      }

    },

    async setNewNumber(active) {
      for (const item of active) {
        this.activeDigitSegments.push(item)
        await new Promise(resolve => setTimeout(resolve, 45))
      }
    },
  },
}

</script>

<style scoped lang="scss">
.digital-clock__digit {
  width: 25px;
  height: 40px;
  margin: 0 1px;
  position: relative;
  display: inline-block;
}

.digital-clock__segment {
  background: #FFFFFF;
  border-radius: 1px;
  position: absolute;
  opacity: 0.15;
  transition: opacity 0.2s;
  -webkit-transition: opacity 0.2s;
  -ms-transition: opacity 0.2s;
  -moz-transition: opacity 0.2s;
  -o-transition: opacity 0.2s;

  &--1 {
    top: 1.2px;
    left: 2.5px;
    right: 2.5px;
    height: 1.2px;
  }

  &--2 {
    top: 2.5px;
    right: 1.2px;
    width: 1.2px;
    height: calc(50% - 3px);
  }

  &--3 {
    bottom: 2.5px;
    right: 1.2px;
    width: 1.2px;
    height: calc(50% - 3px);
  }

  &--4 {
    bottom: 1.2px;
    right: 2.5px;
    height: 1.2px;
    left: 2.5px;
  }

  &--5 {
    bottom: 2.5px;
    left: 1.2px;
    width: 1.2px;
    height: calc(50% - 3px);
  }

  &--6 {
    top: 2.5px;
    left: 1.2px;
    width: 1.2px;
    height: calc(50% - 3px);
  }

  &--7 {
    bottom: calc(50% - 1px);
    right: 2.5px;
    left: 2.5px;
    height: 1.2px;
  }

  &--is_active {
    opacity: 1;
    box-shadow: 0 0 6px rgba(255, 255, 255, 0.7);
    transition: opacity 0s;
    -webkit-transition: opacity 0s;
    -ms-transition: opacity 0s;
    -moz-transition: opacity 0s;
    -o-transition: opacity 0s;
  }
}

</style>
