<template>
  <div class="bottom-menu1">
    <!-- 一级菜单 -->
    <div @click="changeRoute(option, i)" :class="i == 2 ? 'mark-item' : 'menu-item'" v-for="(option, i) in menuList"
      :key="i"
      :style="{ 'background': 'url(' + `${menuIndex === i ? option.curImg : option.img}` + ') no-repeat center', backgroundSize: '100% 100%' }">
      <div class="name" :class="menuIndex === i ? 'active' : ''">
        {{ option.name }}
      </div>
    </div>
    <!-- 二级菜单 -->
    <div class="bottom-menu" v-if="showSub && menuIndex == 0">
      <div @click="changeMenu(option, i)" class="sub-menu-item" v-for="(option, i) in subMenuList" :key="i"
        :class="subMenuIndex === i ? 'active_cls' : ''">
        <div class="name" :class="subMenuIndex === i ? 'active' : ''">{{ option.name }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import bottome_bg from '@/assets/image/home/bottome-bg.png'
import bottom_bg_active from '@/assets/image/home/bottom-bg-active.png'
import bottom_center from '@/assets/image/home/bottom-center.png'
import { useRouter } from 'vue-router';
const router = useRouter();
// const emit = defineEmits(['menuBtnClickfun',]);
const menuIndex = ref(2)
const subMenuIndex = ref('')
const leftHandleIndex = ref(-1)
// const subMenuList = ref(['降水预报', '洪水预报'])
const subMenuList = ref([
 {
    name: '降水预报',
    path: 'prediction',
    img: bottome_bg,
    curImg: bottom_bg_active
  },
   {
    name: '洪水预报',
    path: 'hsprediction',
    img: bottome_bg,
    curImg: bottom_bg_active
  }
])
const showSub = ref(true)
const menuList = ref([
  {
    name: '防洪预报',
    path: 'prediction',
    img: bottome_bg,
    curImg: bottom_bg_active
  },
  {
    name: '防洪预警',
    path: 'earlyWarning',
    img: bottome_bg,
    curImg: bottom_bg_active
  },
  {
    name: '防洪一张图',
    path: 'aPicture',
    img: bottom_center,
    curImg: bottom_center
  },
  {
    name: '防洪预演',
    path: 'rehearsal',
    img: bottome_bg,
    curImg: bottom_bg_active
  },
  {
    name: '防洪预案',
    path: 'reservePlan',
    img: bottome_bg,
    curImg: bottom_bg_active
  }
])

// 一级菜单切换
const changeRoute = (data, index) => {
  //防洪预报等二级菜单出现 停止跳转
  subMenuIndex.value = ''
  menuIndex.value = index
  if (index == 0) {

    subMenuIndex.value = ''
    showSub.value = true
    return

  }

  if (data.path === 'aPicture') {
    leftHandleIndex.value = 2
  } else {
    leftHandleIndex.value = -1
  }
  router.push(`/home/${data.path}`)

}


const changeMenu = (data, index) => {
  subMenuIndex.value = index
   router.push(`/home/${data.path}`)
}

onMounted(() => {

})
</script>

<style lang="less" scoped>
.bottom-menu1 {
  pointer-events: all;
  position: absolute;
  width: 800px;
  bottom: 30px;
  left: calc(50% - 400px);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  z-index: 99;

  .menu-item {
    cursor: pointer;
    width: 160px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: 100% 100% !important;

    >.name {
      font-size: 18px;
      color: #ccc;
      line-height: 40px;
      text-shadow: 0px 0px 5px rgba(30, 198, 255, 0.8);
    }

    >.active {
      color: #fff;
      font-weight: 700;
      font-size: 21px;
    }
  }

  .mark-item {
    cursor: pointer;
    width: 95px;
    height: 85px;
    transform: translateY(-20px);
    background-size: 100% 100% !important;

    .name {
      margin: 0 auto;
      width: 110px;
      text-align: center;
      font-size: 20px;
      color: #ccc;
      line-height: 40px;
      text-shadow: 0px 0px 5px rgba(30, 198, 255, 0.8);
      transform: translateX(-8px) translateY(70px);
    }

    .active {
      font-weight: 700;
      color: #fff;
      font-size: 21px;
    }
  }

  .bottom-menu {
    pointer-events: all;
    position: absolute;
    // width: 400px;
    bottom: 40px;
    left: calc(50% - 370px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    background: url("@/assets/image/home/bottom-child-menu.png") no-repeat;
    background-size: 100% 100%;

    .sub-menu-item {
      cursor: pointer;
      width: 125px;
      height: 35px;
      display: flex;
      align-items: center;
      justify-content: center;

      .name {
        font-size: 16px;
        color: #ffffff;
        line-height: 21px;
        text-shadow: 0px 0px 5px rgba(30, 198, 255, 0.8);
      }

      .active {
        color: #ffe651;
        position: relative;

        &::before {
          position: absolute;
          left: -16px;
          top: 4px;
          content: "";
          display: inline-block;
          width: 12px;
          height: 12px;
          background: url("@/assets/image/home/icon_child.png") no-repeat;
          background-size: 100% 100%;
        }
      }
    }

    .active_cls {
      background: url("@/assets/image/home/select_tab_child.png") no-repeat;
      background-size: 100% 100%;
    }
  }
}
</style>