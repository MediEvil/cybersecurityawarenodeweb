<template>
  <el-dialog
    :title="!dataForm.id ? '新增' : '修改'"
    :close-on-click-modal="false"
    :visible.sync="visible">
    <el-form :model="dataForm" ref="dataForm" @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-form-item label="名称" prop="probeName">
        <el-input v-model="dataForm.probeName" placeholder="探针名称"></el-input>
      </el-form-item>
      <el-form-item label="编号" prop="probeNum" >
        <el-input   type="number"v-model="dataForm.probeNum"  placeholder="探针编号"></el-input>
      </el-form-item>
      <el-form-item label="内网IP" prop="intranetIp" >
        <el-input v-model="dataForm.intranetIp" placeholder="部署机器内网IP"></el-input>
      </el-form-item>
      <el-form-item label="公网IP" prop="networkIp">
        <el-input v-model="dataForm.networkIp" placeholder="部署机器公网IP"></el-input>
      </el-form-item>
      <el-form-item label="位置" prop="position">
        <el-input v-model="dataForm.position" placeholder="位置"></el-input>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="dataForm.remark" placeholder="备注"></el-input>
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
          probeNum:'',
          intranetIp:'',
          networkIp: '',
          probeName:'',
          position:'',
          remark:'',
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
              url: this.$http.adornUrl('/probe/getProbe'),
              method: 'post',
              data: this.$http.adornData({
                'id':id,
              })
            }).then(({data}) => {
              if (data && data.code === 0) {
                this.dataForm.probeNum = data.getProbe.probeNum
                this.dataForm.probeName = data.getProbe.probeName
                this.dataForm.intranetIp = data.getProbe.intranetIp
                this.dataForm.networkIp = data.getProbe.networkIp
                this.dataForm.position = data.getProbe.position
                this.dataForm.remark = data.getProbe.remark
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
              url: this.$http.adornUrl(`/probe/${!this.dataForm.id ? 'addProbe' : 'updateProbe'}`),
              method: 'post',
              data: this.$http.adornData({
                'id':this.dataForm.id,
                'probeNum': this.dataForm.probeNum,
                'probeName':  this.dataForm.probeName,
                'intranetIp': this.dataForm.intranetIp,
                'networkIp': this.dataForm.networkIp,
                'position': this.dataForm.position,
                'remark':  this.dataForm.remark,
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
