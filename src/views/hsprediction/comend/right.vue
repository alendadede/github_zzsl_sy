<template>
  <div class="page-hs-right moudle_right">
    <div class="first-title">
      <div class="title">自定义预报设置</div>
    </div>
    <div class="zdysz-form">
      <el-form ref="form" :model="zdyform" label-width="140px" class="el-row global-form">
        <el-form-item label="方案名称" class="el-col el-col-23">
          <el-input v-model="zdyform.name"></el-input>
        </el-form-item>
        <el-form-item label="预报模型" class="el-col el-col-23">
          <el-select v-model="zdyform.ybmx" clearable placeholder="请选择预报模型" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label="设计暴雨重现期" class="el-col el-col-23">
          <el-input v-model="zdyform.bycxq" placeholder="请输入暴雨重现期"> </el-input>
        </el-form-item>
        <el-form-item label="设计暴雨历时" class="el-col el-col-23">
          <el-input v-model="zdyform.byls" placeholder="请输入暴雨历时"> </el-input>
        </el-form-item>
        <el-form-item label="预报流域" class="el-col el-col-23">
          <el-input v-model="zdyform.ybly" placeholder="请输入预报流域"> </el-input>
        </el-form-item>
        <el-form-item label="预报断面" class="el-col el-col-23">
          <el-select v-model="zdyform.ybdm" clearable placeholder="请选择预报断面" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label="调度规则" class="el-col el-col-23">
          <el-select v-model="zdyform.ddgz" clearable placeholder="请选择调度规则" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label="预见期" class="el-col el-col-23">
          <el-radio-group v-model="zdyform.yjq">
            <el-radio :label="1">1h</el-radio>
            <el-radio :label="3">3h</el-radio>
            <el-radio :label="6">6h</el-radio>
            <el-radio :label="24">24h</el-radio>
            <el-radio :label="72">72h</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="参数是否重新率定" class="el-col el-col-23">
          <el-radio-group v-model="zdyform.cxld">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="2">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="参数是否自动率定" class="el-col el-col-23">
          <el-radio-group v-model="zdyform.zdld">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="2">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="自动率定方法" class="el-col el-col-23">
          <el-select v-model="zdyform.zdldff" clearable placeholder="请选择率定方法" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label-width="0" class="el-col el-col-23 pos-foot foot-btn-center">
          <el-button size="mini" type="primary">模型初始化</el-button>
          <el-button size="mini" type="primary">开始计算</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="first-title">
      <div class="title">自定义方案管理</div>
    </div>

    <div class="zdysz-table">
      <el-table :data="tableData" v-el-table-auto-scroll="autoScrollbar" class="global-table " style="width: 100%;" height="100%">
        <el-table-column type="index" width="55" label="序号" align="center">
        </el-table-column>
        <el-table-column label="方案名称" prop="planname" align="center">
        </el-table-column>
        <el-table-column label="方案新建时间" prop="actiontime" align="center">
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template slot-scope="scope">
            <img src="@/assets/image/global/zanting.png" alt="">
            <img src="@/assets/image/global/删除.png" alt="">
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import charts from '@/components/echarts/index.vue'
import alldata from '../../../../public/data/prediction/left.json'

const zdyform = ref({
   name: '',
        ybmx: '',
        bycxq: '',
        byls: '',
        ybly: '',
        ybdm: '',
        ddgz: '',
        yjq: 1,
        cxld: 1,
        cxld: 1,
        zdldff: ''
})

const tableData = ref([])
const initfun = ()=>{
     tableData.value = alldata.data.tableData
}
onMounted(()=>{
    initfun()
})
</script>


<style lang="less">
.page-hs-right {
  width: 480px;
  position: absolute;
  right: 5px;
  .zdysz-table {
     height: 25%;
    img {
      cursor: pointer;
      width: 18px;
      height: 18px;
      margin: 0 5px;
    }
  }
}
</style>