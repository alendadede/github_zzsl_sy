<template>
    <div class="page-right moudle_right">
        <div class="first-title">
            <div class="title">淹没图</div>
        </div>
        <div class="second-title">调度泄洪
            <div class="bg"></div>
        </div>
        <div class="dispatch">
            <div class="item" v-for="item in dispatchList" :key="item.name">
                <div class="icon"></div>
                <div class="info">
                    <div>{{ item.name }}</div>
                    <div>{{ item.value }}</div>
                </div>
            </div>
        </div>
        <div class="second-title">水库下游
            <div class="bg"></div>
        </div>
        <div class="water-after">
            <div class="item" v-for="item in waterAfterList" :key="item.name">
                <div class="icon"></div>
                <div class="info">
                    <div>{{ item.name }}</div>
                    <div>{{ item.value }}</div>
                </div>
            </div>
        </div>
        <div class="first-title">
            <div class="title">淹没图</div>
        </div>
        <div class="picture">
            <div>&lt;</div>
            <div>
                <div>20年一遇500立方米/秒自然泄洪</div>
            </div>
            <div>&gt;</div>
        </div>
        <div class="first-title">
            <div class="title">淹没过程</div>
        </div>
        <div class="process">
            <div class="item" v-for="item in processList" :key="item.name">
                <div class="icon"></div>
                <div class="name">{{ item.name }}</div>
                <div class="value">{{ item.value }}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const dispatchList = ref([
    { name: '泄洪时长', value: '24H' },
    { name: '泄洪总量', value: '4320万m³' },
])
const waterAfterList = ref([
    { name: '淹没面积', value: '1.341313km³' },
    { name: '最大水深', value: '1.341313km³' },
    { name: '风险村庄', value: '1.341313km³' },
    { name: '受灾人口', value: '0人' },
])
const processList = ref([
    { name: "淹没时刻", value: '2024-08-20 00:00:00' },
    { name: "淹没面积", value: '45.13m³' },
    { name: "淹没水深", value: '100.32m' },
])

</script>


<style lang="less" scoped>
.page-right {
    color: #f5f9ff;
    width: 480px;
    position: absolute;


    .dispatch {
        display: flex;
        justify-content: space-between;


        .item {
            width: 210px;
            height: 55px;
            background: url("@/assets/image/home/blue_bg.png") no-repeat;
            background-size: 100% 100%;
            display: flex;
            align-items: center;
            justify-content: space-around;

            &:nth-child(1) .icon {
                background: url("@/assets/image/home/dispatch_time.png") no-repeat;
                background-size: 100% 100%;
            }

            &:nth-child(2) .icon {
                background: url("@/assets/image/home/dispatch_water.png") no-repeat;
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
                    }
                }
            }
        }
    }

    .water-after {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        margin: 0px 0 0 0;

        .item {
            width: 210px;
            height: 55px;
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
                    }
                }
            }
        }
    }

    .picture {
        display: flex;
        justify-content: space-around;
        align-items: center;
        margin-bottom: 0px;

        >div {
            font-size: 30px;

            &:nth-child(2) {
                width: 400px;
                height: 150px;
                background-color: transparent;
                position: relative;

                div {
                    box-sizing: border-box;
                    padding-left: 10px;
                    position: absolute;
                    bottom: 0;
                    width: 100%;
                    height: 30px;
                    line-height: 30px;
                    background: linear-gradient(180deg,
                            rgba(0, 0, 0, 0) 0%,
                            #000000 100%);
                    opacity: 0.7;
                    font-family: MicrosoftYaHeiSemibold;
                    font-size: 14px;
                    color: #f7fbff;
                    font-style: normal;
                }
            }
        }
    }

    .process {
        display: flex;
        justify-content: space-between;

        .item {
            width: 140px;
            height: 190px;
            display: flex;
            flex-direction: column;
            align-items: center;

            &:nth-child(1) {
                background: url("@/assets/image/home/process_bg1.png") no-repeat;
                background-size: 100% 100%;

                .icon {
                    background: url("@/assets/image/home/process_icon1.png") no-repeat;
                    background-size: 100% 100%;
                }

                .value {
                    color: rgba(74, 181, 255, 1);
                }
            }

            &:nth-child(2) {
                background: url("@/assets/image/home/process_bg2.png") no-repeat;
                background-size: 100% 100%;

                .icon {
                    background: url("@/assets/image/home/process_icon2.png") no-repeat;
                    background-size: 100% 100%;
                }

                .value {
                    color: rgba(255, 216, 74, 1);
                }
            }

            &:nth-child(3) {
                background: url("@/assets/image/home/process_bg3.png") no-repeat;
                background-size: 100% 100%;

                .icon {
                    background: url("@/assets/image/home/process_icon3.png") no-repeat;
                    background-size: 100% 100%;
                }

                .value {
                    color: rgba(255, 80, 61, 1);
                }
            }

            .icon {
                width: 53.3px;
                height: 60.1px;
                margin-top: 15px;
            }

            .name {
                font-family: MicrosoftYaHeiSemibold;
                font-size: 18px;
                color: #ffffff;
                text-align: center;
                font-style: normal;
                margin-bottom: 15px;
            }

            .value {
                font-family: DINAlternate, DINAlternate;
                font-weight: bold;
                font-size: 24px;
                text-align: center;
                font-style: normal;
            }
        }
    }
}
</style>
