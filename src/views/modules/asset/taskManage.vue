<template>
  <div class="mod-user">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-row>
        <el-form-item>
          <el-button type="primary" @click="addHandle()">添加任务</el-button>
        </el-form-item>
      </el-row>
      <el-row>
        <el-form-item label="任务名:">
          <el-input v-model="dataForm.name" placeholder="请输入任务名进行搜索" clearable class="input-width">
            <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
          </el-input>
        </el-form-item>
        <el-form-item label="目标:">
          <el-input v-model="dataForm.target" placeholder="请输入目标进行搜索" clearable class="input-width">
            <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
          </el-input>
        </el-form-item>
        <!--<el-form-item label="Task_Id:">-->
          <!--<el-input v-model="dataForm._id" placeholder="请输入Task_Id进行搜索" clearable class="input-width">-->
            <!--<el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>-->
          <!--</el-input>-->
        <!--</el-form-item>-->
        <el-form-item label="任务类型:">
          <el-select v-model="dataForm.task_tag" placeholder="请选择任务类型进行搜索" class="input-width" @change="getDataList">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态:">
          <el-input v-model="dataForm.status" placeholder="请输入状态进行搜索" clearable class="input-width">
            <el-button slot="append" icon="el-icon-search" @click="getDataList()"></el-button>
          </el-input>
        </el-form-item>
      </el-row>
    </el-form>
    <el-table
      :data="dataList"
      border
      v-loading="dataListLoading"
      @selection-change="selectionChangeHandle"
      style="width: 100%;">
      <el-table-column
        prop="name"
        header-align="center"
        align="center"
        sortable
        label="任务名">
        <template slot-scope="scope">
          <span @click="infoHandle(scope.row._id,scope.row.target,scope.row.statistic)" class="link-style">{{scope.row.name}}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="target"
        header-align="center"
        align="center"
        sortable
        label="目标">
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        width="120"
        label="统计">
        <template slot-scope="scope">
          <div v-if="scope.row.statistic && scope.row.statistic.site_cnt >= 0">站点：{{scope.row.statistic.site_cnt}}</div>
          <div v-if="scope.row.statistic && scope.row.statistic.domain_cnt >= 0">域名：{{scope.row.statistic.domain_cnt}}</div>
        </template>
      </el-table-column>
      <el-table-column
        prop="storage"
        header-align="center"
        align="center"
        width="180"
        label="配置项">
        <template slot-scope="scope">
          <el-tooltip class="item" effect="dark">
              <div slot="content" v-for="val in scope.row.options" class="tool-tip-font">
                {{val}}
              </div>
            <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              <span v-for="(item,index) in scope.row.options" :key="index">
                {{item}}
              <span v-if="index !== scope.row.options.length-1">,</span>
              </span>
            </div>
          </el-tooltip>
          <!--<span v-if="scope.row.options.domain_brute">域名爆破</span>-->
          <!--<span v-if="scope.row.options.alt_dns">DNS字典智能生成</span>-->
          <!--<span v-if="scope.row.options.dns_query_plugin">域名查询插件</span>-->
          <!--<span v-if="scope.row.options.arl_search">ARL 历史查询</span>-->
          <!--<span v-if="scope.row.options.port_scan">端口扫描</span>-->
          <!--<span v-if="scope.row.options.service_detection">服务识别</span>-->
          <!--<span v-if="scope.row.options.os_detection">操作系统识别</span>-->
          <!--<span v-if="scope.row.options.ssl_cert">SSL 证书获取</span>-->
          <!--<span v-if="scope.row.options.skip_scan_cdn_ip">跳过CDN</span>-->
          <!--<span v-if="scope.row.options.site_identify">站点识别</span>-->
          <!--<span v-if="scope.row.options.search_engines">搜索引擎调用</span>-->
          <!--<span v-if="scope.row.options.site_spider">站点爬虫</span>-->
          <!--<span v-if="scope.row.options.site_capture">站点截图</span>-->
          <!--<span v-if="scope.row.options.file_leak">文件泄露</span>-->
          <!--<span v-if="scope.row.options.findvhost">Host 碰撞</span>-->
          <!--<span v-if="scope.row.options.nuclei_scan">nuclei 调用</span>-->
        </template>
      </el-table-column>
      <el-table-column
        header-align="center"
        align="center"
        width="100"
        label="状态">
        <template slot-scope="scope">
          <el-tooltip class="item" effect="dark">
            <div slot="content" v-for="val in scope.row.service" class="tool-tip-font">
              {{ val.name}}:&nbsp;{{val.elapsed}}
            </div>
            <el-tag v-if="scope.row.status === 'done' " type="success">{{scope.row.status}}</el-tag>
            <el-tag v-else type="info">{{scope.row.status}}</el-tag>
          </el-tooltip>
        </template>
      </el-table-column>
      <el-table-column
        prop="start_time"
        header-align="center"
        align="center"
        width="210"
        label="开始时间">
      </el-table-column>
      <el-table-column
        prop="end_time"
        header-align="center"
        align="center"
        width="210"
        label="结束时间">
      </el-table-column>
      <el-table-column
        prop="_id"
        header-align="center"
        align="center"
        width="240"
        label="Task_Id">
        <template slot-scope="scope">
          <span @click="infoHandle(scope.row._id,scope.row.target,scope.row.statistic)" class="link-style">{{scope.row._id}}</span>
        </template>
      </el-table-column>
      <el-table-column
        fixed="right"
        header-align="center"
        width="200"
        align="center"
        label="操作">
        <template slot-scope="scope">
          <!--<el-button size="medium"  type="info" plain @click="syncHandle(scope.row.id)">同步</el-button>-->
          <el-button size="medium"   @click="taskExport(scope.row._id,scope.row.name)">导出</el-button>
          <!--<el-button size="medium"   type="info" plain  @click="deleteHandle(scope.row.id,scope.row.hostName)">停止</el-button>-->
          <el-button size="medium"   @click="deleteHandle(scope.row._id)">删除</el-button>
          <!--<el-button size="medium"   @click="deleteHandle(scope.row.id,scope.row.hostName)">重启</el-button>-->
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
    <add-method v-if="addVisible" ref="addMethod" @refreshDataList="getDataList"></add-method>
  </div>

