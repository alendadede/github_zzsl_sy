<template>
  <div class="rehearsal-page">
    <LEFT />
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import LEFT from './comend/left.vue';

</script>
<style lang="less">
.rehearsal-page {
  pointer-events: all;

}
</style>