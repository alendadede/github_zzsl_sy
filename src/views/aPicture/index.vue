<template>
  <div class="picture-page">
    <left :type="type" :contrastIndex="contrastIndex" />
    <rigth :type="type" :contrastIndex="contrastIndex" />
    <div class="weather-popup">
      <div class="poibg3"></div>
    </div>

    <div class="tuli" v-show="showTuli">
      <img src="@/assets/image/global/yanmo.png" alt="">
    </div>

    <div class="contrast-div" v-show="effectIndex > 5">
      <div :class="contrastIndex === 0 ? 'active' : 'default'" @click="changeTimeType(0)">工程建设后</div>
      <div :class="contrastIndex === 1 ? 'active' : 'default'" @click="changeTimeType(1)">工程建设前</div>
    </div>

    <!-- 淹没详情弹框 -->
    <div v-if="showYanmo" class="yanmo-poi" ref="yanmo">
      <div class="global-dialog">
        <div class="header">
          <div class="title">
            <span>淹没详情</span>
          </div>
          <div class="close" @click="closeDialog"></div>
        </div>
        <div class="header-bottom"></div>

        <div class="content">
          <el-form ref="form" label-width="80px" class="el-row global-form">
            <el-form-item v-for="(option, i) in yanmoPopData" :key="i" :label="`${option.name} :`"
              class="el-col el-col-23">
              {{ option.value }}
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import left from './comend/left.vue'
import rigth from './comend/right.vue'


const yanmoPopData = ref([])
const showYanmo = ref(false)
const effectIndex = ref(-1)

const type = ref('default')


// 淹没详情弹出框关闭按钮
const closeDialog = () => {

}
const changeTimeType = () => {

}

</script>



<style lang="less" scoped>
.picture-page {
  .tuli {
    position: absolute;
    bottom: 220px;
    left: 540px;
  }

  .contrast-div {
    position: absolute;
    bottom: 220px;
    right: 540px;
    font-size: 18px;
    pointer-events: all;

    .active {
      cursor: pointer;
      text-align: center;
      line-height: 46px;
      color: #fff;
      width: 146px;
      height: 46px;
      background: url("@/assets/image/home/bottom-bg-active.png") no-repeat;
      background-size: 100% 100%;
      font-size: 20px;
      font-weight: 800;
    }

    .default {
      cursor: pointer;

      text-align: center;
      line-height: 46px;
      color: #ccc;

      width: 146px;
      height: 46px;
      background: url("@/assets/image/home/bottome-bg.png") no-repeat;
      background-size: 100% 100%;
    }
  }
}
</style>