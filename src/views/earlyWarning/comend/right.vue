<template>
    <div class="page-right moudle_right">
        <div class="first-title">
            <div class="title">水库剩余调洪库容预警</div>
        </div>
        <div class="reservoir-waring">
            <div class="item" v-for="item in reservoirInfo" :key="item.name">
                <div class="name">{{ item.name }}</div>
                <div class="view">
                    <div class="bar">
                        <div
                            :style="{ background: 'linear-gradient(to right, #00F8FF, #59FFC0)', width: item.num * 100 / 4500 + '%', height: '100%', borderRadius: '6px' }">
                        </div>

                    </div>
                    <div class="num">{{ item.num }}万m³</div>
                </div>
            </div>

        </div>
        <div class="first-title">
            <div class="title">预警启动</div>
        </div>
        <div class="waring-action">
            <div class="logo"></div>
            <div class="line"></div>
            <div class="info">
                <div class="top">
                    <div class="name">预警启动</div>
                    <el-switch style="display: block" v-model="onOff">
                    </el-switch>
                </div>
                <div class="action-bg">一级响应</div>
                <div class="btn">发布预警信息</div>
            </div>
        </div>

        <div class="first-title">
            <div class="title">预警信息发布</div>
        </div>
        <div class="waring-info-chart">
            <charts :chartData="chartData" v-if="chartData"></charts>
            <div class="subtitle">
                <div class="name">
                    预警信息
                </div>
                <div class="info">(条)</div>
            </div>

        </div>
    </div>
</template>
<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import charts from '@/components/echarts/index.vue'
const reservoirInfo = ref([
    { name: '官庄水库', num: '3936' },
    { name: '大京水库', num: '420' },
    { name: '望仙桥水库', num: '532' },
    { name: '荷田水库', num: '296' },
    { name: '雪峰山水库', num: '395' }
])

const onOff = ref(true)
const chartData = ref(null)
</script>


<style lang="less" scoped>
.page-right {
    color: #f5f9ff;
    width: 480px;
    position: absolute;
    z-index: 99;

    .reservoir-waring {
        height: calc(33% - 2.7rem);
        overflow-y: auto;

        >div {
            margin-bottom: 20px;
        }

        .name {
            font-family: MicrosoftYaHei;
            font-size: 14px;
            color: #ffffff;
            font-style: normal;
            margin-bottom: 5px;
        }

        .view {
            display: flex;
            align-items: center;

            .bar {
                width: 360px;
                height: 12px;
                background: rgba(56, 79, 96, 0.8);
                border-radius: 6px;
                // opacity: 0.2;
                margin-right: 12px;
            }

            .num {
                font-family: DINAlternate, DINAlternate;
                font-weight: bold;
                font-size: 14px;
                color: #eaf6ff;
                font-style: normal;
            }
        }
    }

    .waring-action {
        display: flex;
        justify-content: space-around;
        align-items: center;
        height: calc(33% - 2.7rem);

        .logo {
            width: 105px;
            height: 123px;
            background: url("@/assets/image/home/action_logo.png") no-repeat;
            background-size: 100% 100%;
        }

        .line {
            width: 12px;
            height: 170px;
            background: url("@/assets/image/home/action_line.png") no-repeat;
            background-size: 100% 100%;
        }

        .info {
            display: flex;
            flex-direction: column;
            align-items: center;

            .top {
                width: 230px;
                display: flex;
                justify-content: space-between;
                align-items: center;

                .name {
                    font-family: MicrosoftYaHeiSemibold;
                    font-size: 20px;
                    color: #ffffff;
                    font-style: normal;
                }
            }

            .action-bg {
                width: 236px;
                height: 52px;
                line-height: 52px;
                background: url("@/assets/image/home/action_bg.png") no-repeat;
                background-size: 100% 100%;
                font-family: YouSheBiaoTiHei;
                font-size: 24px;
                // color: #008BFF;
                text-shadow: 0px 2px 4px rgba(0, 0, 0, 0.5);
                text-align: center;
                font-style: normal;
                margin: 27px 0;
            }

            .btn {
                cursor: pointer;
                width: 152px;
                height: 35px;
                line-height: 35px;
                background: url("@/assets/image/home/action_btn.png") no-repeat;
                background-size: 100% 100%;
                font-family: MicrosoftYaHeiSemibold;
                font-size: 14px;
                color: #e7f4ff;
                text-align: center;
                font-style: normal;
            }
        }
    }

    .waring-info-chart {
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
}
</style>