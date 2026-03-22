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
                <bar :chartData="chartData" />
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
const selectvalue = ref('24')
const chartData = ref({
    title: {
        text: '',
        x: 'center',
        y: 0,
        textStyle: {
            color: '#B4B4B4',
            fontSize: 16,
            fontWeight: 'normal'
        }
    },
    tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0,0,0,0.6)',
        // formatter:"{b}:{c}"

    },
    legend: {
        // 修改legend的高度宽度
        itemHeight: 5,
        itemWidth: 24,
        data: [{
            name: '累计降水量',
            icon: 'rect' // legend的icon
        },
        {
            name: '雨量',
            icon: 'rect'
        },

        ],
        textStyle: {
            color: '#fff'
        },
        top: '7%',
        // 选择关闭的legend
    },
    grid: {
        left: '8%',
        width: '80%%',
        top: '18%',
        bottom: '10%'
    },
    xAxis: [{
        // type:'category',
        data: ["09-23 18:00", '09-23 19:00', '09-23 20:00', '09-23 21:00', '09-23 22:00', '09-23 23:00', '09-24 00:00', '09-24 01:00', '09-24 02:00', '09-24 03:00'],
        boundaryGap: true,
        axisLine: {
            lineStyle: {
                color: '#B4B4B4'
            }
        },
        axisTick: {
            show: false
        }
    }],
    yAxis: [{
        name: '雨量(mm）',
        // type: 'category',
        nameTextStyle: {
            padding: [3, 4, 10, 6],
            color: '#fff', // 字体颜色
            fontSize: 14,   // 字体大小
            fontWeight: 'bold', // 字体加粗
            // 可以设置更多样式，如字体样式等
        },
        nameLocation: 'middle',

        splitLine: {
            show: true,
            lineStyle: {
                type: 'dashed',
                color: '#eee'
            }
        },
        axisLine: {
            show: false
        },
        axisTick: {
            show: false
        },
        axisLabel: {
            textStyle: {
                color: '#fff'
            },
            formatter: '{value} '
        }
    },
    {
        name: '累计降水量(mm)',
        nameLocation: 'middle',
        nameTextStyle: {
            color: '#fff', // 字体颜色
            fontSize: 14,   // 字体大小
            fontWeight: 'bold', // 字体加粗
            padding: [13, 14, 20, 6],
            // 可以设置更多样式，如字体样式等
        },
        splitLine: {
            show: false
        },
        axisLine: {
            show: false
        },
        axisTick: {
            show: false
        },
        axisLabel: {
            textStyle: {
                color: '#fff'
            },
            formatter: '{value} '
        }
    }
    ],
    series: [{
        name: '累计降水量',
        type: 'line',
        smooth: true,
        showSymbol: true,
        // 矢量画五角星
        // symbol: 'path://M150 0 L80 175 L250 75 L50 75 L220 175 Z',
        symbolSize: 3,
        yAxisIndex: 0,
        itemStyle: {
            normal: {
                color: '#FF8000'
            }
        },
        // data中可以使用对象，value代表相应的值，另外可加入自定义的属性
        data: [{
            value: 0,
            stationName: "s1"
        }, {
            value: 0,
            stationName: "s2"
        }, {
            value: 4,
            stationName: "s3"
        }, {
            value: 3,
            stationName: "s4"
        }, {
            value: 1,
            stationName: "s5"
        }, {
            value: 0,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }]
    },

    {
        name: '雨量',
        type: 'bar',
        barWidth: 10,
        yAxisIndex: 1,
        itemStyle: {
            normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: 'rgba(26,206,242,0.8)'
                },
                {
                    offset: 1,
                    color: 'rgba(9,221,241,0.9)'
                }
                ]),
                //柱状图圆角
                barBorderRadius: [30, 30, 0, 0],
            }
        },

        data: [{
            value: 0,
            stationName: "s1"
        }, {
            value: 0,
            stationName: "s2"
        }, {
            value: 0,
            stationName: "s3"
        }, {
            value: 3,
            stationName: "s4"
        }, {
            value: 2,
            stationName: "s5"
        }, {
            value: 1,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }, {
            value: 0,
            stationName: "s6"
        }]
    }
    ]
})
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
        prop: 'a'
    }, {
        label: '降水量(mm)',
        prop: 'w'
    }, {
        label: '累计降水量(mm)',
        prop: 'v'
    }
])
// ["", '', '', '', '09-23 22:00', '09-23 23:00', '', '09-24 01:00', '09-24 02:00', '09-24 03:00']
const tabledata = ref([
    {
        a: "09-23 18:00",
        w: "0",
        v: "0"
    },
    {
        a: "09-23 19:00",
        w: "0",
        v: "0"
    },
    {
        a: "09-23 20:00",
        w: "4",
        v: "0"
    },
    {
        a: "09-23 21:00",
        w: "3",
        v: "3"
    },
    {
        a: "09-23 22:00",
        w: "1",
        v: "2"
    },
    {
        a: "09-23 23:00",
        w: "0",
        v: "1"
    },
    {
        a: "09-24 00:00",
        w: "0",
        v: "0"
    },
    {
        a: "09-24 01:00",
        w: "0",
        v: "0"
    },
    {
        a: "09-24 02:00",
        w: "0",
        v: "0"
    },
    {
        a: "09-24 03:00",
        w: "0",
        v: "0"
    }
])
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

    .comend_warp_bottom_left {
        width: 60%;
        height: 100%;
    }

    .comend_warp_bottom_right {
        width: 40%;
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