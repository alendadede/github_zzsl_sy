<template>

     <div class="comend_warp">
           <ul class="comend_warp_uls">

             <li class="comend_warp_uls_lis">
                <span class="li_label">坝址以上控制流域面积:</span>
                <span class="li_value">0.240km3</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">多年平均径流量:</span>
                <span class="li_value">-1.00万m</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">前汛期限制水位:</span>
                <span class="li_value"></span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">设计洪水标准:</span>
                <span class="li_value">5.00%</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">校核洪水标准:</span>
                <span class="li_value">0.50%</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">主汛期限制水位:</span>
                <span class="li_value">94.90</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">设计洪水流量:</span>
                <span class="li_value">1.86m3/s</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">校核洪水流量:</span>
                <span class="li_value">2.95m3/s</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">后汛期限制水位:</span>
                <span class="li_value">94.90</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">计洪水位时最大泄洪流量:</span>
                <span class="li_value">-1.00</span>
            </li>


             <li class="comend_warp_uls_lis">
                <span class="li_label">总库容:</span>
                <span class="li_value">10.80万m3</span>
            </li>


             <li class="comend_warp_uls_lis">
                <span class="li_label">调节库容:</span>
                <span class="li_value">-1.00万m3</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">设计洪水位:</span>
                <span class="li_value">95.25m</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">校核洪水位:</span>
                <span class="li_value">95.42m</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">正常蓄水位:</span>
                <span class="li_value">94.90m</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">防洪高水位:</span>
                <span class="li_value">-1.00m</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">死水位:</span>
                <span class="li_value">90.30m</span>
            </li>

            
            <li class="comend_warp_uls_lis">
                <span class="li_label">前汛期开始月日:</span>
                <span class="li_value">0501</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">前汛期结束月日:</span>
                <span class="li_value">0430</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">后汛期开始时间:</span>
                <span class="li_value">0801</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">后汛期结束时间:</span>
                <span class="li_value">0930</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">防洪库容(10'm3):</span>
                <span class="li_value">-1.00</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">死库容(10“m3):</span>
                <span class="li_value">0.80</span>
            </li>
           </ul>
     </div>
</template>


<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const props = defineProps({
    activeItem: {
        type: Object,
        requirred: true
    }
});
const activeRow = ref(props.activeItem)
onMounted(() => {

})
</script>



<style lang="css" scoped>
.comend_warp {
    height: 100%;
    width: 80%;
    margin-top: 10px;
}

.comend_warp_uls {
    height: 100%;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
}

.comend_warp_uls_lis {
    width: 50%;
    height: 40px;
    color: #fff;
    list-style: none;
}

.li_value {
    margin-left: 15px;
    color: #09DDF1;
}
</style>