<template>

    <div class="comend_warp">
        <ul class="comend_warp_uls">

            <li class="comend_warp_uls_lis">
                <span class="li_label">所属区域:</span>
                <span class="li_value">{{ activeItem.regionName }}</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">具体位置:</span>
                <span class="li_value">{{ activeItem.detailedAddress }}</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">经度:</span>
                <span class="li_value">{{ activeItem.lgtd }}</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">纬度:</span>
                <span class="li_value">{{ activeItem.lttd }}</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">装机台数:</span>
                <span class="li_value">{{ activeItem.installedUnitCount }}</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">装机功率经(kw):</span>
                <span class="li_value">{{ activeItem.installedPower }}</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">设计流量(m³/s):</span>
                <span class="li_value">{{ activeItem.designFlow }}</span>
            </li>


            
             <li class="comend_warp_uls_lis">
                <span class="li_label">受益面积(km²):</span>
                <span class="li_value">{{ activeItem.benefitArea }}</span>
            </li>


             <li class="comend_warp_uls_lis">
                <span class="li_label">开机水位(m):</span>
                <span class="li_value">{{ activeItem.startupWaterLevel }}</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">高程系统:</span>
                <span class="li_value">{{ activeItem.elevationSys }}</span>
            </li>
        </ul>
    </div>
</template>


<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const props = defineProps({
    activerow: {
        type: Object,
        requirred: true
    }
});
const activeItem = ref(props.activerow)
onMounted(() => {
    console.log(props.activerow, activeItem.value)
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