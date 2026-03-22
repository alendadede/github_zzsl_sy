<template>

    <div class="comend_warp">
        <div class="comend_warp_top">
            <el-select v-model="selectvalue" placeholder="Select" size="small" style="width: 240px">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
            <div style="margin-left: 20px;">
                <el-button type="primary" size="small">搜索</el-button>
                <el-button size="small">重置</el-button>
            </div>

        </div>

        <div class="comend_warp_bottom">

            <div class="comend_warp_bottom_left">
                <bar :chartData="chartData"  v-if="chartData"/>
            </div>

            <div class="comend_warp_bottom_right">
                <el-table :data="tabledata" height="100%" empty-text="暂无数据">
                    <el-table-column v-for="(item, index) in tableHeaderList" :key="index" :prop="item.prop"
                        :label="item.label" align="center" show-overflow-tooltip>
                    </el-table-column>
                </el-table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import * as echarts from "echarts";
import bar from "@/components/echarts/bar.vue";
import yuqindata from '../../../../../public/data/json/yuqing.json'
const selectvalue = ref('24')
let csoption = {
    tooltip: {
        trigger: 'axis'
    },
    legend: {
        data: [],
        textStyle: {
            fontSize: 12,
            color: 'rgb(0,253,255,0.6)'
        },
        bottom: '4%'
    },
    grid: {
        top: '30%',
        left: '4%',
        right: '4%',
        bottom: '15%',
        containLabel: true
    },
    xAxis: {
        type: 'category',
        boundaryGap: false,
        data: [],
        axisLabel: {
            textStyle: {
                color: 'rgb(255,255,255)'
            },
            formatter: function(params) {
                return params.split(' ')[0] + '\n' + params.split(' ')[1]
            }
        },
        splitLine: {
            show:true,
            lineStyle: {
                color: 'rgb(255,255,255,0.4)'
            }
        },
        axisLine: {
            lineStyle: {
                color: 'rgb(255,255,255)'
            }
        }
    },
    yAxis: [{
        name: '入库流量(m?/s)',
        type: 'value',
        axisLabel: {
            formatter: '{value}',
            textStyle: {
                color: 'rgb(255,255,255)'
            }
        },
        splitLine: {
            lineStyle: {
                color: 'rgb(255,255,255,0.4)'
            }
        },
        axisLine: {
            lineStyle: {
                color: 'rgb(255,255,255)'
            }
        }
    },{
        name: '水位(m)',
        type: 'value',
        axisLabel: {
            show:true,
            formatter: '{value}',
            textStyle: {
                color: 'rgb(255,255,255)'
            }
        },
        splitLine: {
            show:false,
        },
        axisLine: {
            lineStyle: {
                color: 'rgb(255,255,255)'
            }
        }
    }],
    series: []
}
const chartData = ref(null)
const options = ref([
    {
        value: "24",
        label: "最近24小时"
    },
    {
        value: "48",
        label: "最近48小时"
    },
    {
        value: "72",
        label: "最近72小时"
    }
])

const tableHeaderList = ref([
    {
        label: '时间',
        prop: 'time'
    }, {
        label: '水位(m)',
        prop: 'sumVal'
    }, {
        label: '入库流量(m3/s)',
        prop: 'dwz'
    }, {
        label: '入库流量(m3/s)',
        prop: 'val'
    }
])
// ["", '', '', '', '09-23 22:00', '09-23 23:00', '', '09-24 01:00', '09-24 02:00', '09-24 03:00']
const tabledata = ref(yuqindata)
const creatEcharts = ()=>{
    let xdata = []
    let  names = [ '入库流量(m?/s)','水位(m)']
    let swdata = []
    let rkdata = []
    let serverdata = []
    var color = ['rgba(23, 255, 243', 'rgba(255,100,97']
    yuqindata.forEach((item)=>{
        xdata.push(item.time)
        swdata.push(item.sumVal)
        rkdata.push(item.val)
    })

    names.forEach((row,index)=>{
        let lineYData = rkdata
        if(row == '水位(m)'){
            lineYData = swdata
        }
         var data = {
        name: row,
        type: 'line',
        yAxisIndex: index,//使用相对的y轴
        color: color[index] + ')',
        smooth: true,
        areaStyle: {
            normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: color[index] + ', 0.3)'
                }, {
                    offset: 0.8,
                    color: color[index] + ', 0)'
                }], false),
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowBlur: 10
            }
        },
        symbol: 'circle',
        symbolSize: 5,
        data: lineYData
    }

    serverdata.push(data)
    })
    csoption.xAxis.data = xdata
    csoption.legend.data = names
    csoption.series = serverdata
    chartData.value = csoption
}
onMounted(() => {
    creatEcharts()
    console.log(yuqindata, 'yuqindatayuqindata')
})
</script>


<style lang="less" scoped>
.comend_warp {
    height: 100%;
    width: 100%;
    margin-top: 10px;
}

.comend_warp_top {
    display: flex;
}

.comend_warp_bottom {
    height: calc(100% - 50px);
    width: 100%;
    display: flex;
    justify-content: space-between;

    .comend_warp_bottom_left {
        width: 45%;
        height: 100%;
    }

    .comend_warp_bottom_right {
        width: 50%;
        height: 100%;

          ::v-deep(.el-table--enable-row-hover .el-table__body tr:hover>td.el-table__cell) {
            background-color: transparent;
        }

        ::v-deep(.el-table) {
            background-color: transparent;

            th.el-table__cell,
            tr {
                background-color: transparent;
                color: #fff;
            }


            th.el-table__cell {
                background-color: #062C46;
            }
        }
    }
}
</style>