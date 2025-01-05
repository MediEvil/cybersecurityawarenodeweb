<template>
  <div class="mod-log">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item>
        <el-input v-model="dataForm.hostName" placeholder="主机名称" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.intranetIp" placeholder="内网ip" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model="dataForm.networkIp" placeholder="公网ip" clearable></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="getDataList()">查询</el-button>
      </el-form-item>
    </el-form>
    <el-table
      :data="dataList"
      border
      v-loading="dataListLoading"
      style="width: 100%">
      <el-table-column
        prop="hostName"
        header-align="center"
        align="center"
        label="主机名称">
      </el-table-column>
      <el-table-column
        prop="alarmThreshold"
        header-align="center"
        align="center"
        label="报警阈值">
      </el-table-column>
      <el-table-column
        prop="operatingSystem"
        header-align="center"
        align="center"
        label="操作系统">
      </el-table-column>
      <el-table-column
        prop="intranetIp"
        header-align="center"
        align="center"
        width="150"
        :show-overflow-tooltip="true"
        label="内网ip">
      </el-table-column>
      <el-table-column
        prop="networkIp"
        header-align="center"
        align="center"
        width="150"
        :show-overflow-tooltip="true"
        label="公网ip">
      </el-table-column>
      <el-table-column
        prop="purpose"
        header-align="center"
        align="center"
        label="用途">
      </el-table-column>
      <el-table-column
        prop="threat"
        header-align="center"
        align="center"
        width="150"
        label="威胁内容">
      </el-table-column>
      <el-table-column
        prop="threatType"
        header-align="center"
        align="center"
        width="180"
        label="威胁类型">
      </el-table-column>
      <el-table-column
        prop="threatLevel"
        header-align="center"
        align="center"
        width="180"
        label="威胁等级">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.threatLevel === '高'" size="small"  type="danger">高</el-tag>
          <el-tag v-if="scope.row.threatLevel ===  '中'" size="small" type="warning" >中</el-tag>
          <el-tag v-if="scope.row.threatLevel ===  '低'" size="small" type="success">低</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        prop="isChecked"
        header-align="center"
        align="center"
        width="180"
        label="操作">
        <template slot-scope="scope">
          <el-button v-if="scope.row.isChecked ==='未确认'"type="text" size="small"  @click="dataFormConfirm(scope.row.id,scope.row.hostName)">未确认</el-button>
          <el-button v-if="scope.row.isChecked === '已确认'" type="text" size="small" disabled>已确认</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      @size-change="sizeChangeHandle"
      @current-change="currentChangeHandle"
      :current-page="pageIndex"
      :page-sizes="[10, 20, 50, 100]"
      :page-size="pageSize"
      :total="totalPage"
      layout="total, sizes, prev, pager, next, jumper">
    </el-pagination>
  </div>
</template>

<script>
  export default {
    data () {
      return {
        dataForm: {
          hostName:'',
          intranetIp:'',
          networkIp:'',
        },
        dataList: [],
        pageIndex: 1,
        pageSize: 10,
        totalPage: 0,
        dataListLoading: false,
        selectionDataList: []
      }
    },
    created () {
      this.getDataList()
    },
    methods: {
      //未确认
      dataFormConfirm(id,hostName){
        this.$confirm(`确定对主机名称:${hostName}进行确认操作?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$http({
            url: this.$http.adornUrl('/bjlb/qran'),
            method: 'post',
            params: this.$http.adornParams({
              'id':id,
            })
          }).then(({data}) => {
            if (data && data.code === 0) {
              this.$message({
                message: '操作成功',
                type: 'success',
                duration: 1500,
                onClose: () => {
                  this.getDataList()
                }
              })
            } else {
              this.$message.error(data.msg)
            }
          })
        }).catch(() => {})
      },
      // 获取数据列表
      getDataList () {
        this.dataListLoading = true
        this.$http({
          url: this.$http.adornUrl('/bjlb/bjlb'),
          method: 'post',
          data: this.$http.adornData({
            'page': this.pageIndex,
            'limit': this.pageSize,
            'hostName':this.dataForm.hostName,
            'intranetIp':this.dataForm.intranetIp,
            'networkIp':this.dataForm.networkIp,
          })
        }).then(({data}) => {
          if (data && data.code === 0) {
            this.dataList = data.data.records
            this.totalPage = data.data.total
          } else {
            this.dataList = []
            this.totalPage = 0
          }
          this.dataListLoading = false
        })
      },
      // 每页数
      sizeChangeHandle (val) {
        this.pageSize = val
        this.pageIndex = 1
        this.getDataList()
      },
      // 当前页
      currentChangeHandle (val) {
        this.pageIndex = val
        this.getDataList()
      }
    }
  }
</script>
