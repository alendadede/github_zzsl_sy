<template>
    <div class="layer-dialog global-dialog">
        <div class="header">
            <div class="title">
                <img src="@/assets/image/global/d-header.png" alt="">
                <span>图层</span>
            </div>
            <div class="close" @click="closeDialog"></div>
        </div>
        <div class="header-bottom"></div>

        <div class="content">
            <div class="d-second-title">
                <img src="@/assets/image/global/d-header-2.png" alt="">
                <span>基础设施</span>
            </div>
            <div class="site-type">
                <div class="c-item" v-for="(option, i) in siteTypeList" :key="i">
                    <div class="imgdivs">
                        <img :src="`/image/layer-dialog/${option.imgName}.png`" alt="">
                        <div class="name">{{ option.name }}</div>
                    </div>
                    <el-checkbox v-model="option.isCheck" @change="changeLayer(option)"></el-checkbox>
                </div>
            </div>

            <div class="d-second-title">
                <img src="@/assets/image/global/d-header-2.png" alt="">
                <span>专题图</span>
            </div>

            <div class="rainFull-type">
                <div class="c-item" v-for="(option, i) in rainFullTypeList" :key="i">
                    <div class="imgdivs">
                        <img :src="`/image/layer-dialog/${option.imgName}.png`" alt="">
                        <div class="name">{{ option.name }}</div>
                    </div>
                    <el-checkbox v-model="option.isCheck" @change="clickOne(option)"></el-checkbox>
                </div>
            </div>




            <div class="d-second-title">
                <img src="@/assets/image/global/d-header-2.png" alt="">
                <span>基础图层</span>
            </div>


            <div class="rainFull-type">
                <div class="c-item" v-for="(option, i) in jichusheshi" :key="i">
                    <div class="imgdivs">
                        <img :src="`/image/layer-dialog/${option.imgName}.png`" alt="">
                        <div class="name">{{ option.name }}</div>
                    </div>
                    <el-checkbox v-model="option.isCheck" @change="clickjichu(option)"></el-checkbox>
                </div>
            </div>



        </div>
    </div>
</template>



<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const emit = defineEmits(['layercloseDialog']);

import { layerPointdata, rainFullTypeListdata, jichusheshidata } from '../../../public/data/config/areaconfig'
const siteTypeList = ref(layerPointdata)
const rainFullTypeList = ref(rainFullTypeListdata)
const jichusheshi = ref(jichusheshidata)
// 基础设施的change事件
function changeLayer(row){
    console.log(row)
}

// 专题图的change事件
function clickOne(row){

}

// 基础的change事件
function clickjichu(row){

}


function closeDialog() {
    emit('layercloseDialog')
}
</script>

<style lang="less">
.layer-dialog {
    position: absolute;
    left: 600px;
    top: 80px;
    height: 484px;
    width: 351px;
    z-index: 99;

    .content {
        margin-top: 5px;
        max-height: 420px;
        overflow-y: auto;

        .site-type {
            padding: 15px 0;
            height: 200px;
            width: 100%;
            background-color: rgba(104, 146, 213, 0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;

            .c-item {
                margin: 0 10px;
                width: 140px;
                display: flex;
                align-items: center;
                justify-content: space-between;

                img {
                    height: 20px;
                    width: 20px;
                    margin-right: 10px;
                }

                .name {
                    color: #fff;
                }
            }
        }

        .rainFull-type {
            padding: 15px 0;
            width: 100%;
            background-color: rgba(104, 146, 213, 0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;

            .c-item {
                margin: 0 10px;
                width: 140px;
                display: flex;
                align-items: center;
                justify-content: space-between;

                img {
                    height: 20px;
                    width: 20px;
                    margin-right: 10px;
                }

                .name {
                    color: #fff;
                }
            }
        }
    }

    .d-second-title {
        display: flex;
        align-items: center;
        margin: 10px 0;
    }

    .imgdivs {
        display: flex;
        align-items: center;
    }
}
</style>