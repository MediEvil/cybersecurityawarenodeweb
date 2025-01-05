<template>
    <div class="police">
      <div class="table-style">
        <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
          <el-button type="text" class="police-btn">报警</el-button>
          <el-form-item  prop="userName">
            <div class="el-date">
              <el-date-picker
                value-format="yyyy-MM-dd HH:mm:ss.SSSZ"
                v-model="dataForm.sniffTime"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                align="right">
              </el-date-picker>
            </div>
          </el-form-item>
          <el-form-item prop="protocol">
            <el-input  class="el-input" v-model="dataForm.protocol" placeholder="协议范围" clearable></el-input>
          </el-form-item>
          <el-form-item prop="threat">
            <el-input class="el-input" v-model="dataForm.threat" placeholder="威胁事件" clearable></el-input>
          </el-form-item>
          <el-form-item prop="eqId">
            <treeselect v-show="roleId == '9'" noOptionsText="暂无数据" v-model="dataForm.eqId" :options="orgOptions" :normalizer="normalizer" placeholder="选择机构" />
          </el-form-item>
          <el-form-item>
            <el-button @click="getDataList()" class="query-btn" >查询</el-button>
            <el-button type="primary" @click="exportCatalogInfo">导出</el-button>
          </el-form-item>
        </el-form>
        <div class="table-wrapper">
          <el-table :row-style="getRowClass" :header-row-style="getRowClass" :header-cell-style="getRowClass" :data="dataList" v-loading="dataListLoading" style="color: #fff;" height="78%">
            <el-table-column prop="sniffTime" header-align="center" align="center" label="时间"></el-table-column>
            <el-table-column prop="srcIp" header-align="center" align="center" label="源IP"></el-table-column>
            <el-table-column prop="srcCountry" header-align="center" align="center" label="源属地/属主"></el-table-column>
            <el-table-column prop="dstIp" header-align="center" align="center" label="目的IP"></el-table-column>
            <el-table-column prop="dstCountry" header-align="center" align="center" label="目的属地/属主"></el-table-column>
            <el-table-column prop="protocol" header-align="center" align="center" label="协议"></el-table-column>
            <el-table-column prop="threat" header-align="center" align="center"  label="威胁事件"></el-table-column>
            <el-table-column prop="threatType" header-align="center" align="center"  label="事件类型"></el-table-column>
            <el-table-column prop="threatLevel" header-align="center" align="center"  label="等级"></el-table-column>
          </el-table>
          <el-pagination
            :background="isBackground"
            class="msg-pagination-container"
            style="float: right;"
            @size-change="sizeChangeHandle"
            @current-change="currentChangeHandle"
            :current-page="pageIndex"
            :page-sizes="[10, 20, 50, 100]"
            :page-size="pageSize"
            :total="totalPage"
            layout="total, sizes,prev, pager, next, jumper">
          </el-pagination>
        </div>
      </div>
    </div>
</template>

<script>
  import Treeselect from "@riophae/vue-treeselect";
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";

    export default {
      name: "police",
      components: {
        Treeselect
      },
      data() {
        return {
          orgOptions: [],
          roleId: this.$cookie.get('roleId'),
          isBackground: true,
          dataForm: {
            protocol: '',
            sniffTime:[],
            threat:'',
            eqId:null,
          },
          dataList: [],
          pageIndex: 1,
          pageSize: 10,
          totalPage: 0,
          dataListLoading: false,
          // value2:'',
          // dataForm: {
          //   value2:'',
          //   input:'',
          // },
        }
      },created () {
        this.getDataList()
        this.getOrgList()
      },
      methods: {
        /** 查询机构 */
        getOrgList() {
          this.$http({
            url: this.$http.adornUrl('/sys/organ/queryOrganList'),
            method: 'get',
          }).then(({data}) => {
            if (data && data.code === 0) {
              this.orgOptions = data.obj
            } else {
              this.$message.warning(data.msg)
              this.orgOptions = []
            }
          })

        },
        /** 转换机构数据结构 */
        normalizer(node) {
          if (node.children && !node.children.length) {
            delete node.children;
          }
          return {
            id: node.eqId,
            label: node.name,
            children: node.children
          };
        },
        exportCatalogInfo() {
          this.$http({
            method: 'get',
            url: this.$http.adornUrl('/bjbgSummary/export'),
            responseType:'blob'
          }).then(res => {
            const link = document.createElement('a')
            let blob = new Blob([res.data], { type: 'application/vnd.ms-excel' })
            link.style.display = 'none'
            link.href = URL.createObjectURL(blob)
            link.download = '报警信息' //下载的文件名
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
          })


        },
        getDataList () {
          var sniffTimeBefore = ''
          var sniffTimeAfter = ''
          if(this.dataForm.sniffTime != null){
            sniffTimeBefore = this.dataForm.sniffTime[0]
            sniffTimeAfter = this.dataForm.sniffTime[1]
          }
          this.dataListLoading = true
          this.$http({
            url: this.$http.adornUrl('/bjbgSummary/getBjbgList'),
            method: 'post',
            data: this.$http.adornData({
              'page': this.pageIndex,
              'limit': this.pageSize,
              'sniffTimeBefore': sniffTimeBefore,
              'sniffTimeAfter': sniffTimeAfter,
              'threat': this.dataForm.threat,
              'protocol': this.dataForm.protocol,
              'eqId': this.dataForm.eqId,
            })
          }).then(({data}) => {
            if (data && data.code === 0) {
              this.dataList = data.page.records
              this.totalPage = data.page.total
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
        },getRowClass({ row, column, rowIndex, columnIndex }) {
          return "background:#3f5c6d2c;";
        },
      }
    }
</script>

<style scoped lang="scss">
  @import "../../assets/scss/policeStyle.scss";
</style>
