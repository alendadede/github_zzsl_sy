<template>
  <div class="rehearsal-page">
    <LEFT />
    <RIGHT />
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import LEFT from './comend/left.vue';
import RIGHT from './comend/right.vue'

</script>
<style lang="less">
.rehearsal-page {
  pointer-events: all;

}
</style>