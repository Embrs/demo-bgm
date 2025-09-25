<script setup lang="ts">
// -- 引入 --------------------------------------------------------------------------------------------
import { ref, nextTick, onMounted } from 'vue';
import type { ElTree } from 'element-plus';

// -- 資料 --------------------------------------------------------------------------------------------
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
});

/**
 * Tree DOM 元素
 * @type {Ref<InstanceType<typeof ElTree> | undefined>}
 */
const treeRef = ref<InstanceType<typeof ElTree>>();

/**
 * 權限樹狀結構資料
 */
const permissionData = [
  {
    id: 1,
    label: '頁面權限',
    children: [
      { id: 2, label: 'Dashboard' },
      { id: 3, label: '會員管理' },
      { id: 4, label: '操作人員管理' },
      { id: 5, label: '權限管理' },
    ],
  },
  {
    id: 6,
    label: '操作權限',
    children: [
      {
        id: 7,
        label: '會員管理',
        children: [
          { id: 8, label: '新增會員' },
          { id: 9, label: '編輯會員' },
          { id: 10, label: '刪除會員' },
        ],
      },
      {
        id: 11,
        label: '操作人員管理',
        children: [
          { id: 12, label: '新增操作人員' },
          { id: 13, label: '編輯操作人員' },
          { id: 14, label: '刪除操作人員' },
        ],
      },
    ],
  },
];

/**
 * 角色列表
 */
const roles = ref([
  { id: 1, name: '超級管理員', permissions: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
  { id: 2, name: '內容編輯', permissions: [1, 2, 3, 8, 9] },
  { id: 3, name: '檢視者', permissions: [1, 2, 3, 4, 5] },
]);

/**
 * 當前選擇的角色
 * @type {Ref<number | null>}
 */
const activeRoleId = ref<number | null>(1);

// -- 接收事件 -----------------------------------------------------------------------------------------
/**
 * 選擇不同角色
 * @param {number} roleId - 角色 ID
 */
const onRoleChange = (roleId: number) => {
  activeRoleId.value = roleId;
  const selectedRole = roles.value.find(role => role.id === roleId);
  if (selectedRole && treeRef.value) {
    treeRef.value.setCheckedKeys(selectedRole.permissions, false);
  }
};

/**
 * 點擊儲存權限
 */
const onClickSave = () => {
  if (activeRoleId.value && treeRef.value) {
    const checkedKeys = treeRef.value.getCheckedKeys();
    const halfCheckedKeys = treeRef.value.getHalfCheckedKeys();
    const allKeys = [...checkedKeys, ...halfCheckedKeys];

    const role = roles.value.find(r => r.id === activeRoleId.value);
    if (role) {
      role.permissions = allKeys as number[];
      console.log(`Saving permissions for ${role.name}:`, allKeys);
      ElMessage.success(`角色 ${role.name} 的權限已更新`);
    }
  }
};

// -- 流程 --------------------------------------------------------------------------------------------
// (目前無...)

// -- 函式 --------------------------------------------------------------------------------------------
// (目前無...)

// -- Api ---------------------------------------------------------------------------------------------
// (目前無...)

// -- 生命週期 -----------------------------------------------------------------------------------------
onMounted(async () => {
  // 初始化時設定第一個角色的權限
  await nextTick();
  onRoleChange(1);
});

// -- 發送事件 -----------------------------------------------------------------------------------------
// (目前無...)

// -- 對外暴露 -----------------------------------------------------------------------------------------
// (目前無...)
</script>

<template lang="pug">
.PermissionManagementPage
  //- -- 頁面標題 --
  h1.PermissionManagementPage__title 權限管理

  ElRow(:gutter="24")
    //- -- 角色列表 --
    ElCol(:span="8")
      ElCard(shadow="never" class="dark-card")
        template(#header)
          .clearfix
            span 角色列表
        .PermissionManagementPage__role-list
          ElRadioGroup(v-model="activeRoleId" @change="onRoleChange")
            ElRadioButton(
              v-for="role in roles"
              :key="role.id"
              :label="role.id"
            ) {{ role.name }}

    //- -- 權限設定 --
    ElCol(:span="16")
      ElCard(shadow="never" class="dark-card")
        template(#header)
          .clearfix
            span 權限設定
            ElButton(style="float: right;" type="primary" @click="onClickSave") 儲存權限
        .PermissionManagementPage__permission-tree
          ElTree(
            ref="treeRef"
            :data="permissionData"
            show-checkbox
            node-key="id"
            default-expand-all
            :props="{ children: 'children', label: 'label' }"
            class="dark-tree"
          )

</template>

<style lang="scss" scoped>
// -- 佈局 --------------------------------------------------------------------------------------------
.PermissionManagementPage {
  // 頁面容器
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

// -- 組件 --------------------------------------------------------------------------------------------
.PermissionManagementPage__title {
  // 頁面標題
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #fff;
  text-shadow: 0 0 10px rgba(79, 172, 247, 0.5);
}

.dark-card {
  // 深色卡片
  background-color: rgba(25, 26, 46, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  color: #fff;

  :deep(.el-card__header) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    color: #e0e0e0;
  }
}

.PermissionManagementPage__role-list {
  // 角色列表
  .el-radio-group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .el-radio-button {
    width: 100%;
    margin-bottom: 10px;
    :deep(.el-radio-button__inner) {
      width: 100%;
      border-radius: 4px !important;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background-color: rgba(0, 0, 0, 0.2);
      color: #a6aebb;
      box-shadow: none;
    }
    :deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
      background-color: #4facf7;
      border-color: #4facf7;
      color: #fff;
      box-shadow: 0 0 10px rgba(79, 172, 247, 0.5);
    }
  }
}

.PermissionManagementPage__permission-tree {
  // 權限樹
  :deep(.dark-tree) {
    background-color: transparent;
    color: #a6aebb;
    .el-tree-node__content:hover {
      background-color: rgba(255, 255, 255, 0.05);
    }
    .el-tree-node:focus > .el-tree-node__content {
      background-color: rgba(79, 172, 247, 0.2);
    }
  }
}
</style>