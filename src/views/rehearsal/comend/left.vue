<template>
    <div class="page-left moudle_left">
        <div class="first-title">
            <div class="title">预演方案列表</div>
        </div>
        <div class="tag-btn">
            <div @click="handlerChange(index)" v-for="(item, index) in tabList" :key="item"
                :class="handlerTag == index ? 'mark-tag' : ''">{{ item }}</div>
        </div>
        <div class="search-form">
            <el-form ref="form" label-position="left" :model="form" label-width="80px" class="el-row global-form">
                <el-form-item label="重现期" class="el-col el-col-23">
                    <el-radio-group v-model="form.resource">
                        <el-radio label="20年一遇"></el-radio>
                        <el-radio label="50年一遇"></el-radio>
                        <el-radio label="500年一遇"></el-radio>
                        <el-radio label="5000年一遇"></el-radio>
                        <el-radio label="超标准"></el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="有无风险" class="el-col el-col-23">
                    <el-radio-group v-model="form.risk">
                        <el-radio label="全部"></el-radio>
                        <el-radio label="有风险"></el-radio>
                        <el-radio label="无风险"></el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="方案名称">
                    <el-input style="width:100%" v-model="form.name"></el-input>
                </el-form-item>
                <el-form-item label-width="0" class="el-col el-col-23 foot-btn-center-four">
                    <el-button size="mini" type="primary">重置</el-button>
                    <el-button size="mini" type="primary">查询</el-button>
                    <el-button size="mini" type="primary">方案比选</el-button>
                    <el-button @click="showProgramme" size="mini" type="primary">新增预演方案</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="second-title">预报场次
            <div class="bg"></div>
        </div>
        <div class="list no-scrollbar">
            <div class="item" v-for="(item, index) of list" :key="index">
                <div class="top">
                    <el-checkbox v-model="checked">20年一遇500立方米/秒自然泄洪</el-checkbox>
                    <div class="del"></div>
                </div>
                <div class="cont">
                    <div v-for="(child, key, i) of item.list" :key="i">
                        <span>{{ child.name }}</span>
                        <span>{{ child.value }}</span>
                    </div>
                </div>
                <div class="foot">
                    <div>方案详情</div>
                    <div>开始预演</div>
                </div>
            </div>
        </div>
        <programme v-if="showProgrammeStatus" @closeDialog="closeDialog" />
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";
import programme from './components/programme.vue'
const tabList = ref(['设计洪水', '预报预演', '自定义预演'])
const form = ref({
    resource: '',
    name: "",
    risk: ""
})
const handlerTag = ref(0)
const checked = ref('')
const showProgrammeStatus = ref(false)
const list = ref([
    {
        list: [
            { name: '方案类型:', value: '设计洪水' },
            { name: '有无风险:', value: '无风险' },
            { name: '创建时间:', value: '2023-08-22 08:00' },
            { name: '重现期:', value: '20年一遇' },
            { name: '计算状态:', value: '模型运行成功' },
        ]
    },
    {
        list: [
            { name: '方案类型:', value: '设计洪水' },
            { name: '有无风险:', value: '无风险' },
            { name: '创建时间:', value: '2023-08-22 08:00' },
            { name: '重现期:', value: '20年一遇' },
            { name: '计算状态:', value: '模型运行成功' },
        ]
    },
    {
        list: [
            { name: '方案类型:', value: '设计洪水' },
            { name: '有无风险:', value: '有风险' },
            { name: '创建时间:', value: '2023-08-22 08:00' },
            { name: '重现期:', value: '20年一遇' },
            { name: '计算状态:', value: '模型运行成功' },
        ]
    },
])

const showProgramme =()=>{
        showProgrammeStatus.value = true
}
const closeDialog = () => {
    showProgrammeStatus.value = false
}
const handlerChange = (index)=>{
    handlerTag.value = index
}
</script>

<style lang="less" scoped>
.page-left {
  color: #f5f9ff;
  width: 480px;
  position: absolute;
  left: 5px;

  .tag-btn {
    margin: 20px 0;
    display: flex;

    > div {
      cursor: pointer;
      width: 90px;
      height: 30px;
      line-height: 30px;
      text-align: center;
      background: #19395c;
      border: 1px solid #296fa4;
      font-family: MicrosoftYaHei;
      font-size: 14px;
      color: #ffffff;
      font-style: normal;
    }

    .mark-tag {
      width: 90px;
      height: 30px;
      background: linear-gradient(
        180deg,
        rgba(0, 75, 162, 0.33) 0%,
        #0081dd 100%
      );
      border-radius: 2px 0px 0px 2px;
      border: 1px solid #3e9fe9;
      font-family: MicrosoftYaHeiSemibold;
      font-size: 14px;
      color: #ffffff;
      text-align: center;
      font-style: normal;
    }
  }

  .list {
    height: 30rem;
    overflow-y: auto;

    > div {
      &:nth-child(3) {
        .cont > div {
          &:nth-child(2) span:nth-child(2) {
            color: rgba(238, 42, 42, 1);
          }
        }
      }
    }

    .item {
      border-bottom: 1px dotted rgba(74, 96, 111, 1);
      padding: 22px 0;

      .top {
        display: flex;
        justify-content: space-between;

        ::v-deep .el-checkbox {
          .el-checkbox__input {
            .el-checkbox__inner {
              background-color: transparent;
            }
          }

          .el-checkbox__label {
            font-family: MicrosoftYaHeiSemibold;
            font-size: 18px;
            color: #f0f6ff;
            font-style: normal;
          }
        }

        .del {
          cursor: pointer;
          width: 18px;
          height: 18px;
          background: url("@/assets/image/home/del.png") no-repeat;
          background-size: 100% 100%;
        }
      }

      .cont {
        display: flex;
        flex-wrap: wrap;

        div {
          width: 48%;
          margin: 10px 0;

          &:nth-child(2) {
            span:nth-of-type(2) {
              color: rgba(42, 238, 84, 1);
            }
          }

          span {
            &:nth-child(1) {
              display: inline-block;
              width: 70px;
              font-family: MicrosoftYaHei;
              font-size: 16px;
              color: #dfebfb;
              text-align: right;
              font-style: normal;
              margin-right: 8px;
            }

            &:nth-child(2) {
              font-family: MicrosoftYaHeiSemibold;
              font-size: 16px;
              color: #ffffff;
              text-align: left;
              font-style: normal;
            }
          }
        }
      }

      .foot {
        display: flex;
        justify-content: flex-end;

        div {
          cursor: pointer;
          width: 110px;
          height: 35px;
          line-height: 35px;
          background: rgba(0, 56, 107, 0.5);
          border-radius: 2px;
          border: 1px solid #1f73b8;
          font-family: MicrosoftYaHei;
          font-size: 16px;
          color: #69bbff;
          text-align: center;
          font-style: normal;
          margin-left: 20px;
        }
      }
    }
  }
}
</style>