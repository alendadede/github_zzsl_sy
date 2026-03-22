<template>
    <div class="home_warp">

        <!-- 页面头部组件 -->
        <HeaderDom />
        <!-- 地图组件 -->
        <div class="home_warp_map">
            <!-- <mapdom ref="mapDomRef" /> -->
        </div>
        <!-- 头部和底部的背景图 -->
        <bottomBtn />
        <!-- 左右两侧内容路由跳转 -->
        <router-view />

        <!-- 左侧区域图层事件的组件 -->
        <leftHandle @childclickLeftHandle="childclickLeftHandle" @ortherclickLeftHandle="ortherclickLeftHandle" ref="leftHandleRef"/>

        <!-- 区域选择弹出框 -->
        <areaDialog @areacloseDialog="areacloseDialog" v-show="actviveLeft && actviveLeft === 'REGION'" />


        <layerDialog @layercloseDialog="layercloseDialog" v-show="actviveLeft && actviveLeft === 'LAYER'" />

        <!-- 时间轴组件 -->
        <Timeline v-show="showTime"/>







        <!-- 地图点击弹出框统一应用 -->
        <el-dialog v-model="dialogVisibleshipin" width="900" :before-close="handleClose" custom-class="dialog_new">
            <template #header="{ close, titleId, titleClass }">
                <div class="my-header">
                    <div :id="titleId" :class="titleClass" class="my-header_title">
                        <span>{{ dialongtitle }}</span>
                    </div>
                </div>

            </template>

        </el-dialog>
    </div>

</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import mapdom from "../../components/map/map.vue";
import HeaderDom from '../../components/header/index.vue'
import bottomBtn from './comend/bottomBtn.vue'
import Timeline from "@/components/timeLine/index.vue";
import leftHandle from './comend/lefthandle/index.vue'
import areaDialog from '@/components/areaDialog/index.vue'
import layerDialog from '@/components/layerDialog/index.vue'
import eventBus from '@/event/eventBus.js';
import { useRouter } from 'vue-router';
const router = useRouter();
const leftHandleRef = ref(null)
const activeMenu = ref(null)
const showTime = ref(true)
const dialogVisibleshipin = ref(false)

const actviveLeft = ref(null)

const dialongtitle = ref('')
const activerow = ref(null)
// 模块切换的事件
const menuBtnClickfun = (row) => {
    activeMenu.value = row
    router.push(row.path)
}
const activetype = ref('')
// 监听bus总线的点击事件回传
const addEventListenerbus = () => {

}
// 弹出框关闭按钮
const handleClose = () => {
    activerow.value = null
    dialongtitle.value = ''
    activetype.value = ''
    dialogVisibleshipin.value = false
}

function ortherclickLeftHandle(row){
   if(row.en ==='TIME'){
        showTime.value = row.isshow
   }
}

function childclickLeftHandle(value) {
    actviveLeft.value = value
}

function areacloseDialog() {
    actviveLeft.value = null
    if (leftHandleRef.value) {
        leftHandleRef.value.initLeftHandle()
    }
}

function layercloseDialog(){
     actviveLeft.value = null
     if (leftHandleRef.value) {
        leftHandleRef.value.initLeftHandle()
    }
}

onMounted(() => {
    addEventListenerbus()
})
</script>


<style lang="less" scoped>
.home_warp {
    height: 100%;
    width: 100%;
    margin: 0;
    padding: 0;
    background: url(../../assets/image/home/bg.png) no-repeat;
    background-size: 100% 100%;
    position: relative;

    .top-bottom-bg {
        position: absolute;
        height: 100%;
        width: 100%;
        background: url(../../assets/image/home/top-bottom-bg.png) no-repeat;
        background-size: 100% 100%;
        z-index: 10;
    }

    .home_warp_map {
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        position: absolute;
        z-index: 9;
    }

    .home_warp_bottom {
        position: absolute;
        z-index: 10;
        bottom: 0;
        left: 50%;
        transform: translate(-50%, 0);
        width: 50%;
        background: url(../../assets//image//home/bottom1.png) no-repeat;
        background-size: inherit;
    }


}
</style>