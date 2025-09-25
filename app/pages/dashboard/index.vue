<script setup lang="ts">
// -- 引入 --------------------------------------------------------------------------------------------
import {
  User,
  Coin,
  MessageBox,
  List,
} from '@element-plus/icons-vue';

// -- 資料 --------------------------------------------------------------------------------------------
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
});

const summaryData = ref([
  { title: '今日訪客', value: '1,234', icon: User, color: '#409eff' },
  { title: '銷售額', value: '￥12,345', icon: Coin, color: '#67c23a' },
  { title: '新訊息', value: '56', icon: MessageBox, color: '#e6a23c' },
  { title: '待辦事項', value: '12', icon: List, color: '#f56c6c' },
]);

// -- 接收事件 -----------------------------------------------------------------------------------------
// (目前無...)

// -- 流程 --------------------------------------------------------------------------------------------
// (目前無...)

// -- 函式 --------------------------------------------------------------------------------------------
// (目前無...)

// -- Api ---------------------------------------------------------------------------------------------
// (目前無...)

// -- 生命週期 -----------------------------------------------------------------------------------------
// (目前無...)

// -- 發送事件 -----------------------------------------------------------------------------------------
// (目前無...)

// -- 對外暴露 -----------------------------------------------------------------------------------------
// (目前無...)
</script>

<template lang="pug">
.DashboardPage
  //- -- 頁面標題 --
  h1.DashboardPage__title Dashboard

  //- -- 數據卡片區 --
  ElRow(:gutter="24")
    ElCol(
      v-for="(item, index) in summaryData"
      :key="index"
      :span="6"
    )
      .DashboardPage__card
        .DashboardPage__card-icon(:style="{ backgroundColor: item.color }")
          ElIcon
            component(:is="item.icon")
        .DashboardPage__card-content
          .DashboardPage__card-label {{ item.title }}
          .DashboardPage__card-value {{ item.value }}

</template>

<style lang="scss" scoped>
// -- 佈局 --------------------------------------------------------------------------------------------
.DashboardPage {
  // 頁面容器
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

// -- 組件 --------------------------------------------------------------------------------------------
.DashboardPage__title {
  // 頁面標題
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #fff;
  text-shadow: 0 0 10px rgba(79, 172, 247, 0.5);
}

.DashboardPage__card {
  // 數據卡片 (毛玻璃效果)
  display: flex;
  align-items: center;
  padding: 24px;
  border-radius: 12px;
  background-color: rgba(25, 26, 46, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  }
}

.DashboardPage__card-icon {
  // 卡片圖示
  font-size: 32px;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-right: 20px;
  color: #fff;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
}

.DashboardPage__card-content {
  // 卡片內容
  display: flex;
  flex-direction: column;
}

.DashboardPage__card-label {
  // 卡片標籤
  font-size: 14px;
  color: #a6aebb;
  margin-bottom: 8px;
}

.DashboardPage__card-value {
  // 卡片數值
  font-size: 26px;
  font-weight: bold;
  color: #fff;
}
</style>