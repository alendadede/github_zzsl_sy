<template>
    <div class="page-right  moudle_right">
        <div class="first-title">
            <div class="title">预案统计</div>
        </div>
        <div class="info-chart">
            <charts :chartData="chartData" v-if="chartData"></charts>
            <div class="subtitle">
                <div class="name">
                    预案类别
                </div>
                <div class="info">(个)</div>
            </div>

        </div>
        <div class="first-title">
            <div class="title">防汛物资</div>
        </div>
        <div class="info-chart-bar">
            <charts :chartData="chartDataBar" v-if="chartDataBar"></charts>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";

import * as echarts from "echarts";
import charts from '@/components/echarts/index.vue'
const chartData = ref(null)
const chartDataBar = ref(null)


const initData = async () => {

    getEchartsOption([
        {
          "name": "水库预警",
          "value": 1,
          "itemStyle": {
            "color": "#FF504E"
          }
        },
        {
          "name": "河段预警",
          "value": 3,
          "itemStyle": {
            "color": "#FF8F15"
          }
        },
        {
          "name": "蓄滞行洪区预警",
          "value": 4,
          "itemStyle": {
            "color": "#FFCC2A"
          }
        },
        {
          "name": "山洪易发区预警",
          "value": 8,
          "itemStyle": {
            "color": "#84FFB1"
          }
        }
      ])
    getEchartsOptionBar()
}
const array2obj = (array, key) => {
    var resObj = {}
    for (var i = 0; i < array.length; i++) {
        resObj[array[i][key]] = array[i]
    }
    return resObj
}

const getEchartsOption = (data) => {
    if (!data) {
        return {}
    }
    let xData = []
    let seriesData = []
    let objData = array2obj(data, 'name')
    data.forEach(element => {
        xData.push(element.name)
        seriesData.push(element.value)
    });

    chartData.value = {
        title: {
            text: '17',
            // subtext: '预警信息\n(条)',
            // subtext: '{title|预警信息\n(条)}',
            textStyle: {
                color: '#f2f2f2',
                fontSize: 26,
                align: 'center'
            },

            x: '26%',
            y: '40%',

        },
        legend: {
            // orient 设置布局方式，默认水平布局，可选值：'horizontal'（水平） | 'vertical'（垂直）
            orient: 'vertical',
            // x 设置水平安放位置，默认全图居中，可选值：'center' | 'left' | 'right' | {number}（x坐标，单位px）
            left: 250,
            // y 设置垂直安放位置，默认全图顶端，可选值：'top' | 'bottom' | 'center' | {number}（y坐标，单位px）
            y: 'center',
            itemWidth: 24,   // 设置图例图形的宽
            itemHeight: 18,  // 设置图例图形的高
            textStyle: {
                color: '#FFF'  // 图例文字颜色
            },
            // itemGap设置各个item之间的间隔，单位px，默认为10，横向布局时为水平间隔，纵向布局时为纵向间隔
            itemGap: 30,
            formatter: function (name) {
                console.log(objData[name])
                // return 1
                return `{title|${name}}{percent|${objData[name].value}}`
            },
            textStyle: {
                rich: {
                    title: {
                        fontSize: 14,
                        fontWeight: 400,
                        color: '#fff'
                    },
                    percent: {
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 600,
                        // fontFamily: 'HuaKang',
                        padding: [0, 10, 0, 0]
                    }
                }
            },
            data: xData
        },

        series: [{
            name: '总考生数量',
            type: 'pie',
            itemStyle: {
                normal: {
                    borderWidth: 5,
                    borderColor: "transparent"
                }
            },
            center: ['30%', '50%'],
            radius: ['38%', '50%'],
            hoverAnimation: false,
            color: ['#c487ee', '#deb140', '#49dff0', '#034079', '#6f81da', '#00ffb4'],
            label: {
                normal: {
                    show: false
                },
            },
            labelLine: {
                normal: {
                    show: false,
                }
            },
            data: data
        }]
    }
}

const getEchartsOptionBar = ()=>{
    chartDataBar.value = {
        grid: {
          top: 0
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'none'
          },

        },
        backgroundColor: 'transparent',
        xAxis: {
          // show: false,
          type: 'value',
          axisLabel: {
            textStyle: {
              color: '#fff',
              fontSize: 14
            },
          },
        },
        yAxis: [{
          type: 'category',
          inverse: true,
          axisLabel: {
            show: true,
            textStyle: {
              color: '#fff',
              fontSize: 14
            },
          },
          splitLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          axisLine: {
            show: false
          },
          data: ['编织袋', '雨伞', '照明设备', '雨衣', '胶靴', '铁锹', '帐篷', '铲车', '发电机', '洋稿', '铅铁丝', '救生衣', '皮裤', '发电机组', '机动船', '救生圈']
        }],
        series: [{
          name: '金额',
          type: 'bar',
          zlevel: 1,
          itemStyle: {
            normal: {
              barBorderRadius: 0,
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
                offset: 0,
                color: 'rgba(0, 91, 156, 0.83)'
              }, {
                offset: 1,
                color: 'rgba(81, 182, 255, 1)'
              }]),
            },
          },
          barWidth: 15,
          data: [198, 398, 300, 215, 380, 485, 100, 225, 415, 80, 100, 30, 180, 240, 80, 460]
        }
        ]
      }
    }

onMounted(() => {
    initData()
})
</script>

<style lang="less" scoped>
.page-right {
    color: #f5f9ff;
    width: 480px;
    position: absolute;
    right: 5px;

    .info-chart {
        position: relative;
        height: 330px;

        .subtitle {
            position: absolute;
            left: 22.2%;
            top: 50%;
            display: flex;
            flex-direction: column;
            align-items: center;

            .name {
                font-family: MicrosoftYaHei;
                font-size: 18px;
                color: #ffffff;
                font-style: normal;
            }

            .info {
                font-family: MicrosoftYaHei;
                font-size: 16px;
                color: #ffffff;
                font-style: normal;
            }
        }
    }

    .info-chart-bar {
        height: 580px;
    }
}
</style>