<template>
    <div class="page-left  moudle_left">
        <div class="first-title">
            <div class="title">降雨预报</div>
        </div>
        <div class="yubao-form">
            <el-form ref="form" :model="jiangyuform" label-width="100px" class="el-row global-form">
                <el-form-item label="数据来源" class="el-col el-col-23">
                    <el-radio-group v-model="jiangyuform.sjly">
                        <el-radio :label="1">按区域统计</el-radio>
                        <el-radio :label="2">按小流域统计</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="选择区域" class="el-col el-col-23">
                    <el-select v-model="jiangyuform.xzqy" clearable placeholder="请选择行政区" style="width:100%">
                        <el-option v-for="(option, i) in aeraList" :key="i" :label="option" :value="option"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="选择时间" class="el-col el-col-23">
                    <el-select v-model="jiangyuform.xzsj" clearable placeholder="请选择时间" style="width:100%">
                        <el-option v-for="(option, i) in timeList" :key="i" :label="option.label"
                            :value="option.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="预报来源" class="el-col el-col-23">
                    <el-radio-group v-model="jiangyuform.ybly">
                        <el-radio :label="1">短临预报</el-radio>
                        <el-radio :label="2">数值预报</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label-width="0" class="el-col el-col-23 pos-foot foot-btn-center">
                    <el-button size="mini" @click="subInfo" type="primary">查询</el-button>
                    <el-button @click="showPdf" size="mini" type="primary">降雨简报</el-button>
                    <!-- <el-button size="mini" type="primary">生成专题图</el-button> -->
                </el-form-item>
            </el-form>
            <div class="history-rain">历史相似暴雨
                <el-switch v-model="historyStatus">
                </el-switch>
            </div>
        </div>

        <div class="second-title">24h降水量
            <div class="bg"></div>
        </div>

        <div class="jiangshui-chart">
            <charts :chartData="jiangshuiChartData" v-if="jiangshuiChartData"></charts>
        </div>

        <div class="second-title">区域未来降水趋势
            <div class="bg"></div>
        </div>

        <div class="jiangshui-table">
            <el-table :data="tableData" class="global-table" style="width: 100%;" height="100%"
                v-el-table-auto-scroll="autoScrollbar">
                <el-table-column type="index" width="55" label="序号" align="center">
                </el-table-column>
                <el-table-column label="区域" width="" prop="name" align="center">
                </el-table-column>
                <el-table-column label="未来3h(mm)" prop="3h" align="center">
                </el-table-column>
                <el-table-column label="未来6h(mm)" prop="6h" align="center">
                </el-table-column>
                <el-table-column label="未来12h(mm)" prop="12h" align="center">
                </el-table-column>
                <el-table-column label="未来24h(mm)" prop="24h" align="center">
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import charts from '@/components/echarts/index.vue'
import predictionleftjson from '../../../../public/data/prediction/left.json'
import jiangshuiEchart from '../js/jiangshui'
const jiangshuiChartData = ref(null)
const aeraList = ref(['白石港及上游', '枫溪港及上游', '芦淞区', '渌水下游段'])
const timeList = ref([
    { label: '未来3h', value: 3 },
    { label: '未来6h', value: 6 },
    { label: '未来12h', value: 12 },
    { label: '未来24h', value: 24 },
])
const tableData = ref([])
const jiangyuform = ref({
    sjly: 1,
    xzqy: '',
    xzsj: '',
    ybly: 1
})
const historyStatus = ref(false)
let jsonInfo = null

const initData = async () => {
    const res = predictionleftjson
    jsonInfo = res.data
    //获取echart的配置
    jiangshuiChartData.value = jiangshuiEchart(res.data.jiangshuiChart, { xzqy: '白石港及上游' })

    tableData.value = res.data.tableData
}
const subInfo = () => {
    jiangshuiChartData.value = jiangshuiEchart(jsonInfo.jiangshuiChart, jiangyuform.value)
}

const showPdf = () => {
    window.open('data/prediction/雨情报告.pdf')
}
onMounted(() => {
    initData()
})
</script>



<style lang="less">
.page-left {
    width: 480px;
    position: absolute;
    left: 5px;

    .yubao-form {}

    .jiangshui-chart {
        height: 225px;
    }

    .jiangshui-table {
        height: 29%;
    }

    .history-rain {
        color: #fff;
        font-size: 14px;
        margin-left: 33px;
    }
}
</style>