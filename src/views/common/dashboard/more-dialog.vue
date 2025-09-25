<template>
  <el-dialog v-if="moreDialogType === 'general'"
             :visible="visible"
             append-to-body
             modal-append-to-body
             @close="$emit('update:visible', false)"
             width="50%">
    <div class="more-dialog__header">
      <p class="more-dialog__column">国家</p>
      <p class="more-dialog__column">ICMP</p>
      <p class="more-dialog__column">FTP</p>
      <p class="more-dialog__column">SMTP</p>
      <p class="more-dialog__column">HTTP</p>
      <p class="more-dialog__column">DNS</p>
      <p class="more-dialog__column">威胁事件</p>
    </div>
    <div style="width: 100%; height: 34rem; overflow: hidden;">
      <vue-seamless-scroll :data="moreData" style="height: 2rem">
        <div v-for="(item, index) in moreData" :key='index' class="more-dialog__body">
          <p class="more-dialog__cell">{{ item.dstCountry }}</p>
          <p class="more-dialog__cell">{{ item.icmp }}</p>
          <p class="more-dialog__cell">{{ item.ftp }}</p>
          <p class="more-dialog__cell">{{ item.smtp }}</p>
          <p class="more-dialog__cell">{{ item.http }}</p>
          <p class="more-dialog__cell">{{ item.dns }}</p>
          <p class="more-dialog__cell">{{ item.threat }}</p>
        </div>
      </vue-seamless-scroll>
    </div>

  </el-dialog>
  <el-dialog v-else-if="moreDialogType === 'threat'"
             :visible.sync="dialogVisible"
             append-to-body
             modal-append-to-body
             width="50%">
<!--todo: work in progress no requirement-->
  </el-dialog>

</template>

<script>

export default {
  name: "MoreDialog",

  props: {
    moreDialogType: {
      type: String,
      default: "general",
      validator: (value) => ["general", "threat"].includes(value),
    },
    visible: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      dialogVisible: false,
      moreData: [],
    }
  },

  mounted() {
    this.getMoreData()
  },

  methods: {
    getMoreData() {
      this.moreData = [
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "Russia", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },
        { dstCountry: "美国", icmp: "cc", ftp: "tt", smtp: "mm", http: "tt", dns: "nn", threat: "hh" },

      ]
    },
  },
}
</script>

<style lang="scss" scoped>
.more-dialog__header {
  overflow: hidden;
  font-size: 1rem;
  background-color: rgba(15, 19, 37, 1);
  z-index: 9999;
  display: flex;
  color: #dcdee2;

  .more-dialog__column {
    display: block;
    width: 8.2rem;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    float: left;
    padding-top: 0.1rem;
  }
}

.more-dialog__body {
  margin: 0.1rem;
  padding: 2px;
  display: flex;
  font-size: 1rem;
  color: #dcdee2;

  .more-dialog__cell {
    display: block;
    width: 8.2rem;
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    float: left;
    padding-top: 0.1rem;
  }

}
</style>