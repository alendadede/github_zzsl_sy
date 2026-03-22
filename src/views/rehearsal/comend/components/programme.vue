<template>
    <div class="area-dialog global-dialog mark-dialog">
        <div class="header">
            <div class="title">
                <img src="@/assets/image/global/d-header.png" alt="">
                <span>新增预演方案</span>
            </div>
            <div class="close" @click="closeDialogbtn"></div>
        </div>
        <div class="header-bottom"></div>

        <div class="content">
            <div v-if="status == 0" class="one-bg">

            </div>
            <div v-if="status == 1" class="two-bg">

            </div>
            <div @click="changeImg" class="one"></div>
            <div @click="changeImg2" class="two"></div>
        </div>
    </div>
</template>

<!-- <script setup>

</script> -->
<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
const status = ref(0)
const emit = defineEmits(['closeDialog'])
const changeImg = () => {
    status.value = 1
}
const changeImg2 = () => {
    emit("closeDialog");
}
const closeDialogbtn = () => {
    emit("closeDialog");
}
</script>

<style lang="less" scoped>
.mark-dialog {
    position: relative;
    background: none !important;
    background-color: #104276 !important;

    .one-bg {
        height: 500px;
        background: url('@/assets/image/home/one.png') no-repeat;
        background-size: 100% 100%;
    }

    .two-bg {
        height: 270px;
        background: url('@/assets/image/home/two.png') no-repeat;
        background-size: 100% 100%;
    }

    .one {
        cursor: pointer;
        position: absolute;
        left: 50%;
        bottom: 63px;
        width: 60px;
        height: 20px;
        // background-color: red;
        transform: translateX(-30px);
    }

    .two {
        cursor: pointer;
        position: absolute;
        left: 50%;
        top: 260px;
        width: 60px;
        height: 20px;
        // background-color: red;
        transform: translateX(6px);
    }
}

.area-dialog {
    position: absolute;
    left: 600px;
    top: 40px;
    height: 605px;
    width: 750px;

    .content {
        margin-top: 20px;

    }
}
</style>