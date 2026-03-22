<template>
    <!-- 区域选择组件 -->
    <div class="area-dialog global-dialog">
        <div class="header">
            <div class="title">
                <img src="@/assets/image/global/d-header.png" alt="">
                <span>区域</span>
            </div>
            <div class="close" @click="closeDialog"></div>
        </div>
        <div class="header-bottom"></div>

        <div class="content">
            <div class="d-second-title">
                <img src="@/assets/image/global/d-header-2.png" alt="">
                <span>L1级</span>
            </div>
            <div class="l-div">
                <div class="area-item" :class="activerowcode === option.code ? 'activeItem' : ''"
                    v-for="(option, i) in l1List" :key="i" @click="areaClick(option)">
                    {{ option.name }}
                </div>
            </div>

            <div class="d-second-title">
                <img src="@/assets/image/global/d-header-2.png" alt="">
                <span>L2级</span>
            </div>
            <div class="l-div">
                <div class="area-item" :class="activerowcode === option.code ? 'activeItem' : ''"
                    v-for="(option, i) in l2List" :key="i" @click="areaClick(option)">
                    {{ option.name }}
                </div>
            </div>

            <div class="d-second-title">
                <img src="@/assets/image/global/d-header-2.png" alt="">
                <span>L3级</span>
            </div>
            <div class="l-div">
                <div class="area-item" :class="activerowcode === option.code ? 'activeItem' : ''"
                    v-for="(option, i) in l3List" :key="i" @click="areaClick(option)">
                    {{ option.name }}
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const emit = defineEmits(['areacloseDialog']);
import { l1Listdata, l2Listdata, l3Listdata } from '../../../public/data/config/areaconfig'
const activerowcode = ref(null)
const l1List = ref(l1Listdata)
const l2List = ref(l2Listdata)
const l3List = ref(l3Listdata)

function closeDialog() {
    emit('areacloseDialog')
}

function areaClick(item) {
    activerowcode.value = item.code
    window.areaRow = JSON.stringify(JSON.parse(item))
}
</script>


<style lang="less">
.area-dialog {
    position: absolute;
    pointer-events: all;
    z-index: 99;
    left: 600px;
    top: 100px;
    height: 520px;
    width: 321px;

    .content {
        margin-top: 20px;
        max-height: 450px;
        overflow-y: auto;

        .area-item {
            margin-bottom: 5px;
            text-align: center;
            cursor: pointer;
            width: 150px;
            height: 35px;
            color: #fff;
            line-height: 35px;
            background: url(@/assets/image/global/erji_n.png) no-repeat center center;
            background-size: 100% 100%;

            &:hover {
                color: #ffd700;
                background: url(@/assets/image/global/erji_p.png) no-repeat center center;
                background-size: 100% 100%;
            }
        }

        .l-div {
            margin: 10px 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;



            .activeItem {
                color: #ffd700;
                background: url(@/assets/image/global/erji_p.png) no-repeat center center;
                background-size: 100% 100%;
            }
        }
    }

    .d-second-title {
        display: flex;
        align-items: center;
        margin: 10px 0;
    }
}
</style>