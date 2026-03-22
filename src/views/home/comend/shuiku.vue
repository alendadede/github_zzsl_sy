<template>

    <div class="shipin_warp">

        <div class="shipin_warp_top">
            <el-radio-group v-model="topradio" size="small">
                <el-radio-button :label="item.label" :value="item.value" v-for="item in topradioList" />
            </el-radio-group>

            <div class="shipin_warp_top_comend">
                  <top1  v-if="topradio ===1"/>
                  <top2  v-if="topradio ===2"/>
                  <top3  v-if="topradio ===3"/>
                  <top4  v-if="topradio ===4"/>
            </div>
        </div>


        <div class="shipin_warp_top">
            <el-radio-group v-model="topradio1" size="small">
                <el-radio-button :label="item.label" :value="item.value" v-for="item in topradio1List" />
            </el-radio-group>

            <div class="shipin_warp_top_comend">
                <bottom1 :activeItem="activeItem" v-if="topradio1 ==1" />
                <bottom2 :activeItem="activeItem" v-if="topradio1 ==2" />
                <bottom3 :activeItem="activeItem" v-if="topradio1 ==3" />
            </div>
        </div>




    </div>

</template>
<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import top1 from './shuiku/top1.vue'
import top2 from './shuiku/top2.vue'
import top3 from './shuiku/top3.vue'
import top4 from './shuiku/top4.vue'
import bottom1 from './shuiku/bottom1.vue'
import bottom2 from './shuiku/bottom2.vue'
import bottom3 from './shuiku/bottom3.vue'
const props = defineProps({
    activerow: {
        type: Object,
        requirred: true
    }
});

const activeItem = ref(props.activerow)

const topradio = ref(1)
const topradio1 = ref(1)
const topradio1List = ref([
    {
        value: 1,
        label: "水库基础信息"
    },
    {
        value: 2,
        label: "特征指标"
    },
    {
        value: 3,
        label: "防汛责任人"
    }
])
const topradioList = ref([
    {
        value: 1,
        label: "雨情监测"
    },
    {
        value: 2,
        label: "水情监测"
    },
    {
        value: 3,
        label: "大坝安全监测"
    },
    {
        value: 4,
        label: "视频图像监控"
    }
])
onMounted(() => {
    console.log(props.activerow, 'props.activerow')
})
</script>


<style lang="less" scoped>
.shipin_warp {
    height: 29rem;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    overflow-y: auto;

    .shipin_warp_top {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        height: 20rem;
        width: 100%;
        align-content: flex-start;

        .shipin_warp_top_comend {
            width: 100%;
            height:calc(100% - 50px)
        }
    }
}
</style>