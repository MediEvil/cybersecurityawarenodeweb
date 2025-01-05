<template>
    <div  class="mod-role">
      <el-form  :model="dataForm" @keyup.enter.native="getDataList()">
        <el-form-item>
          <el-date-picker
            v-model="timeRange"
            type="daterange"
            style="width: 50%"
            :picker-options="pickerOptions"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          ></el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button @click="exportBtn()" style="width: 50%">生成</el-button>
        </el-form-item>
        <el-form-item v-if="exportCode">
          <el-button  type="primary" disabled style="width: 50%" >导出</el-button>
        </el-form-item>
        <el-form-item v-else>
          <el-button  type="primary" @click="getDataList()" style="width: 50%" >导出</el-button>
        </el-form-item>
      </el-form>
    </div>
</template>

<script>
    export default {
        name: "index",
      data() {
        return {
          dataForm: {
            key: ''
          },
          dataList: [],
          timeRange: '',
          pickerOptions: {
            onPick: ({ maxDate, minDate }) => {
              this.timeRange = minDate.getTime();
              if (maxDate) this.timeRange = "";
            },
            disabledDate: time => {
              if (this.timeRange) {
                const one = 2 * 24 * 3600 * 1000;
                const minTime = this.timeRange - one;
                const maxTime = this.timeRange + one;
                return (
                  time.getTime() < minTime ||
                  time.getTime() > maxTime ||
                  time.getTime() + 1 * 24 * 3600 * 1000 > Date.now()
                );
              } else {
                return (
                  time.getTime() + 1 * 24 * 3600 * 1000 > Date.now()
                );
              }
            },
            shortcuts: [
              {
                text: "最近3天",
                onClick(picker) {
                  const end = new Date();
                  end.setTime(end.getTime() - 3600 * 1000 * 24 * 1);

                  const start = new Date();
                  start.setTime(
                    start.getTime() - 3600 * 1000 * 24 * 3
                  );
                  picker.$emit("pick", [start, end]);
                },
              },
            ],
          },
          exportCode:true,
          strStartTime:'',
          strEndTime:'',
        }
      },
      created() {

      },
      methods:{
          //生成
        exportBtn(){
          this.exportCode = true

          if (this.timeRange == ''){
            this.$message.error('请选择日期')
          }else {
            var startTime = new Date(this.timeRange[0]);
            startTime=startTime.getFullYear() + '-' + (startTime.getMonth() + 1) + '-' + startTime.getDate();
            this.strStartTime = startTime
            var endTime = new Date(this.timeRange[1]);
            endTime=endTime.getFullYear() + '-' + (endTime.getMonth() + 1) + '-' + endTime.getDate();
            this.strEndTime = endTime

            this.$http({
              url: this.$http.adornUrl('/word/title'),
              method: 'post',
              data: this.$http.adornData({
                startTime:startTime,
                endTime:endTime
              })
            }).then(({data}) => {
              if(data.msg=='success'){
                this.exportCode = false
              }

            })

          }

        },
        // 导出
        getDataList() {

          var Startarr = this.strStartTime.replace(" ", ":").replace(/\:/g, "-").split("-");
          var Startstr = Startarr[1] + "." + Startarr[2]
          var Endarr = this.strEndTime.replace(" ", ":").replace(/\:/g, "-").split("-");
          var Endstr = Endarr[1] + "." + Endarr[2]

          this.$http({
            url: this.$http.adornUrl('/word/wordDownload'),
            method: 'post',
            responseType: 'blob'
          }).then(({data}) => {
            const link = document.createElement('a'); // 创建元素
            let blob = new Blob([data], {
              type: 'word'
            });
            link.style.display = 'none';
            link.href = URL.createObjectURL(blob); // 创建下载的链接
            link.setAttribute('download','分析报告'+ Startstr + '-' + Endstr+'.doc'); // 给下载后的文件命名
            document.body.appendChild(link);
            link.click(); // 点击下载
            document.body.removeChild(link); //  下载完成移除元素
            window.URL.revokeObjectURL(link.href); // 释放掉blob对象

          })


        },
      },
      mounted() {

      }
    }
</script>

<style scoped>
  .mod-role{
    width: 80%;
    margin: 5% auto;
  }
</style>
