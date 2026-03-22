<template>
  <div class="comend_warp">
     <video ref="myvideo" muted="muted" autoplay="autoplay" loop="loop" width="100%" height="100%" >
          <source :src="videoUrl" type="video/mp4">
        </video>
  </div>
    
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const videoUrl = ref('data/video/bsg.mp4')
const myvideo = ref(null)
</script>


<style lang="less" scoped>
.comend_warp {
    height: 100%;
    width: 100%;
    margin-top: 10px;
}
</style>

