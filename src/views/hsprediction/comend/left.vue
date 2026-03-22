<template>
  <div class="page-hs-left moudle_left">
    <div class="first-title">
      <div class="title">滚动预报设置</div>
    </div>
    <div class="yubaosz-form">
      <el-form ref="form" :model="yubaoform" label-width="110px" class="el-row global-form">
        <el-form-item label="方案名称" class="el-col el-col-23">
          <el-input v-model="yubaoform.name"></el-input>
        </el-form-item>
        <el-form-item label="预报模型" class="el-col el-col-23">
          <el-select v-model="yubaoform.ybmx" clearable placeholder="请选择预报模型" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label="预报降雨来源" class="el-col el-col-23">
          <el-radio-group v-model="yubaoform.ybjyly">
            <el-radio :label="1">数值预报</el-radio>
            <el-radio :label="2">短临预报</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="预见期" class="el-col el-col-23">
          <el-radio-group v-model="yubaoform.yjq">
            <el-radio :label="1">1h</el-radio>
            <el-radio :label="3">3h</el-radio>
            <el-radio :label="6">6h</el-radio>
            <el-radio :label="24">24h</el-radio>
            <el-radio :label="72">72h</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="预报流域" class="el-col el-col-23">
          <el-select v-model="yubaoform.ybly" clearable placeholder="请选择预报流域" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label="预报断面" class="el-col el-col-23">
          <el-select v-model="yubaoform.ybdm" clearable placeholder="请选择预报流域" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label="调度规则" class="el-col el-col-23">
          <el-select v-model="yubaoform.ddgz" clearable placeholder="请选择预报流域" style="width:100%">
          </el-select>
        </el-form-item>
        <el-form-item label="预报时段" class="el-col el-col-23">
          <el-date-picker v-model="yubaoform.ybsd" style="width:100%" type="datetimerange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="触发阈值" class="el-col el-col-23">
          <el-radio-group v-model="yubaoform.cfyz">
            <el-radio :label="1">≥流域小雨</el-radio>
            <el-radio :label="2">≥流域中雨</el-radio>
            <el-radio :label="3">≥流域大雨</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="频次设置" class="el-col el-col-23">
          <el-radio-group v-model="yubaoform.pcsz">
            <el-radio :label="1">固定时间触发</el-radio>
            <el-radio :label="2">间隔一定时间触发</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label-width="0" class="el-col el-col-23 pos-foot foot-btn-center">
          <el-button size="mini" type="primary">模型初始化</el-button>
          <el-button size="mini" type="primary">开始计算</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="first-title">
      <div class="title">滚动方案管理</div>
    </div>

    <div class="yubaosz-table">
      <el-table :data="tableData" v-el-table-auto-scroll="autoScrollbar" class="global-table " style="width: 100%;" height="100%">
        <el-table-column type="index" width="55" label="序号" align="center">
        </el-table-column>
        <el-table-column label="方案名称" prop="planname" align="center">
        </el-table-column>
        <el-table-column label="开始时间" prop="actiontime" align="center">
        </el-table-column>
        <el-table-column label="结束时间" prop="endtime" align="center">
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

const yubaoform = ref({
    name: '',
        ybmx: '',
        ybjyly: 1,
        yjq: 1,
        ybly: '',
        ybdm: '',
        ddgz: '',
        ybsd: '',
        cfyz: '',
        pcsz: ''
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
.page-hs-left {
  width: 480px;
  position: absolute;
  left:5px;

  .yubaosz-form {
   
  }

  .yubaosz-table {
    height: 30%;
    img {
      cursor: pointer;
      width: 18px;
      height: 18px;
      margin: 0 5px;
    }
  }
}
</style>
