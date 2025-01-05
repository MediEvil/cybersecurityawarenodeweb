<template>
  <div class="mod-log">
    <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
      <el-form-item>
        <el-date-picker
          v-model="pickerTime"
          value-format="yyyy-MM-dd"
          type="daterange"
          align="right"
          unlink-panels
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-select v-model="probeValue" collapse-tags multiple placeholder="请选择探针"
                   :popper-append-to-body="false">
          <el-option
            v-for="item in probeOptions"
            :key="item.probeNum"
            :label="item.probeName"
            :value="item.probeNum"
            class="provinces_select">
          </el-option>
        </el-select>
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
        prop="dstPosition"
        header-align="center"
        align="center"
        label="目标地址">
      </el-table-column>
      <el-table-column
        prop="srcPosition"
        header-align="center"
        align="center"
        label="源地址">
      </el-table-column>
      <el-table-column
        prop="dstLatitude"
        header-align="center"
        align="center"
        label="目标维度">
      </el-table-column>
      <el-table-column
        prop="dstLongitude"
        header-align="center"
        align="center"
        width="150"
        :show-overflow-tooltip="true"
        label="目标精度">
      </el-table-column>
      <el-table-column
        prop="srcLatitude"
        header-align="center"
        align="center"
        width="150"
        :show-overflow-tooltip="true"
        label="源维度">
      </el-table-column>
      <el-table-column
        prop="srcLongitude"
        header-align="center"
        align="center"
        label="源精度">
      </el-table-column>
      <el-table-column
        prop="type"
        header-align="center"
        align="center"
        width="150"
        label="攻击类型">
      </el-table-column>
      <el-table-column
        prop="sniffTime"
        header-align="center"
        align="center"
        width="180"
        label="时间">
      </el-table-column>
      <el-table-column
        prop="deviceId"
        header-align="center"
        align="center"
        width="180"
        label="探针">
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
    data() {
      return {
        dataForm: {
          key: ''
        },
        dataList: [],
        pageIndex: 1,
        pageSize: 10,
        totalPage: 0,
        dataListLoading: false,
        selectionDataList: [],
        pickerTime: '',
        probeValue: [],
        startTime: '',
        endTime: '',
        probeOptions: [],
      }
    },
    created() {
      this.getDataList()
    },
    methods: {
      probeChange(val) {
        if (val) {
          this.probeVal = val.join(',')
        }
      },
      // 获取数据列表
      getDataList() {
        this.dataListLoading = true
        if (this.pickerTime) {
          this.startTime = this.pickerTime[0]
          this.endTime = this.pickerTime[1]
        } else {
          this.startTime = ''
          this.endTime = ''
        }
        this.$http({
          url: this.$http.adornUrl('/gjxw/wxts'),
          method: 'post',
          data: this.$http.adornData({
            'page': this.pageIndex,
            'limit': this.pageSize,
            'probe': this.probeValue,
            'startTime': this.startTime,
            'endTime': this.endTime

          })
        }).then(({data}) => {
          if (data && data.code === 0) {
            this.dataList = data.data.records
            this.totalPage = data.data.pages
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
      }
    },
    mounted() {
      this.$http({
        url: this.$http.adornUrl('/gjxw/getProbe'),
        method: 'post',
      }).then(({data}) => {
        this.probeOptions = data.probe
      })

    }
  }
</script>
<style scoped lang="scss">

</style>
