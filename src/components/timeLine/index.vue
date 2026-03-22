<template>
    <div class="time-line">
        <!-- <div class="rain-polygon">降雨网格
      <el-switch v-model="isRainPolgon" @change="changeWangeShow">
      </el-switch>
    </div> -->
        <div class="rain-polygon">
            <div class="rain-wg" @click="changeWangeShow"></div>
        </div>
        <div class="left-select">
            <el-select v-model="selectObj" @change="changeTime">
                <el-option v-for="(option, i) in selectList" :key="i" :label="option.name"
                    :value="option.name"></el-option>
            </el-select>
        </div>
        <div class="tl-content">
            <div class="base-line" v-if="showLabelList.length > 0">
                <div class="item" :class="showLabelList.indexOf(option) > -1 ? 'long' : ''"
                    v-for="(option, i) in timeList">
                    <el-tooltip popper-class="big-tooltip" v-if="timeIndex === i" :value="true"
                        :content="selectObj === '株洲市防洪态势' ? `${option.value}` : `${option.value} ${option.name}`"
                        placement="top-start">
                        <div class="active-bg"></div>
                    </el-tooltip>
                    <div :class="timeIndex === i ? 'active-time-desc' : 'time-desc'"
                        v-show="showLabelList.indexOf(option) > -1">
                        {{ option.value }}</div>
                </div>
            </div>
        </div>
        <div class="right-btn">
            <img src="@/assets/image/timeLine/prev.png" @click="prev" alt="">
            <img src="@/assets/image/timeLine/play.png" v-show="!playIng" @click="play" alt="">
            <img src="@/assets/image/timeLine/pause.png" v-show="playIng" @click="pause" alt="">
            <img src="@/assets/image/timeLine/next.png" @click="next" alt="">

            <img src="@/assets/image/timeLine/reset.png" @click="reset" alt="">
        </div>
    </div>
</template>
<script setup>
import { ref, onMounted, reactive, nextTick, onUnmounted } from "vue";
import dayjs from 'dayjs'
const playIng = ref(false)
const timeIndex = ref(0)
const timeList = ref([])
const showLabelList = ref([])
const timer = ref(null)
// 方案数组
const selectList = ref([])
// 选中的方案
const selectObj = ref(null)

function changeWangeShow() {

}
// 方案切换的change事件
function changeTime() {

}

// 上一个
function prev() {

}
// 播放
function play() {
    if (timer.value) {
        clearInterval(timer.value)
    }
}
// 暂停
function pause() {

}
// 下一个
function next() {

}
// 重置
function reset() {

}

function initShowLabel() {
    timeList.value = []
    let nowTime = Number(dayjs().format('HH'))
    for (let i = 0; i < 6; i++) {
        let tvalue = nowTime - i
        if (nowTime - i < 0) {
            tvalue = 24 - (i - nowTime)
        }
        timeList.value.unshift({
            name: `${tvalue < 10 ? '0' : ''}${tvalue}:00`,
            value: `${tvalue < 10 ? '0' : ''}${tvalue}:00`
        })
    }
    handelTimeLabel()
}

function handelTimeLabel() {
    if (timeList.value.length > 6) {
        //以4的倍数并且取整
        let showIndex = Math.round(timeList.value.length / 4)
        timeList.value.forEach((item, i) => {
            if (i + 1 === 1 || i + 1 === ttimeList.value.length || (i + 1) % showIndex === 0) {
                showLabelList.value.push(item)
            }
        })
    } else {
        showLabelList.value = timeList.value
    }

}


onMounted(() => {
    initShowLabel()
})

onUnmounted(() => {
    if (timer.value) {
        clearInterval(timer.value)
    }
})
</script>



<style lang="less">
.time-line {
    position: absolute;
    background-color: antiquewhite;
    bottom: 150px;
    height: 50px;
    width: 840px;
    left: calc(50% - 420px);
    pointer-events: all;
    z-index: 99;
    background: url(@/assets/image/timeLine/tl-bg.png) no-repeat;
    background-size: 100% 100%;

    display: flex;
    align-items: center;
    justify-content: space-between;

    .rain-polygon {
        position: absolute;
        top: -30px;
        left: 5px;
        color: #fff;
        font-size: 22px;
        font-weight: 700;

        .rain-wg {
            cursor: pointer;
            position: absolute;
            z-index: 1;
            right: -843px;
            top: -512px;
            // background-color: red;
            width: 28px;
            height: 28px;
        }
    }

    .left-select {
        margin-left: 10px;
        width: 150px;

        .el-input {
            .el-input__inner {
                background: rgba(18, 52, 80, 0.9);
                border-radius: 2px;
                border: none;
                color: #fff;
            }
        }
    }

    .tl-content {
        width: 480px;

        .base-line {
            height: 10px;
            width: 100%;
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            border-bottom: 2px solid #ccc;
        }

        .item {
            height: 5px;
            width: 2px;
            background-color: #ccc;

            .active-bg {
                height: 13.88px;
                width: 8px;
                background: url(@/assets/image/timeLine/active.png) no-repeat;
                background-size: 100% 100%;
                transform: translate3d(-50%, -2px, 0);
            }

            .time-desc {
                text-align: center;
                width: 70px;
                color: #fff;
                transform: translate3d(-50%, 10px, 0);
                text-wrap: nowrap;
            }

            .active-time-desc {
                text-align: center;
                width: 70px;
                color: #fff;
                transform: translate3d(-50%, 2px, 0);
                text-wrap: nowrap;
            }
        }

        .long {
            height: 10px;
        }
    }

    .right-btn {
        width: 130px;
        margin-right: 10px;

        img {
            cursor: pointer;
            margin-left: 8px;
        }
    }
}
</style>