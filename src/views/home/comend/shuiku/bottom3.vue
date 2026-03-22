<template>

    <div class="comend_warp">
        <ul class="comend_warp_uls">
            <li v-for="(item,index) in userlist" :key="index" class="comend_warp_uls_lis">
                <div class="lis_user">
                    <img src="@/assets/image/user.png" alt="" style="width: 25px;margin-right:10px">
                    <span class="li_value">{{item.personTypeName}}</span>
                </div>

                 <div class="lis_user">
                   <span>姓名:</span>
                    <span class="li_value">{{item.name}}</span>
                </div>

                 <div class="lis_user">
                   <span>单位:</span>
                    <span class="li_value">{{item.unit}}</span>
                </div>

                 <div class="lis_user">
                   <span>职务:</span>
                    <span class="li_value">{{item.personTypeName}}</span>
                </div>

                <div class="lis_user">
                   <span>电话:</span>
                    <span class="li_value">{{item.phone}}</span>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from "vue";

const userlist = ref([
    {
        "unit": "党委委员",
        "phone": "19186999966",
        "position": "湖南省港航水利集团有限公司",
        "personType": "2",
        "personTypeName": "主管部门负责人",
        "name": "段元振",
        "year": 2025,
        "rs_ID": null
    },
    {
        "unit": "株洲市人民政府",
        "phone": "13507339106",
        "position": "副市长",
        "personType": "1",
        "personTypeName": "地方政府负责人",
        "name": "杨胜跃",
        "year": 2025,
        "rs_ID": null
    },
    {
        "unit": null,
        "phone": null,
        "position": null,
        "personType": "3",
        "personTypeName": "巡查责任人",
        "name": null,
        "year": 0,
        "rs_ID": null
    },
    {
        "unit": "总经理",
        "phone": "13607429968",
        "position": "湖南省港航水利集团有限公司攸县酒埠江水库分公司",
        "personType": "3",
        "personTypeName": "管理单位负责人",
        "name": "谭宗根",
        "year": 2025,
        "rs_ID": null
    }
])
</script>


<style lang="css" scoped>
.comend_warp {
    height: 100%;
    width: 100%;
    margin-top: 10px;
}

.comend_warp_uls {
    height: 100%;
    width: 80%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}

.comend_warp_uls_lis {
    width: 40%;
    color: #fff;
    list-style: none;
    border: 1px solid #09D8F2;
    padding: 10px;
    margin-top: 10px;
}

.lis_user{
    display: flex;
    align-items: center;
    height: 40px;
    width: 100%;
}

.li_value {
    margin-left: 15px;
    color: #09DDF1;
}
</style>