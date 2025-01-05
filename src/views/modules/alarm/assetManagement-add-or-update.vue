<template>
  <el-dialog
    :title="!dataForm.id ? '新增' : '修改'"
    :close-on-click-modal="false"
    :visible.sync="visible">
    <el-form :model="dataForm" ref="dataForm" @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-form-item label="主机" prop="hostName">
        <el-input v-model="dataForm.hostName" placeholder="主机名称"></el-input>
      </el-form-item>
      <el-form-item label="CPU" prop="cpuused" >
        <el-input v-model="dataForm.cpuused"  placeholder="CPU使用核数"></el-input>
      </el-form-item>
      <el-form-item label="内存" prop="memory" >
        <el-input v-model="dataForm.memory" placeholder="内存大小G"></el-input>
      </el-form-item>
      <el-form-item label="存储" prop="storage">
        <el-input v-model="dataForm.storage" placeholder="存储GB"></el-input>
      </el-form-item>
      <el-form-item label="系统" prop="operatingSystem">
        <el-input v-model="dataForm.operatingSystem" placeholder="操作系统"></el-input>
      </el-form-item>
      <el-form-item label="报警阈值" prop="alarmThreshold">
        <el-input v-model="dataForm.alarmThreshold" placeholder="报警阈值"></el-input>
      </el-form-item>
      <el-form-item label="机器类型" prop="hostType">
        <el-input v-model="dataForm.hostType" placeholder="机器类型"></el-input>
      </el-form-item>
      <el-form-item label="内网ip" prop="intranetIp">
        <el-input v-model="dataForm.intranetIp" placeholder="内网ip"></el-input>
      </el-form-item>
      <el-form-item label="公网ip" prop="networkIp">
        <el-input v-model="dataForm.networkIp" placeholder="公网ip"></el-input>
      </el-form-item>
      <el-form-item label="用途" prop="purpose">
        <el-input v-model="dataForm.purpose" placeholder="用途"></el-input>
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

      return {
        visible: false,
        roleList: [],
        dataForm: {
          id: 0,
          hostName: '',
          cpuused:'',
          memory: '',
          storage:'',
          alarmThreshold: '',
          hostType:'',
          operatingSystem: '',
          intranetIp:'',
          networkIp: '',
          purpose:'',
        },
      }
    },
    methods: {
      init (id) {
        this.dataForm.id = id || 0
        this.visible = true
        this.$nextTick(() => {
          this.$refs['dataForm'].resetFields()
          if (this.dataForm.id) {
            this.$http({
              url: this.$http.adornUrl(`/zcgl/zcupdate`),
              method: 'post',
              data: this.$http.adornData({
               'id':id,
              })
            }).then(({data}) => {
              if (data && data.code === 0) {
                this.dataForm.hostName = data.data.hostName
                this.dataForm.cpuused = data.data.cpuused
                this.dataForm.memory = data.data.memory
                this.dataForm.storage = data.data.storage
                this.dataForm.alarmThreshold = data.data.alarmThreshold
                this.dataForm.hostType = data.data.hostType
                this.dataForm.operatingSystem = data.data.operatingSystem
                this.dataForm.intranetIp = data.data.intranetIp
                this.dataForm.networkIp = data.data.networkIp
                this.dataForm.purpose = data.data.purpose
              }
            })
          }
        })
      },
      // 表单提交
      dataFormSubmit () {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            this.$http({
              url: this.$http.adornUrl(`/zcgl/${!this.dataForm.id ? 'zcadd' : 'zctijiao'}`),
              method: 'post',
              data: this.$http.adornData({
                'id':this.dataForm.id,
                'hostName': this.dataForm.hostName,
                'cpuused': this.dataForm.cpuused,
                'memory':  this.dataForm.memory,
                'storage': this.dataForm.storage,
                'alarmThreshold':  this.dataForm.alarmThreshold,
                'hostType': this.dataForm.hostType,
                'operatingSystem':  this.dataForm.operatingSystem,
                'intranetIp': this.dataForm.intranetIp,
                'networkIp': this.dataForm.networkIp,
                'purpose': this.dataForm.purpose,
              })
            }).then(({data}) => {
              if (data && data.code === 0) {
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
                this.$message.error(data.msg)
              }
            })
          }
        })
      }
    }
  }
</script>
