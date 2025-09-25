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
  ElContainer.AdminLayout__container
    //- -- 側邊欄 --
    ElAside.AdminLayout__aside(:width="isCollapsed ? '64px' : '200px'")
      .AdminLayout__logo
        img(src="/logo.svg" alt="Logo")
        span(v-if="!isCollapsed") 後台管理

      ElMenu(
        default-active="/dashboard"
        :collapse="isCollapsed"
        :router="true"
        background-color="#001529"
        text-color="#ffffffb3"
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
              ElAvatar(src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png")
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
}

.AdminLayout__container {
  // Container
  height: 100%;
}

.AdminLayout__aside {
  // 側邊欄
  background-color: #001529;
  transition: width 0.3s;
  overflow-x: hidden;

  .el-menu {
    border-right: none;
  }
}

.AdminLayout__header {
  // 頂部 Header
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  border-bottom: 1px solid #dcdfe6;
}

.AdminLayout__main {
  // 主要內容區
  background-color: #f0f2f5;
  padding: 20px;
}


// -- 組件 --------------------------------------------------------------------------------------------
.AdminLayout__logo {
  // Logo
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px;
  color: #fff;
  font-size: 20px;
  font-weight: 600;
  overflow: hidden;

  img {
    height: 32px;
    width: 32px;
    margin-right: 12px;
  }
}

.AdminLayout__header-left {
  // Header 左側
  display: flex;
  align-items: center;
  font-size: 22px;
  cursor: pointer;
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
  margin-left: 8px;
  color: #303133;
}
</style>