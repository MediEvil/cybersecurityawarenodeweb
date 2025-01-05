<template>
  <!--  指纹统计-->
  <div class="mod-user">
    <!--<el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">-->
      <!--<el-form-item label="finger:">-->
        <!--<el-input v-model="dataForm.name" placeholder="请输入finger进行搜索" clearable>-->
          <!--<el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>-->
        <!--</el-input>-->
      <!--</el-form-item>-->

      <!--<el-form-item>-->
        <!--<el-button @click="clearData()">清除</el-button>-->
      <!--</el-form-item>-->
    <!--</el-form>-->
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
        prop="name"
        header-align="center"
        align="center"
        label="finger">
        <template slot-scope="scope">
          <span @click="infoHandle(scope.row.name)" class="link-style">{{scope.row.name}}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="cnt"
        header-align="center"
        align="center"
        label="数量">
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
    data () {
      return {
        dataForm: {
          finger_name:'',
        },
        dataList: [],
        pageIndex: 1,
        pageSize: 10,
        totalPage: 0,
        dataListLoading: false,
        dataListSelections: [],
        addOrUpdateVisible: false,
        taskId:''
      }
    },
    components: {
      // AddOrUpdate
    },
    activated () {
      this.taskId =  this.$route.query.task_id
      this.getDataList()
    },
    methods: {
      //详情
      infoHandle(name){
        let routeData = this.$router.resolve({
          path: '/relevant',
          query: {
            task_id: this.$route.query.task_id,
            tab:'站点',
            target: this.$route.query.target,
            site_cnt: this.$route.query.site_cnt,
            domain_cnt: this.$route.query.domain_cnt,
            ip_cnt: this.$route.query.ip_cnt,
            cert_cnt: this.$route.query.cert_cnt,
            service_cnt: this.$route.query.service_cnt,
            fileleak_cnt: this.$route.query.fileleak_cnt,
            url_cnt: this.$route.query.url_cnt,
            vuln_cnt: this.$route.query.vuln_cnt,
            npoc_service_cnt: this.$route.query.npoc_service_cnt,
            cip_cnt: this.$route.query.cip_cnt,
            nuclei_result_cnt: this.$route.query.nuclei_result_cnt,
            stat_finger_cnt: this.$route.query.stat_finger_cnt,
            'finger.name': name
          }
        })
        window.open(routeData.href, '_blank');

      },
      //清除
      clearData(){
        this.dataForm ={
          name:'',
        }
        this.getDataList()
      },
      // 获取数据列表
      getDataList () {
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/stat_finger/'),
          method: 'get',
          params: this.$assetHttp.adornParams({
            'page':this.pageIndex,
            'size':this.pageSize,
            'task_id':this.taskId,
            // 'finger_name':this.dataForm.name,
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
      sizeChangeHandle (val) {
        this.pageSize = val
        this.pageIndex = 1
        this.getDataList()
      },
      // 当前页
      currentChangeHandle (val) {
        this.pageIndex = val
        this.getDataList()
      },
      // 多选
      selectionChangeHandle (val) {
        this.dataListSelections = val
      },
      // 新增 / 修改
      addOrUpdateHandle (id) {
        this.addOrUpdateVisible = true
        this.$nextTick(() => {
          this.$refs.addOrUpdate.init(id)
        })
      },
      // 删除
      deleteHandle (id,hostName) {
        this.$confirm(`确定对主机名称:${hostName}进行删除操作?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$http({
            url: this.$http.adornUrl('/zcgl/zcdel'),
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
      }
    }
  }
</script>
<style scoped>
  .link-style{
    color: #009dd1;
    cursor: pointer;
  }
</style>
