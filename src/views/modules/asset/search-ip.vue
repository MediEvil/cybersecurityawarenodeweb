<template>
  <div class="mod-user">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item label="IP:">
        <el-input v-model="dataForm.ip" placeholder="请输入IP进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="端口:">
        <el-input v-model="dataForm.port_info.port_id" placeholder="请输入端口进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="操作系统:">
        <el-input v-model="dataForm.os_info.name" placeholder="请输入操作系统进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="域名:">
        <el-input v-model="dataForm.domain" placeholder="请输入域名进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="CDN:">
        <el-input v-model="dataForm.cdn_name" placeholder="请输入CDN进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>

      <el-form-item>
        <el-button @click="clearData()">清除</el-button>
        <el-button v-if="isAuth('sys:user:save')" type="primary" @click="ipExport()">导出IP端口</el-button>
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
          <span style="color: #409EFF" @click="taskDetail(scope)">{{scope.$index+1}}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="ip"
        header-align="center"
        align="center"
        width="180"
        label="IP">
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        width="180"
        label="操作系统">
        <template slot-scope="scope">
          <span>{{scope.row.os_info.name}}</span>
        </template>
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        label="开放端口">
        <template slot-scope="scope">
          <span v-for="(res, index) in  scope.row.port_info" :key="index">{{res.port_id}},</span>
        </template>
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        width="180"
        label="关联域名">
        <template slot-scope="scope">
          <span v-for="(item, index) in  scope.row.domain" :key="index + '5'">
            {{item}} <br/>
          </span>
        </template>
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        label="Geo">
        <template slot-scope="scope">
          <span>{{scope.row.geo_city.country_name}} /{{scope.row.geo_city.region_name}} </span>
        </template>
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        label="AS">
        <template slot-scope="scope">
          <span>{{scope.row.geo_asn.organization}} </span>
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
          tabIndex: 2,
          ip: '',
          port_info: {
            port_id: ''
          },
          os_info: {
            name: ''
          },
          domain: '',
          cdn_name: '',
        },
        dataList: [],
        pageIndex: 1,
        pageSize: 10,
        totalPage: 0,
        dataListLoading: false,
        dataListSelections: [],
        addOrUpdateVisible: false
      }
    },
    components: {
      // AddOrUpdate
    },
    activated() {
      this.getDataList()
    },
    methods: {
      // 获取数据列表
      getDataList() {
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/ip/'),
          method: 'get',
          params: this.$assetHttp.adornParams({
            'page': this.pageIndex,
            'size': this.pageSize,
            tabIndex: 2,
            'ip': this.dataForm.ip,
            'domain': this.dataForm.domain,
            'cdn_name': this.dataForm.cdn_name,
            'port_info':{
              port_id:this.dataForm.port_info.port_id,
            } ,
            'os_info':{
              name: this.dataForm.os_info.name,
            }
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
      //详情跳转
      taskDetail(res) {
        this.$router.push({
          path: '/relevant',
          query: {
            task_id: res.row.task_id
          }
        })
      },
      //清除
      clearData() {
        this.dataForm = {
          page: 1,
          size: 10,
          tabIndex: 2,
          ip: '',
          port_info: {
            port_id: ''
          },
          os_info: {
            name: ''
          },
          domain: '',
          cdn_name: '',
        }
        this.getDataList()
      },
      //导出
      ipExport() {
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/ip/export/'),
          method: 'get',
        }).then(({data}) => {
          let url = window.URL.createObjectURL(new Blob([data]))
          let link = document.createElement('a')
          link.style.display = 'none'
          link.href = url
          link.setAttribute('download', 'ip' + '.xls')
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link); //下载完成移除元素
          window.URL.revokeObjectURL(url); //释放掉blob对象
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
