<template>
  <div class="mod-role" >
    <el-form label-width="80px" :model="form" @keyup.enter.native="getDataList()">
      <el-form-item  label="版本">
        <el-radio v-model="form.mapType" border label="1" size="25">在线</el-radio>
        <el-radio v-model="form.mapType" border label="2" size="25">离线</el-radio>
      </el-form-item>
      <el-form-item label="地区">
        <dh-area
          :province="form.province"
          :province-code="form.province_code"
          :city="form.city"
          :city-code="form.city_code"
          :area="form.district"
          :area-code="form.district_code"
          @change="handleAreaChange($event, form)"
        />
      </el-form-item>
      <el-form-item label="经度">
        <el-input  :disabled="true" v-model="form.longitude" clearable></el-input>
      </el-form-item>
      <el-form-item label="纬度">
        <el-input  :disabled="true" v-model="form.latitude" clearable>
        </el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" style="width: 100%" @click="addOrUpdateHandle()">提交</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
  import DhArea from '@/components/DhArea'

  export default {
    name: 'mapSetting',
    data() {
      return {
        form: {}
      }
    },
    components: {
      DhArea
    },
    activated() {
      this.getDataList()
    },
    methods: {
      // 获取数据列表
      getDataList() {
        this.$http({
          url: this.$http.adornUrl('/mapConf/getMapVersion'),
          method: 'post',
        }).then(({data}) => {
          this.form = data.data
        })
      },
      // 地点选择器
      handleAreaChange(area, obj) {
        this.$set(obj, 'province', area[0].label)
        this.$set(obj, 'province_code', area[0].value)
        this.$set(obj, 'city', area[1].label)
        this.$set(obj, 'city_code', area[1].value)
        this.$set(obj, 'district', area[2].label)
        this.$set(obj, 'district_code', area[2].value)
        if (obj.city) {
          this.$http({
            url: this.$http.adornUrl('/mapConf/getLinLatByCity'),
            method: 'post',
            data: this.$http.adornData({
              'city': obj.city,
            })
          }).then(({data}) => {
            if (data && data.code === 0) {
              this.form.longitude = data.data.lng
              this.form.latitude = data.data.lat
            } else {
              this.$message.error(data.msg)
            }
          })
        }

      },
      addOrUpdateHandle() {
        this.$http({
          url: this.$http.adornUrl('/mapConf/updateMapConf'),
          method: 'post',
          data: this.$http.adornData({
            "districtCode": this.form.district_code,
            "province": this.form.province,
            "city": this.form.city,
            "provinceCode": this.form.province_code,
            "cityCode": this.form.city_code,
            "district": this.form.district,
            "latitude": this.form.latitude,
            "mapLonLatId": this.form.mapLonLatId,
            "mapType": this.form.mapType,
            "mapTypeId": this.form.mapTypeId,
            "longitude": this.form.longitude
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
      },

    },

  }
</script>
<style lang="scss" scoped>
.mod-role{
  width: 80%;
  margin: 5% auto;
}
</style>
