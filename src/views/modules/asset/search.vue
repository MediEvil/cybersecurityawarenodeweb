<template>
  <el-tabs type="card">
    <el-tab-pane label="站点">
      <div class="mod-user">
        <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
          <el-form-item label="站点:">
            <el-input v-model="dataForm.site" placeholder="请输入站点进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="主机名:">
            <el-input v-model="dataForm.hostname" placeholder="请输入主机名进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="标题:">
            <el-input v-model="dataForm.title" placeholder="请输入标题进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="Web Server:">
            <el-input v-model="dataForm.http_server" placeholder="请输入Web Server进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="状态码:">
            <el-input v-model="dataForm.status" placeholder="请输入状态码进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="标头:">
            <el-input v-model="dataForm.headers" placeholder="请输入标头进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="指纹:">
            <el-input v-model="dataForm.finger.name" placeholder="请输入指纹进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="favicon hash:">
            <el-input v-model="dataForm.favicon.hash" placeholder=" 请输入favicon hash进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="标签:">
            <el-input v-model="dataForm.tag" placeholder="请输入标签进行搜索" clearable>
              <el-button slot="append" icon="el-icon-search"></el-button>
            </el-input>
          </el-form-item>

          <el-form-item>
            <el-button @click="clearData()">清除</el-button>
            <el-button v-if="isAuth('sys:user:save')" type="primary" @click="siteExport()">导出站点</el-button>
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
              <span style="color: #409EFF;cursor: pointer" @click="taskDetail(scope)">{{scope.$index+1}}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="site"
            header-align="center"
            align="center"
            width="360"
            label="站点">
            <template slot-scope="scope">
              <img v-if="scope.row.favicon && scope.row.favicon.data" :src=imgPrefix+scope.row.favicon.data style="width: 20px;height: 20px;"/>
              <a :href="scope.row.site"   target="_blank"  style="color: #409EFF" >{{scope.row.site}}</a>
              <div v-if="scope.row.favicon && scope.row.favicon.hash">Favicon Hash:{{scope.row.favicon.hash}}</div>
              <br>
              <span v-show="scope.row.favicon.hash ===undefined? scope.row.favicon.hash:''"> Favicon Hash: {{scope.row.favicon.hash }}</span>
              <div>
                <el-tag
                  :key="index"
                  v-for="(items,index) in scope.row.tag"
                  closable
                  :disable-transitions="false"
                  @close="handleClose(items,scope.row)">
                  {{items}}
                </el-tag>

                <el-popover class="special-popover"   :ref="`popover-${scope.$index}`"  placement="center" width="200">
                  <el-input v-model="tagData" placeholder="请输入标签名称" clearable></el-input>
                  <div style="margin-top: 10px;text-align: right">
                    <el-button size="mini" @click="closeTag(scope.$index)" >取消</el-button>
                    <el-button type="primary" size="mini"  @click="BtnClick(tagData, scope.row._id,scope.$index)" >确定</el-button>
                  </div>
                  <el-button size="mini" slot="reference" style="border: 1px dashed !important;text-align: left">添加标签</el-button>
                </el-popover>
              </div>

            </template>
          </el-table-column>
          <el-table-column
            prop="title"
            header-align="center"
            align="center"
            width="360"
            label="标题">
          </el-table-column>
          <el-table-column
            prop="headers"
            header-align="center"
            align="center"
            width="360"
            label="headers">
          </el-table-column>
          <el-table-column
            header-align="center"
            align="center"
            width="180"
            label="finger">
            <template slot-scope="scope">
              <span v-for="(item, index) in  scope.row.finger" :key="index">{{item.name}}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="screenshot"
            header-align="center"
            align="center"
            label="截图">
            <template slot-scope="scope">
              <img
                @click="open(scope.row.screenshot)"
                style="width: 150px; height: 150px; margin-bottom:-4px"
                :src="`${imgUrl + scope.row.screenshot}`">
              </img>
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
        <el-dialog
          width="1200px"
          title="截图详情"
          :visible.sync="visible">
          <img
            style="width: 100%; height:90%; margin-bottom:-4px"
            :src="`${bigImgUrl}`">
          </img>
        </el-dialog>
        <!--    <add-or-update v-if="addOrUpdateVisible" ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>-->
      </div>
    </el-tab-pane>
    <el-tab-pane label="子域名">
      <search-domain/>
    </el-tab-pane>
    <el-tab-pane label="IP">
      <serch-ip/>
    </el-tab-pane>

  </el-tabs>

