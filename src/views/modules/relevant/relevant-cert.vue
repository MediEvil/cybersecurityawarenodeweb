<template>
  <!--  SSL证书-->
  <div class="mod-user">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item label="IP字段:">
        <el-input v-model="dataForm.ip" placeholder="请输入IP字段进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="签发者名称:">
        <el-input v-model="dataForm.common_name" placeholder="请输入签发者名称进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="主题名称:">
        <el-input v-model="dataForm.subject_dn" placeholder="请输入主题名称进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="SHA-1:">
        <el-input v-model="dataForm.sha1" placeholder="请输入SHA-1进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="使用者备用名称:">
        <el-input v-model="dataForm.subjectAltName" placeholder="请输入使用者备用名称进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>

      <el-form-item>
        <el-button @click="clearData()">清除</el-button>
      </el-form-item>
    </el-form>
    <el-table
      :data="dataList"
      border
      v-loading="dataListLoading"
      @selection-change="selectionChangeHandle"
      style="width: 100%;">
      <el-table-column
        header-align="center"
        align="center"
        width="80"
        label="序号">
        <template slot-scope="scope">
          <span>{{scope.$index+1}}</span>
        </template>
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        width="240"
        label="HOST">
        <template slot-scope="scope">
          <span>{{scope.row.ip}}:{{scope.row.port}}</span>
        </template>
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        label="CERT">
        <template slot-scope="scope">
          <h3 style="text-align: left">基本信息</h3>
          <p style="text-align: left">
            <span style="font-size: 14px;font-weight: 700">主题名称</span>
            {{scope.row.cert.subject_dn}}</p>
          <p style="text-align: left">
            <span style="font-size: 14px;font-weight: 700">签发者名称</span>
            {{scope.row.cert.issuer.common_name}}</p>

          <p style="text-align: left">
            <span style="font-size: 14px;font-weight: 700">使用者备用名称</span>
            {{scope.row.cert.extensions.subjectAltName}}</p>

          <p style="text-align: left">
            <span style="font-size: 14px;font-weight: 700">序列号</span>
            {{scope.row.cert.serial_number}}</p>

          <p style="text-align: left"><span style="font-size: 14px;font-weight: 700">时间</span>
            {{scope.row.cert.validity.start}}至 {{scope.row.cert.validity.end}}
          </p>

          <h3 style="text-align: left">指纹</h3>
          <p style="text-align: left">
            <span style="font-size: 14px;font-weight: 700"> SHA-256</span>
            {{scope.row.cert.fingerprint.sha256}}</p>

          <p style="text-align: left">
            <span style="font-size: 14px;font-weight: 700">SHA-1</span>
            {{scope.row.cert.fingerprint.sha1}}</p>

          <p style="text-align: left">
            <span style="font-size: 14px;font-weight: 700"> MD5</span>
            {{scope.row.cert.fingerprint.md5}}</p>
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
    <!-- 弹窗, 新增 / 修改 -->
    <!--    <add-or-update v-if="addOrUpdateVisible" ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>-->
  </div>

</template>

<script>
  // import AddOrUpdate from './assetManagement-add-or-update'
  export default {
    data() {
      return {
        dataForm: {
          ip: '',
          common_name: '',
          subject_dn: '',
          sha1: '',
          subjectAltName: '',
          // cert: {
          //   issuer: {
          //
          //   },
          //
          //   fingerprint: {
          //
          //   },
          //   extensions: {
          //
          //   }
          // }

        },
        dataList: [],
        pageIndex: 1,
        pageSize: 10,
        totalPage: 0,
        dataListLoading: false,
        dataListSelections: [],
        addOrUpdateVisible: false,
        taskId: null,
      }
    },
    components: {
      // AddOrUpdate
    },
    activated() {
      this.taskId = this.$route.query.task_id
      this.getDataList()
    },
    methods: {
      //清除
      clearData() {
        this.dataForm = {
          ip: '',
          common_name: '',
          subject_dn: '',
          sha1: '',
          subjectAltName: '',
        }
        this.getDataList()
      },
      // 获取数据列表
      getDataList() {
        var that = this
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/cert/'),
          method: 'get',
          params: this.$assetHttp.adornParams({
            'page': this.pageIndex,
            'size': this.pageSize,
            task_id: this.taskId,
            tab: '站点',
            tabIndex: 3,
            ip: this.dataForm.ip,
            'cert.issuer.common_name':this.dataForm.common_name,
            'cert.subject_dn':this.dataForm.subject_dn,
            'cert.fingerprint.sha1':this.dataForm.sha1,
            'cert.extensions.subjectAltName':this.dataForm.subjectAltName

          })
        }).then(({data}) => {
          if (data && data.code === 200) {
            this.dataList = data.items
            this.totalPage = data.total
          } else {
            this.dataList = []
            this.totalPage = 0
          }
        })
      },
      // 每页数
      sizeChangeHandle(val) {
        this.pageSize = val
        this.pageIndex = 1
        this.getDataList()
      },
      // 当前页
      currentChangeHandle(val) {
        this.pageIndex = val
        this.getDataList()
      },
      // 多选
      selectionChangeHandle(val) {
        this.dataListSelections = val
      },
      // 新增 / 修改
      addOrUpdateHandle(id) {
        this.addOrUpdateVisible = true
        this.$nextTick(() => {
          this.$refs.addOrUpdate.init(id)
        })
      },
      // 删除
      deleteHandle(id, hostName) {
        this.$confirm(`确定对主机名称:${hostName}进行删除操作?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$http({
            url: this.$http.adornUrl('/zcgl/zcdel'),
            method: 'post',
            params: this.$http.adornParams({
              'id': id,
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
        }).catch(() => {
        })
      }
    }
  }
</script>
