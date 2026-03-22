<template>
    <div class="comend_warp">
        <ul class="comend_warp_uls">
            <li class="comend_warp_uls_lis">
                <span class="li_label">水库名称:</span>
                <span class="li_value">{{ activeRow.projectName }}</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">水库代码:</span>
                <span class="li_value">{{ activeRow.projectId }}</span>
            </li>


            <li class="comend_warp_uls_lis">
                <span class="li_label">曾用名:</span>
                <span class="li_value"></span>
            </li>


            <li class="comend_warp_uls_lis">
                <span class="li_label">行政区划:</span>
                <span class="li_value">{{ activeRow.fullAdnm }}</span>
            </li>


            <li class="comend_warp_uls_lis">
                <span class="li_label">经度:</span>
                <span class="li_value">{{ activeRow.lgtd }}</span>
            </li>


            <li class="comend_warp_uls_lis">
                <span class="li_label">纬度:</span>
                <span class="li_value">{{ activeRow.lttd }}</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">所在流域:</span>
                <span class="li_value">{{ activeRow.adcd }}</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">所在水系:</span>
                <span class="li_value">{{ activeRow.rgnm }}</span>
            </li>

            <li class="comend_warp_uls_lis">
                <span class="li_label">所在河流名称:</span>
                <span class="li_value">湘江</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">所在乡镇和村:</span>
                <span class="li_value">{{ activeRow.town}}</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">水库类别:</span>
                <span class="li_value">其它</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">水库类型:</span>
                <span class="li_value">丘陵区水库</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">水库功能:</span>
                <span class="li_value"> 灌溉、养殖</span>
            </li>

              <li class="comend_warp_uls_lis">
                <span class="li_label">工程级别</span>
                <span class="li_value"> V</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">工程规模:</span>
                <span class="li_value"> 小(2)型</span>
            </li>

             <li class="comend_warp_uls_lis">
                <span class="li_label">所属昙敖行业部门:</span>
                <span class="li_value"> 水利部门</span>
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