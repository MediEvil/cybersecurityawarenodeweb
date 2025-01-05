<template>
<div>
<!--<marqueeLeft :send-val='dataList'></marqueeLeft >-->
  <marqueeTwo ></marqueeTwo>

</div>
</template>

<script>
  import marqueeLeft from './marquee.vue'
  import marqueeTwo from './marqueeTwo'
  export default {
    name: "chain",
    components: {
      marqueeLeft,
      marqueeTwo
    },
    data() {
      return {
        dataList: [],
      }
    },
    created() {
      // this.getDataList()
    },
    computed: {
    },
    methods: {

      getDataList() {
        this.dataListLoading = true
        this.$http({
          url: this.$http.adornUrl('/wxlt/lt'),
          method: 'get',
        }).then(({data}) => {
          if (data && data.code === 0) {
            this.dataList = data.data
            //获取虚线数量
            for (var i = 0;i < this.dataList.length;i++){
              var lineSize = 0
              for ( var key in this.dataList[i].mapList){
                lineSize = this.dataList[i].mapList[key].length + lineSize
              }
              this.dataList[i]["lineSize"] = lineSize
            }
            //虚线小于等于5时，处理数据
            for (var i = 0;i < this.dataList.length;i++){
              if(this.dataList[i].lineSize<=5){
                var allList = []
                for ( var key in this.dataList[i].mapList){
                  for(var line in this.dataList[i].mapList[key]){
                    allList.push(this.dataList[i].mapList[key][line])
                  }
                }
                this.dataList[i]["allList"] = allList
              }
            }
          } else {
            this.dataList = []
          }
          this.dataListLoading = false
        })
      },
    },

  }
</script>
