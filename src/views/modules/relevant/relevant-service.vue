<template>
  <!--  服务-->
  <div class="mod-user">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item label="服务:">
        <el-input v-model="dataForm.service_name" placeholder="请输入服务进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>

      <el-form-item label="IP:">
        <el-input v-model="dataForm.service_info.ip" placeholder="请输入IP进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="端口:">
        <el-input v-model="dataForm.service_info.port_id" placeholder="请输入端口进行搜索" clearable>
          <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
        </el-input>
      </el-form-item>
      <el-form-item label="产品:">
        <el-input v-model="dataForm.service_info.product" placeholder="请输入产品进行搜索" clearable>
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
        prop="service_name"
        header-align="center"
        align="center"
        label="服务">
      </el-table-column>
      <el-table-column
        prop="type"
        header-align="center"
        align="center"
        label="IP端口">
        <template slot-scope="scope">
          <span v-for="(item, index) in  scope.row.service_info" :key="index">{{item.ip}}:{{item.port_id}}<br></span>
        </template>
      </el-table-column>
      <el-table-column
        prop="record"
        header-align="center"
        align="center"
        label="Product">
        <template slot-scope="scope">
          <span v-for="(item, index) in  scope.row.service_info" :key="index">{{item.product}}<br> </span>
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
          service_name: '',
          service_info: {
            ip: null,
            port_id: null,
            product:null
          },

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
          service_name: '',
          service_info: {
            ip: "",
            port_id: "",
            product: ''
          },
        }
        this.getDataList()
      },
      // 获取数据列表
      getDataList() {
        let  queryForm = {
          'page': this.pageIndex,
          'size': this.pageSize,
          task_id: this.taskId,
          tab: '站点',
          tabIndex: 4,
          'service_name': this.dataForm.service_name,
          'service_info.ip':this.dataForm.service_info.ip,
          // 'service_info.port_id':this.dataForm.service_info.port_id,
          'service_info.product':this.dataForm.service_info.product,
        }
        if(this.dataForm.service_info.port_id){
          queryForm['service_info.port_id'] = this.dataForm.service_info.port_id
        }
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/service/'),
          method: 'get',
          params: this.$assetHttp.adornParams(queryForm)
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
