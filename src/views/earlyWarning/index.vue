<template>
  <div class="early-warning">
    <LEFT></LEFT>
    <RIGHT></RIGHT>
  </div>
</template>``

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import LEFT from './comend/left.vue'
import RIGHT from "./comend/right.vue";

</script>

<style lang="less" scoped>
.early-warning{
  pointer-events: all;
}
</style>