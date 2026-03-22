<template>
    <div class="comend_warp">

        <div class="comend_warp_left">
            <div class="comend_warp_left_header">
                <h3 class="wenti_info_h3">基本信息</h3>
                <el-button type="primary">{{ '问题数量' + activeItem.num }}</el-button>
            </div>
            <ul class="wenti_ul">
                <li class="wenti_lis">
                    <span class="li_label">问题类型:</span>
                    <span class="li_value">{{ activeItem.wttype }}</span>
                </li>

                <li class="wenti_lis">
                    <span class="li_label">问题描述:</span>
                    <span class="li_value">{{ activeItem.wtms }}</span>
                </li>

                <li class="wenti_lis">
                    <span class="li_label">反馈时间:</span>
                    <span class="li_value">{{ activeItem.fktime }}</span>
                </li>


                <li class="wenti_lis">
                    <span class="li_label">问题点位:</span>
                    <span class="li_value">{{ activeItem.wtdw }}</span>
                </li>
            </ul>


            <div class="comend_warp_left_header">
                <h3 class="wenti_info_h3">河湖信息</h3>
            </div>

            <ul>
                <li class="wenti_lis">
                    <span class="li_label">责任河(湖)长:</span>
                    <span class="li_value">{{ activeItem.zruser }}</span>
                </li>


                <li class="wenti_lis">
                    <span class="li_label">联系电话:</span>
                    <span class="li_value">{{ activeItem.phone }}</span>
                </li>

                <li class="wenti_lis">
                    <span class="li_label">责任河湖:</span>
                    <span class="li_value">{{ activeItem.zrhh }}</span>
                </li>
            </ul>


            <div class="comend_warp_left_header">
                <h3 class="wenti_info_h3">问题照片</h3>
            </div>

            <div>
                <img style="width: 100%;" src="../../../assets/image/wentii/wenti1.jpg" alt="">
            </div>
        </div>


        <div class="comend_warp_right">
            <el-timeline>
                <el-timeline-item v-for="(item, index) in activeItem.cldt" :key="index" :icon="MoreFilled"
                    :color="'#0bbd87'" size="large" :hollow="true">
                    <div class="time_line_top">
                        <div class="time_line_top_item item1">
                            <span :class="index === 0 ?'islast_item':'no_item'">{{ item.stats }}</span>
                            <span>{{ item.user }}</span>
                        </div>
                        <div  class="time_line_top_item">
                            <span>{{ item.time }}</span>

                            <span>河湖长</span>
                        </div>

                        <div class="time_line_mag">
                            {{ item.msg }}
                        </div>
                    </div>

                </el-timeline-item>
            </el-timeline>
        </div>
    </div>

</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import { MoreFilled } from '@element-plus/icons-vue'
const props = defineProps({
    activerow: {
        type: Object,
        requirred: true
    }
});


const activeItem = ref(props.activerow)
onMounted(() => {

})
</script>

<style lang="css" scoped>
.comend_warp {
    height: 600px;
    width: 100%;
    margin-top: 10px;
    color: #fff;
    overflow-y: auto;
    display: flex;
}

.comend_warp_left {
    width: 60%;
    padding: 0 10px;
}

.wenti_ul {
    padding: 0;
}

.comend_warp_left_header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.wenti_info_h3 {
    color: #09DDF1;
}

.li_label {
    width: 60px;
}

.li_value {
    margin-left: 15px;
    color: #09DDF1;
    display: block;
    text-align: left;
    width: calc(100% - 100px);
}

.wenti_lis {
    list-style: none;
    display: flex;
    margin-top: 10px;
}
.time_line_top{
   color: #fff; 
   margin-bottom: 20px;
}
.time_line_mag{
    width: 80%;
    min-height: 50px;
    background: #071024;
    border-radius: 5px;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}
.time_line_top_item{
    width: 80%;
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
}
.item1{
    font-weight: bolder;
    font-size: 18px;
    color: #09DDF1;
}
.no_item{
    color: rgb(236, 236, 9);
}
.islast_item{
    color: rgb(7, 235, 159);
}
</style>