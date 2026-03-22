<template>
  <div class="page-left moudle_left">
    <div class="first-title">
      <div class="title">预演方案列表</div>
    </div>
    <div class="search-form">
      <el-form ref="form" label-position="left" :model="form" label-width="90px" class="el-row global-form">
        <el-form-item label="预案位置" class="el-col el-col-23">
          <el-radio-group v-model="form.resource">
            <el-radio label="库区"></el-radio>
            <el-radio label="上游"></el-radio>
            <el-radio label="下游"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="预案类别" class="el-col el-col-23">
          <el-radio-group v-model="form.risk">
            <el-radio label="调度规程"></el-radio>
            <el-radio label="预演预案"></el-radio>
            <el-radio label="应急预案"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="结构话预案">
          <el-radio-group v-model="form.name">
            <el-radio label="否"></el-radio>
            <el-radio label="是"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="方案名称">
          <el-input style="width:100%" v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label-width="0" class="el-col el-col-23 foot-btn-center">
          <el-button size="mini" type="primary">重置</el-button>
          <el-button size="mini" type="primary">查询</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="second-title">方案列表
      <div class="bg"></div>
    </div>
    <div class="jiangshui-table">
      <el-table :data="tableData" class="global-table">
        <el-table-column type="index" width="55" label="序号" align="center">
        </el-table-column>
        <el-table-column label="预案名称" width="" prop="name" align="center">
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template slot-scope="scope">
            <!-- <el-button size="mini" type="primary">查看</el-button> -->
            <img @click="viewPdf" src="@/assets/image/global/查看.png" alt="">
            <img src="@/assets/image/global/编辑.png" alt="">
            <img src="@/assets/image/global/删除.png" alt="">
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const form = ref({
    name:"",
    resource:"",
    risk:""
})
const tableData= ref( [
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
        { name: '株洲市前坪水库2024年防汛抢险应急预案' },
      ])

</script>

<style lang="less" scoped>
.page-left {
  color: #f5f9ff;
  width: 480px;
  position: absolute;
  left: 5px;


  .global-table ::v-deep .el-table__body tr td {
    border-bottom: 1px solid rgba(50, 76, 97, 0.8) !important;

    .cell {
      border: none;
    }

    img {
      cursor: pointer;
      width: 18px;
      height: 18px;
      margin-right: 10px;
    }
  }
}
</style>