</template>

<script>
  // import AddOrUpdate from './assetManagement-add-or-update'
  import searchDomain from './search-domain'
  import serchIp from './search-ip'

  export default {
    data() {
      return {
        imgPrefix:'data:image/png;base64,',
        visible: false,
        dataForm: {
          page: 1,
          size: 10,
          site: null,
          hostname:null,
          title: null,
          http_server: null,
          status: null,
          headers:null,
          finger: {
            name: null
          },
          favicon: {
            hash:null
          },
          tag:null
        },
        dataList: [],
        pageIndex: 1,
        pageSize: 10,
        totalPage: 0,
        dataListLoading: false,
        dataListSelections: [],
        addOrUpdateVisible: false,
        imgUrl: '',
        bigImgUrl: '',
        tagData:'',

      }
    },
    components: {
      searchDomain,
      serchIp
      // AddOrUpdate
    },

    activated() {
      this.imgUrl = window.SITE_CONFIG.imgUrl,
        this.getDataList()
    },
    methods: {
      //取消标签框清空input数据
      closeTag(index){
       this.$refs[`popover-${index}`].doClose()
        this.tagData = null
      },
      //确定添加标签
      BtnClick(tagData,id,index){
        var addTag = {
          tag:tagData,
          _id:id
        }
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/site/add_tag/'),
          method: 'post',
          data: this.$assetHttp.adornData(addTag)
        }).then(({data}) => {
          if (data && data.code === 200) {
            this.$message({
              message: '操作成功',
              type: 'success',
              duration: 1500,
            })
            this.tagData = null
            this.$refs[`popover-${index}`].doClose()
            this.getDataList()
          } else {
            this.$message.error(data.message)
          }
        })
      },

      //删除标签
      handleClose(tag,id) {
        var deleteTag = {
          tag:tag,
          _id:id._id
        }
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/site/delete_tag/'),
          method: 'post',
          data: this.$assetHttp.adornData(deleteTag)
        }).then(({data}) => {
          if (data && data.code === 200) {
            this.$message({
              message: '操作成功',
              type: 'success',
              duration: 1500,
            })
            this.getDataList()
          } else {
            this.$message.error(data.message)
          }

        })

      },
      open(res) {
        this.bigImgUrl = this.imgUrl + res
        this.visible = true
      },
      //详情跳转
      taskDetail(res) {
        this.$router.push({
          path: '/relevant',
          query: {
            task_id: res.row.task_id,
            tab: '站点'
          }
        })
      },
      //导出
      siteExport() {
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/site/export/'),
          method: 'get',
        }).then(({data}) => {
          let url = window.URL.createObjectURL(new Blob([data]))
          let link = document.createElement('a')
          link.style.display = 'none'
          link.href = url
          link.setAttribute('download', 'site' + '.xls')
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link); //下载完成移除元素
          window.URL.revokeObjectURL(url); //释放掉blob对象
        })

      },
      //清除
      clearData() {
        this.dataForm = {
          site: null,
          hostname: null,
          title: null,
          http_server:null,
          status: null,
          headers: null,
          finger: {
            name: null
          },
          favicon: {
            hash:null
          },
          tag: null
        }
        this.getDataList()
      },
      // 获取数据列表
      getDataList() {
        this.dataListLoading = true
        var params =
        this.$assetHttp({
          headers: {
            'token': window.SITE_CONFIG.assetToken,
          },
          url: this.$assetHttp.adornUrlTwo('/site/'),
          method: 'get',
          params: this.$assetHttp.adornParams({
            'page': this.pageIndex,
            'size': this.pageSize,
            'site': this.dataForm.site,
            'hostname': this.dataForm.hostname,
            'title': this.dataForm.title,
            'http_server': this.dataForm.http_server,
            'status': this.dataForm.status,
            'headers': this.dataForm.headers,
            'tag': this.dataForm.tag,
            'finger': {
              name:this.dataForm.finger.name,
            },
            'favicon':{
              hash:  this.dataForm.favicon.hash,
            }
          }),
        }).then(({data}) => {
          if (data && data.code === 200) {
            this.dataList = data.items
            this.totalPage = data.total
          } else {
            this.dataList = []
            this.totalPage = 0
          }
          this.dataListLoading = false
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
