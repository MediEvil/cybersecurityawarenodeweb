<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch">
      <el-form-item label="机构名称" prop="orgName">
        <el-input
          v-model="queryParams.orgName"
          placeholder="请输入机构名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
        >新增</el-button>
      </el-col>
      <!--<el-col :span="1.5">-->
        <!--<el-button-->
          <!--type="info"-->
          <!--plain-->
          <!--icon="el-icon-sort"-->
          <!--size="mini"-->
          <!--@click="toggleExpandAll"-->
        <!--&gt;展开/折叠</el-button>-->
      <!--</el-col>-->
    </el-row>

    <el-table
      class="sysDictInfoTable"
      v-if="refreshTable"
      v-loading="loading"
      :data="dataList"
      row-key="id"
      :default-expand-all="isExpandAll"
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
    >
      <el-table-column prop="name" label="机构名称"></el-table-column>
      <el-table-column prop="code"  label="机构代码"></el-table-column>
      <el-table-column prop="eqId"  label="设备ID"></el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-plus"
            @click="handleAdd(scope.row)"
          >新增</el-button>
          <el-button
            v-if="scope.row.parentId != 0"
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 添加或修改部门对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body >
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-row>
          <el-col :span="24" v-if="form.parentId !== 0">
            <el-form-item label="上级机构" prop="parentId">
              <treeselect v-model="form.parentId" :options="orgOptions" :normalizer="normalizer" placeholder="选择上级机构" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="机构名称" prop="orgName">
              <el-input v-model="form.orgName" placeholder="请输入机构名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="机构代码" prop="orgCode">
              <el-input v-model="form.orgCode" placeholder="请输入机构代码" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="设备ID" prop="eqId">
              <el-input v-model="form.eqId" placeholder="请输入设备ID" />
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import Treeselect from "@riophae/vue-treeselect";
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";

  export default {
    name: "Dept",
    components: { Treeselect },
    data() {
      return {
        // 遮罩层
        loading: true,
        // 显示搜索条件
        showSearch: true,
        // 表格树数据
        dataList: [],
        // 机构树选项
        orgOptions:[],
        // 弹出层标题
        title: "",
        // 是否显示弹出层
        open: false,
        // 是否展开，默认全部展开
        isExpandAll: true,
        // 重新渲染表格状态
        refreshTable: true,
        // 查询参数
        queryParams: {
          orgName: undefined,
        },
        // 表单参数
        form: {},
        // 表单校验
        rules: {
          // parentId: [
          //   { required: true, message: "上级机构不能为空", trigger: "change" }
          // ],
          orgName: [
            { required: true, message: "机构名称不能为空", trigger: "blur" }
          ],
          orgCode: [
            { required: true, message: "机构代码不能为空", trigger: "blur" }
          ],
          eqId: [
            { required: true, message: "设备ID不能为空", trigger: "blur" }
          ],
        }
      };
    },
    created() {
      this.getList();
    },
    methods: {
      /** 查询机构列表 */
      getList() {
        this.loading = true;
        this.$http({
          url: this.$http.adornUrl('/sys/organ/queryOrganList'),
          method: 'get',
          params: this.$http.adornParams({
            'orgName': this.queryParams.orgName,
          })
        }).then(({data}) => {
          if (data && data.code === 0) {
            this.dataList = data.obj
            this.orgOptions = data.obj
          } else {
            this.dataList = []
            this.orgOptions = []
          }
          this.loading = false;
        })

      },
      /** 转换机构数据结构 */
      normalizer(node) {
        if (node.children && !node.children.length) {
          delete node.children;
        }
        return {
          id: node.id,
          label: node.name,
          children: node.children
        };
      },
      // 取消按钮
      cancel() {
        this.open = false;
        this.reset();
      },
      // 表单重置
      reset() {
        this.form = {
          parentId: undefined,
          orgCode: undefined,
          orgName: undefined,
          eqId: undefined,
        };
      },
      /** 搜索按钮操作 */
      handleQuery() {
        this.getList();
      },
      /** 重置按钮操作 */
      resetQuery() {
        this.queryParams.orgName = ''
        this.handleQuery();
      },
      /** 新增按钮操作 */
      handleAdd(row) {
        this.reset();
        this.open = true;
        this.title = "添加机构";
        this.$nextTick(() => {
          this.$refs['form'].resetFields()
          if (row != undefined) {
            this.form.parentId = row.id;
          }
        })
      },
      // /** 展开/折叠操作 */
      // toggleExpandAll() {
      //   this.refreshTable = false;
      //   this.isExpandAll = !this.isExpandAll;
      //   this.$nextTick(() => {
      //     this.refreshTable = true;
      //   });
      // },
      /** 修改按钮操作 */
      handleUpdate(row) {
        this.reset();
        this.$http({
          url: this.$http.adornUrl('/sys/organ/getOrganById'),
          method: 'get',
          params: this.$http.adornParams({
            'orgId': row.id,
          })
        }).then(({data}) => {
          if (data && data.code === 0) {
            this.form = data.organ
            this.title = '修改'
            this.open = true
          } else {
            this.$message.error(data.msg)
          }
        })

      },
      /** 提交按钮 */
      submitForm: function() {
        this.$refs["form"].validate(valid => {
          if (valid) {
            if (this.form.orgId != undefined) {
              this.$http({
                url: this.$http.adornUrl('/sys/organ/updateOrgan'),
                method: 'post',
                data: this.$http.adornData({
                  'orgId': this.form.orgId,
                  'orgCode': this.form.orgCode,
                  'orgName': this.form.orgName,
                  'eqId': this.form.eqId,
                  'parentId': this.form.parentId,
                })
              }).then(({data}) => {
                if (data && data.code === 0) {
                  this.$message.success('修改机构成功！')
                  this.getList()
                  this.open = false;
                } else {
                  this.$message.error(data.msg)
                }
              })
            } else {
              this.$http({
                url: this.$http.adornUrl('/sys/organ/saveOrgan'),
                method: 'post',
                data: this.$http.adornData({
                  'orgCode': this.form.orgCode,
                  'orgName': this.form.orgName,
                  'eqId': this.form.eqId,
                  'parentId': this.form.parentId,
                })
              }).then(({data}) => {
                if (data && data.code === 0) {
                  this.$message.success('添加机构成功！')
                  this.getList()
                  this.open = false;
                } else {
                  this.$message.error(data.msg)
                }
              })
            }
          }
        });
      },
      /** 删除按钮操作 */
      handleDelete(row) {
        this.$confirm('是否确认删除名称为"' + row.name + '"的机构？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$http({
            url: this.$http.adornUrl('/sys/organ/deleteOrgan'),
            method: 'get',
            params: this.$http.adornParams({
              'orgId': row.id,
            })
          }).then(({data}) => {
            if (data && data.code === 0) {
              this.$message({
                message: '操作成功',
                type: 'success',
                duration: 1500,
                onClose: () => {
                  this.getList()
                }
              })
            } else {
              this.$message.error(data.msg)
            }
          })
        }).catch(() => {})




      }
    }
  };
</script>
<style scoped lang="scss">
  // el-table表格对齐
  .sysDictInfoTable /deep/ .el-table__row:not([class*="el-table__row--level-"]) {
    td:first-child {
      padding-left: 18px !important;    //一级数据无Child缩进
    }
  }
  .sysDictInfoTable /deep/  .el-table__placeholder{
    margin-left: 18px;        //子节点无Child缩进
  }
</style>
