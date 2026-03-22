<template>
    <div class="picture-right moudle_right">
        <div class="moudle_right_divs">
            <div class="first-title">
                <div v-if="type == 'p5'" class="title">{{ contrastIndex === 0 ? '白石港闸前水位流量关系曲线' : '白石港水位流量关系曲线' }}
                </div>
                <div v-else class="title">水库水情</div>
            </div>

            <div class="echarts_divs">
                <charts :chartData="defaultSksqChartData" @chartsClick="chartsClick"
                    v-if="type === 'default' && defaultSksqChartData"></charts>
            </div>
        </div>

        <div class="moudle_right_divs">
            <div class="first-title">
                <div class="title">堤坝工情</div>
            </div>

            <div class="diba-div no-scrollbar">
                <div class="item" v-for="item in dibaTableData" :key="item.name">
                    <div class="name">{{ item.name }}</div>
                    <div class="info">
                        <div>
                            <div>位移(mm)</div>
                            <div>{{ item.xbwy }}</div>
                        </div>
                        <div>
                            <div>渗压(m)</div>
                            <div :class="item.slylsw > 20 ? 'info-orange' : ''">{{ item.slylsw }}</div>
                        </div>
                        <div>
                            <div>时间</div>
                            <div>{{ item.sj }}</div>
                        </div>
                    </div>

                </div>
            </div>
        </div>


        <div class="moudle_right_divs" v-if="type != 'p4' && type != 'p5'">
            <div class="first-title mark-title">
                <div class="title">设备在线率</div>
                <div @click="handlerMoreDevice" class="title-more">更多</div>
            </div>

            <div class="sbzxl-div no-scrollbar">
          
                <div class="name">监测设备</div>
                <div class="cont">
                    <div class="item">
                        <div class="top">
                            <div class="device-name">流量站(2)</div>
                            <div class="rate">100%</div>
                        </div>

                        <div class="device">
                            <div class="device-item">
                                <span>在线</span>
                                <span>2</span>
                            </div>
                            <div class="device-item">
                                <span>离线</span>
                                <span>0</span>
                            </div>
                        </div>
                    </div>


                    <div class="item">
                        <div class="top">
                            <div class="device-name">水文站(17个)</div>
                            <div class="rate">100%</div>
                        </div>
                        <div class="device">
                            <div class="device-item">
                                <span>在线</span>
                                <span>17</span>
                            </div>
                            <div class="device-item">
                                <span>离线</span>
                                <span>0</span>
                            </div>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="device-name">水位站(112个)</div>
                            <div class="rate">100%</div>
                        </div>
                        <div class="device">
                            <div class="device-item">
                                <span>在线</span>
                                <span>112</span>
                            </div>
                            <div class="device-item">
                                <span>离线</span>
                                <span>0</span>
                            </div>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="device-name">雨量站(231个)</div>
                            <div class="rate">100%</div>
                        </div>
                        <div class="device">
                            <div class="device-item">
                                <span>在线</span>
                                <span>231</span>
                            </div>
                            <div class="device-item">
                                <span>离线</span>
                                <span>0</span>
                            </div>
                        </div>
                    </div>
                    <div class="item">
                        <div class="top">
                            <div class="device-name">视频站(58个)</div>
                            <div class="rate">100%</div>
                        </div>
                        <div class="device">
                            <div class="device-item">
                                <span>在线</span>
                                <span>58</span>
                            </div>
                            <div class="device-item">
                                <span>离线</span>
                                <span>0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import charts from '@/components/echarts/index.vue'
import defaultData from '../../../../public/data/一张图/default.json'
import shuikuEchart from '../js/shuiku.js'
const props = defineProps({
    type: {
        type: String,
    },
    contrastIndex: {
        type: Number,
        default: 0
    }
});
const defaultSksqChartData = ref(null)
const dibaTableData = ref([
    {
        "name": "白石港大堤",
        "xbwy": 18.9,
        "slylsw": "24.6",
        "sj": "2019-07-15"
    },
    {
        "name": "白石港闸左堤",
        "xbwy": 12.3,
        "slylsw": "22.8",
        "sj": "2019-07-15"
    },
    {
        "name": "湘江大堤",
        "xbwy": 2.55,
        "slylsw": "28.9",
        "sj": "2019-07-15"
    }
])
const chartsClick = () => {

}

