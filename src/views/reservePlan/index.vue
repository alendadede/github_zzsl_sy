<template>
  <div class="reserve-plan-page">
    <LEFT />
    <RIGHT />
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import LEFT from './comend/left.vue'
import RIGHT from "./comend/right.vue";

</script>

<style lang="less">
.reserve-plan-page {
  pointer-events: all;
  .r-btn {
    position: absolute;
    bottom: 20px;
    left: calc(50% - 70px);
  }
}
</style>