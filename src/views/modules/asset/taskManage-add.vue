<template>
  <el-dialog
    title="添加任务"
    :close-on-click-modal="false"
    width="550px"
    :visible.sync="visible">
    <el-form :model="dataForm" ref="dataForm" :rules="dataRule" @keyup.enter.native="dataFormSubmit()" label-width="110px">
      <el-form-item label="任务名称" prop="name">
        <el-input v-model="dataForm.name" placeholder="任务名称"></el-input>
      </el-form-item>
      <el-form-item label="目标 " prop="target" >
        <el-input v-model="dataForm.target" type="textarea"  placeholder="目标"></el-input>
      </el-form-item>
      <el-form-item label="域名爆破类型" prop="domain_brute_type" >
        <el-select v-model="dataForm.domain_brute_type" placeholder="请选择域名爆破类型" class="input-width">
          <el-option
            v-for="item in domainOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="端口扫描类型" prop="port_scan_type" >
        <el-select v-model="dataForm.port_scan_type" placeholder="请选择端口扫描类型" class="input-width">
          <el-option
            v-for="item in portOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="checkCount">
        <el-row class="row-margin">
          <div>
            <el-checkbox v-model="dataForm.domain_brute" class="checkbox-padding">域名爆破</el-checkbox>
            <el-checkbox v-model="dataForm.alt_dns" class="checkbox-padding">DNS字典智能生成</el-checkbox>
          </div>
          <div>
            <el-checkbox v-model="dataForm.dns_query_plugin" class="checkbox-padding">域名查询插件</el-checkbox>
            <el-checkbox v-model="dataForm.arl_search" class="checkbox-padding">ARL 历史查询</el-checkbox>
          </div>
        </el-row>
        <el-row class="row-margin">
          <div>
            <el-checkbox v-model="dataForm.port_scan" class="checkbox-padding">端口扫描</el-checkbox>
            <el-checkbox v-model="dataForm.service_detection" class="checkbox-padding">服务识别</el-checkbox>
          </div>
          <div>
            <el-checkbox v-model="dataForm.os_detection" class="checkbox-padding">操作系统识别</el-checkbox>
            <el-checkbox v-model="dataForm.ssl_cert" class="checkbox-padding">SSL 证书获取</el-checkbox>
          </div>
          <div>
            <el-checkbox v-model="dataForm.skip_scan_cdn_ip" class="checkbox-padding">跳过CDN</el-checkbox>
          </div>
        </el-row>
        <el-row class="row-margin">
          <div>
            <el-checkbox v-model="dataForm.site_identify" class="checkbox-padding">站点识别</el-checkbox>
            <el-checkbox v-model="dataForm.search_engines" class="checkbox-padding">搜索引擎调用</el-checkbox>
          </div>
          <div>
            <el-checkbox v-model="dataForm.site_spider" class="checkbox-padding">站点爬虫</el-checkbox>
            <el-checkbox v-model="dataForm.site_capture" class="checkbox-padding">站点截图</el-checkbox>
          </div>
          <div>
            <el-checkbox v-model="dataForm.file_leak" class="checkbox-padding">文件泄露</el-checkbox>
            <el-checkbox v-model="dataForm.findvhost" class="checkbox-padding">Host 碰撞</el-checkbox>
          </div>
          <div>
            <el-checkbox v-model="dataForm.nuclei_scan" class="checkbox-padding">nuclei 调用</el-checkbox>
          </div>
        </el-row>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="dataFormSubmit()">确定</el-button>
    </span>
  </el-dialog>
</template>

<script>

  export default {
    data () {
      var validateChecked = (rule, value, callback) => {
        let count= 0
        this.dataForm.domain_brute ? count++ :'';
        this.dataForm.alt_dns ? count++ :'';
        this.dataForm.dns_query_plugin ? count++ :'';
        this.dataForm.arl_search ? count++ :'';
        this.dataForm.port_scan ? count++ :'';
        this.dataForm.service_detection ? count++ :'';
        this.dataForm.os_detection ? count++ :'';
        this.dataForm.ssl_cert ? count++ :'';
        this.dataForm.skip_scan_cdn_ip ? count++ :'';
        this.dataForm.site_identify ? count++ :'';
        this.dataForm.search_engines ? count++ :'';
        this.dataForm.site_spider ? count++ :'';
        this.dataForm.site_capture ? count++ :'';
        this.dataForm.file_leak ? count++ :'';
        this.dataForm.findvhost ? count++ :'';
        this.dataForm.nuclei_scan ? count++ :'';
        if (count === 0) {
          callback(new Error('请至少勾选一个参数项!'))
        } else {
          callback()
        }
      }
      return {
        visible: false,
        dataForm: {
          name:'',
          target:'',
          domain_brute_type:'big',
          port_scan_type:'top100',
          domain_brute:false,
          alt_dns:false,
          dns_query_plugin:false,
          arl_search:false,
          port_scan:false,
          service_detection:false,
          os_detection:false,
          ssl_cert:false,
          skip_scan_cdn_ip:false,
          site_identify:false,
          search_engines:false,
          site_spider:false,
          site_capture:false,
          file_leak:false,
          findvhost:false,
          nuclei_scan:false,
        },
        domainOptions:[{
          value: 'big',
          label: '大字典'
        }],
        portOptions:[{
          value: 'top100',
          label: 'TOP100'
        }, {
          value: 'top1000',
          label: 'TOP1000'
        },{
          value: 'all',
          label: '全端口'
        }],
        dataRule: {
          name: [
            { required: true, message: '任务名称不能为空', trigger: 'blur' }
          ],
          target: [
            { required: true, message: '目标不能为空', trigger: 'blur' }
          ],
          domain_brute_type: [
            { required: true, message: '请选择域名爆破类型', trigger: 'change' }
          ],
          port_scan_type: [
            { required: true, message: '请选择端口扫描类型', trigger: 'change' }
          ],
          checkCount: [
            { validator: validateChecked, trigger: 'change' }
          ],

        }
      }
    },
    methods: {
      reset(){
        this.dataForm ={
            name:'',
            target:'',
            domain_brute_type:'big',
            port_scan_type:'top100',
            domain_brute:true,
            alt_dns:true,
            dns_query_plugin:true,
            arl_search:true,
            port_scan:true,
            service_detection:false,
            os_detection:false,
            ssl_cert:false,
            skip_scan_cdn_ip:true,
            site_identify:false,
            search_engines:false,
            site_spider:false,
            site_capture:false,
            file_leak:false,
            findvhost:false,
            nuclei_scan:false,
        }
      },
      init () {
        this.visible = true
        this.$nextTick(() => {
          this.$refs['dataForm'].resetFields()
        })
        this.reset()
      },
      // 表单提交
      dataFormSubmit () {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            this.$assetHttp({
              headers: {
                'token': window.SITE_CONFIG.assetToken,
              },
              url: this.$assetHttp.adornUrlTwo(`/task/`),
              method: 'post',
              data: this.$assetHttp.adornData(this.dataForm)
            }).then(({data}) => {
              if (data && data.code === 200) {
                this.$message({
                  message: '操作成功',
                  type: 'success',
                  duration: 1500,
                  onClose: () => {
                    this.visible = false
                    this.$emit('refreshDataList')
                  }
                })
              } else {
                this.$message.error(data.message)
              }
            })
          }
        })
      }
    }
  }
</script>
<style scoped>
  .row-margin{
    margin-top: 20px;
  }
  .checkbox-padding{
    width: 150px;
    padding-right:20px;
  }
  .input-width{
    width: 100%;
  }
</style>
