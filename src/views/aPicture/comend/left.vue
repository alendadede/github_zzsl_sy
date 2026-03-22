<template>
    <div class="picture-left moudle_left">
        <div class="first-title">
            <div class="title">实时降水量</div>
        </div>

        <div class="jiangshui-chart chart_divs">
            <charts :chartData="defaultSsjslChartData" @chartsClick="chartsClickPre"
                v-if="type === 'default' && defaultSsjslChartData"></charts>
        </div>

        <div class="first-title">
            <div class="title">气象降雨预报</div>
        </div>

        <div class="weather-jiangyu chart_divs">
            <div class="item" v-for="(option, i) in weatherList" :key="i">
                <div class="day">{{ option.day }}</div>
                <img :src="`/weather/${option.value}.png`" alt="">
                <div class="weather">{{ option.value }}</div>
            </div>
        </div>


        <div class="first-title">
            <div v-if="type == 'p5'" class="title">湘江水位流量关系图</div>
            <div v-else class="title">河道水情</div>
        </div>

        <div class="hedao-chart chart_divs">
            <!-- default状态 -->
            <charts :chartData="defaultHdsqChartData" @chartsClick="chartsClickRiver"
                v-if="type === 'default' && defaultHdsqChartData">
            </charts>

        </div>


    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import charts from '@/components/echarts/index.vue'
import defaultData from '../../../../public/data/一张图/default.json'
import allData1 from '../../../../public/data/一张图/bsg.json'
import jiangshuiEchart from '../js/jiangshui.js'
import hedaoEchart from '../js/hedao.js'
import { getRealTimePrecipitationData } from '@/api/yw.js'
const props = defineProps({
    type: {
        type: String,
    },
    contrastIndex: {
        type: Number,
        default: 0
    }
});
const defaultHdsqChartData = ref(null)
const defaultSsjslChartData = ref(null)
const weatherList = ref([{
    day: '07/06',
    value: '晴'
},
{
    day: '07/07',
    value: '中雨'
},
{
    day: '07/08',
    value: '暴雨'
},
{
    day: '07/09',
    value: '暴雨'
},
{
    day: '07/10',
    value: '中雨'
},
{
    day: '07/11',
    value: '中雨'
},
{
    day: '07/12',
    value: '多云'
}])

const defaultChartData = ref(null)
const allData = ref(null)



const getDefaultData = async () => {
    let res = defaultData
    defaultChartData.value = res.data
    // defaultSsjslChartData.value = jiangshuiEchart(res.data.ssjslChart, '降水量')

    // todo: 缺选择地区逻辑、查询时间范围逻辑
    // 查询实时降水量数据
    const data = {
        "areaCode":"4302",
        "startTime":"2026-03-17 08:00:00",
        "endTime":"2026-03-17 16:00:00"
    }
    getRealTimePrecipitationData(data)
        .then(rlt => {
            console.log('rlt', rlt)
            if (Array.isArray(rlt?.rainData)) {
                const tempData = rlt.rainData.map(item => {
                    return {
                        name: item.stationName,
                        value: item.rainfallValue
                    }
                })
                console.log('tempData', tempData)
                defaultSsjslChartData.value = jiangshuiEchart(tempData, '降水量')
            }
        })
        .catch(() => {})
    defaultHdsqChartData.value = hedaoEchart(res.data.hdsqChart, ['实时水位', '警戒水位', '保证水位'])
}


// 统计图返回的触发事件
const chartsClickPre = () => {

}

const chartsClickRiver = () => {

}
onMounted(() => {
    getDefaultData()
})
</script>


<style lang="less">
.picture-left {
    pointer-events: all;
    width: 480px;
    position: absolute;
    left: 5px;

    .weather-jiangyu {
        height: 180px;
        width: 400px;
        margin: 20px 0 0 30px;
        display: flex;
        justify-content: space-between;
        color: #fff;
        font-weight: 700;

        .item {
            height: 170px;

            // background: url("@/assets/image/weather/default.png") no-repeat;
            // background-size: 100% 100%;
            .day {
                margin-top: 25px;
                word-wrap: break-word;
                width: 50px;
                text-align: center;
            }

            img {
                margin: 20px 10px;
                height: 30px;
                width: 30px;
            }

            .weather {
                width: 50px;
                text-align: center;
            }
        }
    }

    .chart_divs {
        height: calc(33% - 3.5rem);
    }

    .xq {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;

        .item {
            width: 220px;
            height: 70px;
            background-color: red;
            font-size: 20px;
            font-weight: 700;
            color: #fff;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            background: url("@/assets/image/home/info-bg2.png") no-repeat;
            background-size: 100% 100%;
            margin-bottom: 5px;

            .name {}

            .value {
                color: orange;
            }
        }
    }
}
</style>