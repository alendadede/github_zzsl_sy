<template>
    <div class="left-handle">
        <div class="left-handle-item" @click="clickLeftHandle(option)" v-for="(option, i) in leftHandleList" :key="i">
            <img :src="leftHandleIndex === option.en ? option.imageActive : option.image" alt="">
            <div class="name" :class="leftHandleIndex === option.en ? 'active' : ''">{{ option.name }}</div>

        </div>


        <div class="left-handle-item" @click="ortherclickLeftHandle(option)" v-for="(option, i) in ortherHandlerlist"
            :key="i">
            <img :src="leftHandleIndex === option.isshow ? option.imageActive : option.image" alt="">
            <div class="name" :class="leftHandleIndex === option.isshow ? 'active' : ''">{{ option.name }}</div>

        </div>

    </div>
</template>


<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import REGIONimg from '@/assets/image/global/REGION.png'
import REGIONimgactive from '@/assets/image/global/REGION_active.png'
import LAYERimg from '@/assets/image/global/LAYER.png'
import LAYERimgactive from '@/assets/image/global/LAYER_active.png'
import TIME from '@/assets/image/global/TIME.png'
import TIMEactive from '@/assets/image/global/LAYER_active.png'
const emit = defineEmits(['childclickLeftHandle']);
const leftHandleList = ref([
    {
        name: '区域',
        en: 'REGION',
        image: REGIONimg,
        imageActive: REGIONimgactive
    },
    {
        name: '图层',
        en: 'LAYER',
        image: LAYERimg,
        imageActive: LAYERimgactive
    },

])

const ortherHandlerlist = ref([
    {
        name: '时间',
        en: 'TIME',
        image: TIME,
        imageActive: TIMEactive,
        isshow: true,
    }
])

const leftHandleIndex = ref(null)

function clickLeftHandle(option) {
    // 重复点击就是关闭
    if (leftHandleIndex.value === option.en) {
        leftHandleIndex.value = null
        emit('childclickLeftHandle', null)
    } else {
        leftHandleIndex.value = option.en
        emit('childclickLeftHandle', option.en)
    }

}

function ortherclickLeftHandle(option) {
    option.isshow = !option.isshow
    emit('ortherclickLeftHandle', option)
}

const initLeftHandle = () => {
    leftHandleIndex.value = null
}

defineExpose({
    initLeftHandle
});

</script>


<style lang="less" scoped>
.left-handle {
    padding: 10px;
    pointer-events: all;
    z-index: 99;
    position: absolute;
    left: 500px;
    top: 80px;
    background: url("@/assets/image/global/left-handle-bg.png") no-repeat;
    background-size: 100% 100%;


    .left-handle-item {
        position: relative;
        cursor: pointer;
        height: 56px;
        width: 56px;
        margin-bottom: 40px;

        .name {
            position: absolute;
            bottom: -25px;
            width: 56px;
            text-align: center;
            color: #ccc;
            font-size: 16px;
            text-align: center;
        }

        .active {
            color: #fff;
            font-weight: 800;
            font-size: 18px;
        }


    }
}
</style>