const getDefaultData = async () => {
    let res = defaultData
    defaultSksqChartData.value = shuikuEchart(res.data.sksqChart, ['水库水位', '实时蓄水量', '剩余调洪库容'])

}

onMounted(() => {
    getDefaultData()
})
</script>


<style lang="less">
.picture-right {
    pointer-events: all;
    width: 480px;
    position: absolute;
    right: 5px;

    .mark-title {
        position: relative;

        .title-more {
            cursor: pointer;
            position: absolute;
            right: 0px;
            top: 5px;
            // width: 60px;
            height: 30px;
            line-height: 30px;
            // background-color: red;
            color: #fff;
            font-size: 16px;
        }
    }

    .moudle_right_divs {
        height: 33.3%;
    }

    .echarts_divs {
        height: calc(100% - 3.5rem);
    }

    .shuiku-chart {
        height: 320px;
    }

    .diba-table {
        height: 270px;
    }

    .diba-div {
        height: 240px;
        overflow-y: auto;

        .item {
            margin-bottom: 10px;

            .name {
                padding-left: 20px;
                margin-bottom: 10px;
                font-family: MicrosoftYaHeiSemibold;
                font-size: 18px;
                color: #ffffff;
                font-style: normal;
                position: relative;

                &::before {
                    content: "";
                    display: inline-block;
                    position: absolute;
                    top: 8px;
                    left: 0;
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background: linear-gradient(180deg, #abffc4 0%, #09a428 100%);
                }
            }

            .info {
                display: flex;
                justify-content: space-between;
                padding: 0 15px;

                .info-orange {
                    color: orange;
                }

                &>div {
                    width: 120px;
                    height: 60px;
                    border-radius: 5px;
                    background: url("@/assets/image/home/info-bg.png") no-repeat;
                    background-size: 100% 100%;
                    font-family: DINCond, DINCond;
                    font-weight: 900;
                    font-size: 16px;
                    color: rgba(255, 255, 255, 1);
                    text-align: center;
                    font-style: normal;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }
            }
        }
    }

    .fhgzbg-div {
        height: 240px;
        overflow-y: auto;

        .item {
            margin-bottom: 10px;

            .name {
                padding-left: 20px;
                margin-bottom: 10px;
                font-family: MicrosoftYaHeiSemibold;
                font-size: 18px;
                color: #ffffff;
                font-style: normal;
                position: relative;

                &::before {
                    content: "";
                    display: inline-block;
                    position: absolute;
                    top: 8px;
                    left: 0;
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background: linear-gradient(180deg, #abffc4 0%, #09a428 100%);
                }
            }

            .info {
                display: flex;
                justify-content: space-between;
                padding: 0 15px;

                &>div {
                    width: 120px;
                    height: 60px;
                    border-radius: 5px;
                    background: url("@/assets/image/home/info-bg.png") no-repeat;
                    background-size: 100% 100%;
                    font-family: DINCond, DINCond;
                    font-weight: 900;
                    font-size: 16px;
                    color: rgba(255, 255, 255, 1);
                    text-align: center;
                    font-style: normal;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }
            }
        }
    }

    .sbzxl-div {
        height: 80%;
      overflow-y: auto;

        .name {
            padding-left: 20px;
            margin-bottom: 10px;
            font-family: MicrosoftYaHeiSemibold;
            font-size: 18px;
            color: #ffffff;
            font-style: normal;
            position: relative;

            &::before {
                content: "";
                display: inline-block;
                position: absolute;
                top: 8px;
                left: 0;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: linear-gradient(180deg, #abffc4 0%, #09a428 100%);
            }
        }

        .cont {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            
            .item {
                width: 210px;
                height: 60px;
                background: url("@/assets/image/home/device.png") no-repeat;
                background-size: 100% 100%;
                text-align: center;
                margin-bottom: 10px;

                .top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 5px 8px 0;

                    .device-name {
                        font-family: MicrosoftYaHeiSemibold;
                        font-size: 16px;
                        color: #ffffff;
                        font-style: normal;
                        // margin-top: px;
                    }

                    .rate {
                        font-family: DINAlternate, DINAlternate;
                        font-weight: bold;
                        font-size: 22px;
                        color: #ffe026;
                        font-style: normal;
                        // margin-bottom: 14px
                    }
                }

                .device {
                    display: flex;
                    // justify-content: space-around;

                    .device-item {
                        font-size: 14px;
                        color: #ffffff;
                        font-style: normal;
                        // width: 50%;
                        padding-left: 40px;
                        position: relative;

                        span {
                            vertical-align: middle;
                        }

                        &:nth-child(1)::before {
                            content: "";
                            display: inline-block;
                            position: absolute;
                            left: 20px;
                            top: 8px;
                            width: 8px;
                            height: 8px;
                            border-radius: 50%;
                            background: linear-gradient(180deg, #abffc4 0%, #09a428 100%);
                        }

                        &:nth-child(2)::before {
                            content: "";
                            display: inline-block;
                            position: absolute;
                            left: 20px;
                            top: 8px;
                            width: 8px;
                            height: 8px;
                            border-radius: 50%;
                            background: linear-gradient(180deg, #ffabab 0%, #e91212 100%);
                        }

                        &:nth-child(1) span:nth-child(2) {
                            font-weight: bold;
                            font-size: 20px;
                            color: #24e16f;
                            font-style: normal;
                            margin-left: 6px;
                        }

                        &:nth-child(2) span:nth-child(2) {
                            font-weight: bold;
                            font-size: 20px;
                            color: #ff4b3b;
                            font-style: normal;
                            margin-left: 6px;
                        }

                        // display: flex;
                        // align-items: center;
                        // justify-content: space-between;
                    }
                }
            }
        }
    }

    .baogao-table {
        height: 250px;
    }

    .water-after {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        margin: 20px 0 0 0;

        .item {
            width: 210px;
            height: 75px;
            background: url("@/assets/image/home/green_bg.png") no-repeat;
            background-size: 100% 100%;
            display: flex;
            align-items: center;
            justify-content: space-around;
            margin-bottom: 20px;

            &:nth-child(1) .icon {
                background: url("@/assets/image/home/after_area.png") no-repeat;
                background-size: 100% 100%;
            }

            &:nth-child(2) .icon {
                background: url("@/assets/image/home/after_water.png") no-repeat;
                background-size: 100% 100%;
            }

            &:nth-child(3) .icon {
                background: url("@/assets/image/home/after_house.png") no-repeat;
                background-size: 100% 100%;
            }

            &:nth-child(4) .icon {
                background: url("@/assets/image/home/after_people.png") no-repeat;
                background-size: 100% 100%;
            }

            .icon {
                width: 35px;
                height: 35px;
            }

            .info {
                div {
                    &:nth-child(1) {
                        font-family: MicrosoftYaHeiSemibold;
                        font-size: 16px;
                        color: #ffffff;
                        font-style: normal;
                    }

                    &:nth-child(2) {
                        font-family: DINAlternate, DINAlternate;
                        font-weight: bold;
                        font-size: 22px;
                        color: #ffe026;
                        font-style: normal;

                        span {
                            font-size: 14px;
                            color: #ccc;
                            font-weight: 400;
                        }
                    }
                }
            }
        }
    }

    .jiance-chart {
        height: 360px;
    }

    .video-div {
        height: 260px;

        img {
            height: 100%;
            width: 100%;
        }

        video {
            // width: 100%;
            // height: 280px;
            scale: 1.1;
            transform: translateY(6px);
        }
    }
}
</style>