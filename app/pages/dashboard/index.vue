<script setup lang="ts">
// -- 引入 --------------------------------------------------------------------------------------------
import {
  User,
  ShoppingCart,
  ChatLineRound,
  Warning,
} from '@element-plus/icons-vue';

// -- 資料 --------------------------------------------------------------------------------------------
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
});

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
  ElRow(:gutter="20")
    ElCol(:span="6")
      ElCard(shadow="hover")
        .DashboardPage__card
          .DashboardPage__card-icon.is-blue
            ElIcon
              User
          .DashboardPage__card-content
            .DashboardPage__card-label 今日訪客
            .DashboardPage__card-value 1,234

    ElCol(:span="6")
      ElCard(shadow="hover")
        .DashboardPage__card
          .DashboardPage__card-icon.is-green
            ElIcon
              ShoppingCart
          .DashboardPage__card-content
            .DashboardPage__card-label 銷售額
            .DashboardPage__card-value ￥12,345

    ElCol(:span="6")
      ElCard(shadow="hover")
        .DashboardPage__card
          .DashboardPage__card-icon.is-orange
            ElIcon
              ChatLineRound
          .DashboardPage__card-content
            .DashboardPage__card-label 新訊息
            .DashboardPage__card-value 56

    ElCol(:span="6")
      ElCard(shadow="hover")
        .DashboardPage__card
          .DashboardPage__card-icon.is-red
            ElIcon
              Warning
          .DashboardPage__card-content
            .DashboardPage__card-label 待辦事項
            .DashboardPage__card-value 12

</template>

<style lang="scss" scoped>
// -- 佈局 --------------------------------------------------------------------------------------------
.DashboardPage {
  // 頁面容器
}

// -- 組件 --------------------------------------------------------------------------------------------
.DashboardPage__title {
  // 頁面標題
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #303133;
}

.DashboardPage__card {
  // 數據卡片
  display: flex;
  align-items: center;
}

.DashboardPage__card-icon {
  // 卡片圖示
  font-size: 40px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  margin-right: 16px;
  color: #fff;

  &.is-blue {
    background-color: #409eff;
  }
  &.is-green {
    background-color: #67c23a;
  }
  &.is-orange {
    background-color: #e6a23c;
  }
  &.is-red {
    background-color: #f56c6c;
  }
}

.DashboardPage__card-content {
  // 卡片內容
  display: flex;
  flex-direction: column;
}

.DashboardPage__card-label {
  // 卡片標籤
  font-size: 14px;
  color: #909399;
  margin-bottom: 4px;
}

.DashboardPage__card-value {
  // 卡片數值
  font-size: 22px;
  font-weight: bold;
  color: #606266;
}
</style>