</template>

<script>
    import AddMethod from './taskManage-add'
    export default {
        name: "taskManage",
      data () {
          return{
            addVisible:false,
            dataList:[],
            dataForm:{
            },
            pageIndex: 1,
            pageSize: 10,
            totalPage: 0,
            dataListLoading: false,
            dataListSelections: [],
            options: [{
              value: 'task',
              label: '资产侦察任务'
            }, {
              value: 'monitor',
              label: '资产监控任务'
            }, {
              value: 'risk_cruising',
              label: '风险巡航任务'
            }, {
              value: 'asset_site_update',
              label: '资产站点更新'
            }],

          }
      },
      components: {
        AddMethod
      },
      methods: {
        //替换value值
        replaceValue(attr){
          switch (attr) { //判断key值
            case 'domain_brute':
              return '域名爆破'
            case 'alt_dns':
              return 'DNS字典智能生成'
            case 'dns_query_plugin':
              return '域名查询插件'
            case 'arl_search':
              return 'ARL 历史查询'
            case 'port_scan':
              return '端口扫描'
            case 'service_detection':
              return '服务识别'
            case 'os_detection':
              return '操作系统识别'
            case 'ssl_cert':
              return 'SSL 证书获取'
            case 'skip_scan_cdn_ip':
              return '跳过CDN'
            case 'site_identify':
              return '站点识别'
            case 'search_engines':
              return '搜索引擎调用'
            case 'site_spider':
              return '站点爬虫'
            case 'site_capture':
              return '站点截图'
            case 'file_leak':
              return '文件泄露'
            case 'findvhost':
              return 'Host 碰撞'
            case 'nuclei_scan':
              return 'nuclei 调用'
          }
        },
        replaceDomainValue(attr){
          switch (attr) { //判断域名类型
            case 'big':
              return '域名爆破类型: 大字典'
            case 'test':
              return '域名爆破类型: 测试'
          }
        },
        replacePortValue(attr){
          switch (attr) { //判断端口类型
            case 'test':
              return '端口扫描类型: 测试'
            case 'top100':
              return '端口扫描类型: TOP100'
            case 'top1000':
              return '端口扫描类型: TOP1000'
            case 'all':
              return '端口扫描类型: 全端口'
          }
        },
        //详情
        infoHandle(task_id,target,statistic){
          this.$router.push({
            path: '/relevant',
            query: {
              task_id: task_id,
              tab:'站点',
              target: target,
              site_cnt: statistic.site_cnt,
              domain_cnt: statistic.domain_cnt,
              ip_cnt: statistic.ip_cnt,
              cert_cnt: statistic.cert_cnt,
              service_cnt: statistic.service_cnt,
              fileleak_cnt: statistic.fileleak_cnt,
              url_cnt: statistic.url_cnt,
              vuln_cnt: statistic.vuln_cnt,
              npoc_service_cnt: statistic.npoc_service_cnt,
              cip_cnt: statistic.cip_cnt,
              nuclei_result_cnt: statistic.nuclei_result_cnt,
              stat_finger_cnt: statistic.stat_finger_cnt,
            }
          })
        },
        //导出
        taskExport(task_id,name){
          this.$assetHttp({
            headers: {
              'token':window.SITE_CONFIG.assetToken,
            },
            responseType: "arraybuffer",
            url: this.$assetHttp.adornUrlTwo('/export/'+task_id),
            method: 'get',
          }).then(({data}) => {
            let url = window.URL.createObjectURL(new Blob([data]))
            let link = document.createElement('a')
            link.style.display = 'none'
            link.href = url
            link.setAttribute('download','ARL资产导出报告_'+ name + '.xlsx')
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link); //下载完成移除元素
            window.URL.revokeObjectURL(url); //释放掉blob对象
          })
        },
          //任务删除
        deleteHandle(task_id){
          this.$assetHttp({
            headers: {
              'token': window.SITE_CONFIG.assetToken,
            },
            url: this.$assetHttp.adornUrlTwo('/task/delete/'),
            method: 'post',
            data: this.$assetHttp.adornData({
                'task_id' : [task_id],
            })
          }).then(({data}) => {
            if(data && data.code === 200){
              this.$message.success("已删除任务")
            }else{
              this.$message.error(data.message)
            }
            this.getDataList()
          })
        },
        getDataList(){
          this.dataListLoading = true
          this.$assetHttp({
              headers: {
                    'token': window.SITE_CONFIG.assetToken,
                  },
              url: this.$assetHttp.adornUrlTwo('/task/'),
              method: 'get',
              params: this.$assetHttp.adornParams({
                'page': this.pageIndex,
                'size': this.pageSize,
                'name': this.dataForm.name,
                'target': this.dataForm.target,
                '_id': this.dataForm._id,
                'task_tag': this.dataForm.task_tag,
                'status': this.dataForm.status
              })
            }).then(({data}) => {
              if(data && data.code === 200){
                  this.dataList = data.items
                  this.totalPage = data.total
                this.dataList.forEach(item => {
                    let arr = Object.keys(item.options).map((attr) => {
                    //去除空值和false
                    if (item.options[attr] == null || item.options[attr] == false) {
                      delete item.options[attr];
                    }else {
                      //替换配置项value值
                      if(attr === 'domain_brute_type'){
                        item.options[attr] = this.replaceDomainValue(item.options[attr])
                      }else if (attr === 'port_scan_type'){
                        item.options[attr] = this.replacePortValue(item.options[attr])
                      } else{
                        item.options[attr] = this.replaceValue(attr)
                      }
                    }
                    return item.options;
                  });
                  //转为数组
                  arr = Object.values(arr[0])
                  item.options = arr

                })
              }else{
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
        },
        // 多选
        selectionChangeHandle (val) {
          this.dataListSelections = val
        },
        // 新增 / 修改
        addHandle (id) {
          this.addVisible = true
          this.$nextTick(() => {
            this.$refs.addMethod.init(id)
          })
        },

      },
      created(){
          this.getDataList()
      }

    }
</script>
<style lang='scss' scoped>
  .input-width{
    width:300px
  }
  .link-style{
    color: #009dd1;
    cursor: pointer;
  }
  .tool-tip-font{
    line-height: 26px;
    font-size: 14px;
  }
 /*.el-tooltip__popper {*/
     /*max-width: 180px;*/
     /*max-height: 94px;*/
     /*overflow: hidden;*/
    /*width: 50%;*/
   /*}*/
</style>

