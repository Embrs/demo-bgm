<script setup lang="ts">
// -- 引入 --------------------------------------------------------------------------------------------
import { ref } from 'vue';
import {
  House,
  User,
  Setting,
  Lock,
  Expand,
  Fold,
} from '@element-plus/icons-vue';

// -- 資料 --------------------------------------------------------------------------------------------
/**
 * 側邊欄是否收合
 * @type {Ref<boolean>}
 */
const isCollapsed = ref(false);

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
.AdminLayout
  .AdminLayout__background
  ElContainer.AdminLayout__container
    //- -- 側邊欄 --
    ElAside.AdminLayout__aside(:width="isCollapsed ? '64px' : '220px'")
      .AdminLayout__logo
        img(src="/logo.svg" alt="Logo")
        span(v-if="!isCollapsed") Tech-Admin

      ElMenu(
        default-active="/dashboard"
        :collapse="isCollapsed"
        :router="true"
        background-color="transparent"
        text-color="#a6aebb"
        active-text-color="#ffffff"
      )
        //- -- Dashboard --
        ElMenuItem(index="/dashboard")
          ElIcon
            House
          template(#title) Dashboard

        //- -- 會員管理 --
        ElMenuItem(index="/member-management")
          ElIcon
            User
          template(#title) 會員管理

        //- -- 操作人員管理 --
        ElMenuItem(index="/operator-management")
          ElIcon
            Setting
          template(#title) 操作人員管理

        //- -- 權限管理 --
        ElMenuItem(index="/permission-management")
          ElIcon
            Lock
          template(#title) 權限管理

    //- -- 主內容區 --
    ElContainer
      ElHeader.AdminLayout__header
        .AdminLayout__header-left
          //- 收合按鈕
          ElIcon(@click="isCollapsed = !isCollapsed")
            template(v-if="isCollapsed")
              Expand
            template(v-else)
              Fold
        .AdminLayout__header-right
          //- 使用者頭像與下拉選單
          ElDropdown
            .AdminLayout__user-info
              ElAvatar(src="https://i.pravatar.cc/300")
              span.AdminLayout__username Admin
            template(#dropdown)
              ElDropdownMenu
                ElDropdownItem 帳號設定
                ElDropdownItem(divided) 登出

      ElMain.AdminLayout__main
        slot

</template>

<style lang="scss" scoped>
// -- 佈局 --------------------------------------------------------------------------------------------
.AdminLayout {
  // 整體佈局
  height: 100vh;
  overflow: hidden;
  position: relative;
}

.AdminLayout__background {
  // 動態漸層背景
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
  background-size: 400% 400%;
  animation: gradientAnimation 15s ease infinite;
  z-index: -1;
}

@keyframes gradientAnimation {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.AdminLayout__container {
  // Container
  height: 100%;
  background-color: transparent;
}

.AdminLayout__aside {
  // 側邊欄 (毛玻璃效果)
  backdrop-filter: blur(10px);
  background-color: rgba(25, 26, 46, 0.7);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);

  .el-menu {
    border-right: none;
  }
}

.AdminLayout__header {
  // 頂部 Header (毛玻璃效果)
  backdrop-filter: blur(10px);
  background-color: rgba(25, 26, 46, 0.7);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.AdminLayout__main {
  // 主要內容區
  background-color: transparent;
  padding: 24px;
}

// -- 組件 --------------------------------------------------------------------------------------------
.AdminLayout__logo {
  // Logo
  display: flex;
  align-items: center;
  justify-content: center;
  height: 64px;
  color: #fff;
  font-size: 20px;
  font-weight: 600;
  overflow: hidden;
  white-space: nowrap;

  img {
    height: 40px;
    width: 40px;
    margin-right: 12px;
    transition: transform 0.3s;
    &:hover {
      transform: rotate(360deg);
    }
  }
}

.el-menu-item {
  // 菜單項目
  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
  }
  &.is-active {
    background: linear-gradient(90deg, #4facf7, #00f2fe);
    box-shadow: 0 0 15px rgba(79, 172, 247, 0.5);
  }
}

.AdminLayout__header-left {
  // Header 左側
  display: flex;
  align-items: center;
  font-size: 22px;
  cursor: pointer;
  padding: 0 16px;
  &:hover {
    color: #4facf7;
  }
}

.AdminLayout__header-right {
  // Header 右側
  display: flex;
  align-items: center;
}

.AdminLayout__user-info {
  // 使用者資訊
  display: flex;
  align-items: center;
  cursor: pointer;
}

.AdminLayout__username {
  // 使用者名稱
  margin-left: 12px;
  color: #e0e0e0;
}
</style>