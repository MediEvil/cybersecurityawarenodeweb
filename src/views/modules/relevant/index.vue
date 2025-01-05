<template>
  <div>
    <p v-if="this.$route.query.target" class="domain-font"><b>{{this.$route.query.target}}</b>相关资产</p>
    <el-tabs type="card" v-model="activeName">
      <!--站点-->
      <el-tab-pane :label=site_cnt>
        <site/>
      </el-tab-pane>
      <!--子域名-->
      <el-tab-pane :label=domain_cnt name="domain">
        <domain/>
      </el-tab-pane>
      <!--IP-->
      <el-tab-pane :label=ip_cnt name="IP">
        <IP/>
      </el-tab-pane>
      <!--SSL证书-->
      <el-tab-pane :label=cert_cnt>
        <cert/>
      </el-tab-pane>
      <!--服务-->
      <el-tab-pane :label=service_cnt>
        <service/>
      </el-tab-pane>
      <!--文件泄露-->
      <el-tab-pane :label=fileleak_cnt>
        <fileleak/>
      </el-tab-pane>
      <!--URL信息-->
      <el-tab-pane :label=url_cnt>
        <url/>
      </el-tab-pane>
      <!--风险-->
      <el-tab-pane :label=vuln_cnt>
        <vuln/>
      </el-tab-pane>
      <!--服务(python)-->
      <el-tab-pane :label=npoc_service_cnt>
        <npocService/>
      </el-tab-pane>
      <!--C段-->
      <el-tab-pane :label=cip_cnt>
        <cip @changeActive="changeActive"/>
      </el-tab-pane>
      <!--nuclei-->
      <el-tab-pane :label=nuclei_result_cnt>
        <nucleiResult/>
      </el-tab-pane>
      <!--指纹统计-->
      <el-tab-pane :label=stat_finger_cnt>
        <statFinger/>
      </el-tab-pane>
    </el-tabs>

  </div>


</template>

<script>
  // import AddOrUpdate from './assetManagement-add-or-update'
  import site from './relevant-site'
  import domain from './relevant-domain'
  import IP from './relevant-ip'
  import cert from './relevant-cert'
  import service from  './relevant-service'
  import url from  './relevant-url'
  import vuln from './relevant-vuln'
  import statFinger from './relevant-stat_finger'
  import nucleiResult from './relevant-nuclei_result'
  import fileleak from './relevant-fileleak'
  import npocService from './relevant-npoc_service'
  import cip from './relevant-cip'
  export default {
    data() {
      return {
        activeName: '',
        site_cnt:'',
        domain_cnt:'',
        ip_cnt:'',
        cert_cnt:'',
        service_cnt:'',
        fileleak_cnt:'',
        url_cnt:'',
        vuln_cnt:'',
        npoc_service_cnt:'',
        cip_cnt:'',
        nuclei_result_cnt:'',
        stat_finger_cnt:'',
      }
    },
    components: {
      // AddOrUpdate
      site,
      domain,
      IP,
      cert,
      service,
      url,
      vuln,
      statFinger,
      nucleiResult,
      fileleak,
      npocService,
      cip
    },

    activated() {
        this.site_cnt = this.$route.query.site_cnt !== undefined ? "站点 - " + this.$route.query.site_cnt: "站点";
        this.domain_cnt = this.$route.query.domain_cnt !== undefined ? "子域名 - " + this.$route.query.domain_cnt: "子域名";
        this.ip_cnt = this.$route.query.ip_cnt !== undefined ? "IP - "+this.$route.query.ip_cnt:"IP";
        this.cert_cnt = this.$route.query.cert_cnt !== undefined ? "SSL证书 - "+this.$route.query.cert_cnt : "SSL证书";
        this.service_cnt = this.$route.query.service_cnt !== undefined ? "服务 - "+this.$route.query.service_cnt: "服务";
        this.fileleak_cnt = this.$route.query.fileleak_cnt !== undefined ? "文件泄露 - "+this.$route.query.fileleak_cnt: "文件泄露";
        this.url_cnt = this.$route.query.url_cnt !== undefined ? "URL信息 - "+this.$route.query.url_cnt : "URL信息";
        this.vuln_cnt = this.$route.query.vuln_cnt !== undefined ? "风险 - "+this.$route.query.vuln_cnt : "风险";
        this.npoc_service_cnt = this.$route.query.npoc_service_cnt !== undefined ? "服务(python) - "+this.$route.query.npoc_service_cnt: "服务(python)";
        this.cip_cnt = this.$route.query.cip_cnt !== undefined ? "C段 - "+this.$route.query.cip_cnt : "C段";
        this.nuclei_result_cnt = this.$route.query.nuclei_result_cnt !== undefined ? "nuclei - "+this.$route.query.nuclei_result_cnt : "nuclei";
        this.stat_finger_cnt = this.$route.query.stat_finger_cnt !== undefined ? "指纹统计 - "+this.$route.query.stat_finger_cnt : "指纹统计";

    },
    methods: {
      changeActive(activeName){
        this.activeName = activeName
      }
    }
  }
</script>
<style scoped>
  .domain-font{
    font-size: 18px;
    margin-bottom: 30px;
  }
</style>
