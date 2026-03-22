<template>
    <div class="page-left moudle_left">
        <div class="first-title">
            <div class="title">预警统计</div>
        </div>
        <div class="left-time">
            <el-form ref="form" label-width="100px" class="el-row global-form">
                <el-form-item label="预警时间" class="el-col el-col-23">
                    <el-date-picker v-model="time" type="daterange" range-separator="至" start-placeholder="开始日期"
                        end-placeholder="结束日期">
                    </el-date-picker>
                </el-form-item>
            </el-form>
        </div>

        <!-- <div class="left-time">
            <div class="label">预警时间</div>
            <el-date-picker v-model="time" type="daterange" range-separator="至" start-placeholder="开始日期"
                end-placeholder="结束日期">
            </el-date-picker>
        </div> -->
        <div class="second-title">气象预警
            <div class="bg"></div>
        </div>
        <div class="weather-waring">
            <div v-for="item in weatherWaring" :key="item.name" class="waring-item">
                <div class="bg"></div>
                <div class="info">
                    <div class="name">{{ item.name }}</div>
                    <div class="num">{{ item.num }}</div>
                </div>
            </div>
        </div>
        <div class="second-title">水情预警
            <div class="bg"></div>
        </div>
        <div class="water-waring">
            <div class="water-item" v-for="item in waterwaring" :key="item.whole">
                <div class="whole">
                    {{ item.whole }}-
                    <span>{{ item.totle }}</span>
                    处
                </div>
                <div class="info">
                    <div class="item">
                        <div class="name">超警戒</div>
                        <div class="num">{{ item.info[0].a }}</div>
                    </div>
                    <div class="item">
                        <div class="name">超保证</div>
                        <div class="num">{{ item.info[0].b }}</div>
                    </div>
                    <div class="item">
                        <div class="name">浸提</div>
                        <div class="num">{{ item.info[0].c }}</div>
                    </div>
                    <div class="item">
                        <div class="name">接近警戒</div>
                        <div class="num">{{ item.info[0].d }}</div>
                    </div>
                    <div class="item">
                        <div class="name">预报超警戒</div>
                        <div class="num">{{ item.info[0].e }}</div>
                    </div>
                </div>
            </div>
        </div>
        <div class="second-title">山洪预警
            <div class="bg"></div>
        </div>
        <div class="torrential-flood-waring-chart">
            <charts :chartData="chartData" v-if="chartData"></charts>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import charts from '@/components/echarts/index.vue'
const time = ref(null)
const weatherWaring = ref([
    { name: '蓝色预警', num: 7 },
    { name: '黄色预警', num: 6 },
    { name: '橙色预警', num: 4 },
    { name: '红色预警', num: 2 },
])
const waterwaring = ref([
    {
        whole: '河道站', totle: 8,
        info: [{ a: 1, b: 2, c: 1, d: 2, e: 2 }]
    },
    {
        whole: '水库站', totle: 355,
        info: [{ a: 100, b: 66, c: 34, d: 101, e: 54 }]
    },
    {
        whole: '水闸', totle: 47,
        info: [{ a: 12, b: 11, c: 9, d: 8, e: 7 }]
    },
])
const chartData = ref(null)
</script>



<style lang="less" scoped>
.page-left {
    color: #f5f9ff;
    width: 480px;
    position: absolute;
    left: 5px;
    z-index: 99;

    .left-time {
        display: flex;
        align-items: center;
        margin: 15px 0;

        .label {
            font-size: 14px;
            color: #f5f9ff;
        }
    }

    .weather-waring {
        display: flex;
        justify-content: space-around;
        flex-wrap: wrap;

        .waring-item {
            width: 200px;
            display: flex;
            margin: 20px 0;

            .bg {
                width: 65px;
                height: 65px;
                margin-right: 15px;
            }

            &:nth-of-type(1) .bg {
                // background-color: blue;
                background: url("@/assets/image/home/blue_waring.png") no-repeat;
                background-size: 100% 100%;
            }

            &:nth-of-type(2) .bg {
                // background-color: yellow;
                background: url("@/assets/image/home/yellow_waring.png") no-repeat;
                background-size: 100% 100%;
            }

            &:nth-of-type(3) .bg {
                // background-color: orange;
                background: url("@/assets/image/home/orange_waring.png") no-repeat;
                background-size: 100% 100%;
            }

            &:nth-of-type(4) .bg {
                // background-color: red;
                background: url("@/assets/image/home/red_waring.png") no-repeat;
                background-size: 100% 100%;
            }

            .info {
                display: flex;
                flex-direction: column;
                justify-content: space-around;

                .name {
                    font-size: 16px;
                    color: #d9e8ff;
                }

                .num {
                    font-size: 24px;
                    color: #f5f9ff;
                    font-weight: bold;
                }
            }
        }
    }

    .water-waring {
        display: flex;
        justify-content: space-between;
        margin-bottom: 15px;

        .water-item {
            .num {
                font-family: DINAlternate, DINAlternate;
                font-weight: bold;
                font-size: 20px;
                // color: #23A0FF;
                text-align: right;
                font-style: normal;
            }

            &:nth-child(1) .info {
                .num {
                    color: #23a0ff;
                }
            }

            &:nth-child(2) .info {
                border-left: 1px solid;
                border-right: 1px solid;

                .num {
                    color: #23ffaf;
                }
            }

            &:nth-child(3) .info {
                .num {
                    color: #ffc423;
                }
            }

            &:nth-child(1) .whole {
                background: url("@/assets/image/home/water_bg1.png") no-repeat;
                background-size: 100% 100%;

                &::before {
                    background: url("@/assets/image/home/water_icon1.png") no-repeat;
                    background-size: 100% 100%;
                }
            }

            &:nth-child(2) .whole {
                background: url("@/assets/image/home/water_bg2.png") no-repeat;
                background-size: 100% 100%;

                &::before {
                    background: url("@/assets/image/home/water_icon2.png") no-repeat;
                    background-size: 100% 100%;
                }
            }

            &:nth-child(3) .whole {
                background: url("@/assets/image/home/water_bg3.png") no-repeat;
                background-size: 100% 100%;

                &::before {
                    background: url("@/assets/image/home/water_icon3.png") no-repeat;
                    background-size: 100% 100%;
                }
            }

            .whole {
                width: 140px;
                line-height: 35px;
                text-align: center;
                position: relative;

                span {
                    font-family: DINAlternate, DINAlternate;
                    font-weight: bold;
                    font-size: 18px;
                    color: #ffffff;
                    text-shadow: 0px 1px 2px rgba(7, 44, 137, 0.5);
                    text-align: left;
                    font-style: normal;
                }

                &::before {
                    position: absolute;
                    left: 12px;
                    top: 12px;
                    content: "";
                    display: inline-block;
                    width: 10px;
                    height: 10px;
                }
            }

            .info {
                display: flex;
                flex-wrap: wrap;
                line-height: 30px;

                .item {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                    padding: 0 20px;

                    .name {
                        font-family: PingFangSC, PingFang SC;
                        font-weight: 400;
                        font-size: 14px;
                        color: #ffffff;
                        text-align: justify;
                        font-style: normal;
                    }
                }

                // width: 100%;
            }
        }
    }

    .torrential-flood-waring-chart {
        height: 330px;
    }
}
</style>