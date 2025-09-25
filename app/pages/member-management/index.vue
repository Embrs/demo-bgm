<script setup lang="ts">
// -- 引入 --------------------------------------------------------------------------------------------
import { ref, reactive } from 'vue';
import MemberForm from '~/components/member-form.vue';

// -- 資料 --------------------------------------------------------------------------------------------
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
});

/**
 * 會員列表假資料
 */
const tableData = ref([
  { id: 1, name: '張三', email: 'zhangsan@example.com', registrationDate: '2023-01-15', status: '啟用' },
  { id: 2, name: '李四', email: 'lisi@example.com', registrationDate: '2023-02-20', status: '停用' },
  { id: 3, name: '王五', email: 'wangwu@example.com', registrationDate: '2023-03-10', status: '啟用' },
  { id: 4, name: '趙六', email: 'zhaoliu@example.com', registrationDate: '2023-04-05', status: '啟用' },
]);

/**
 * 搜尋表單資料
 */
const searchForm = reactive({
  name: '',
  email: '',
});

/**
 * 控制表單對話框的顯示
 * @type {Ref<boolean>}
 */
const isDialogVisible = ref(false);

/**
 * 當前正在編輯的會員資料
 * @type {Ref<any>}
 */
const currentMember = ref(null);

// -- 接收事件 -----------------------------------------------------------------------------------------
/**
 * 點擊搜尋
 */
const onClickSearch = () => {
  console.log('Searching with:', searchForm);
  ElMessage.info('執行搜尋');
};

/**
 * 點擊重設
 */
const onClickReset = () => {
  searchForm.name = '';
  searchForm.email = '';
  console.log('Search form reset');
  ElMessage.info('重設搜尋條件');
};

/**
 * 點擊新增會員
 */
const onClickAdd = () => {
  currentMember.value = null;
  isDialogVisible.value = true;
};

/**
 * 點擊編輯
 * @param {object} row - 該行資料
 */
const onClickEdit = (row: any) => {
  currentMember.value = { ...row };
  isDialogVisible.value = true;
};

/**
 * 點擊刪除
 * @param {object} row - 該行資料
 */
const onClickDelete = (row: any) => {
  ElMessageBox.confirm(
    `確定要刪除會員 "${row.name}" 嗎？此操作無法復原。`,
    '警告',
    {
      confirmButtonText: '確定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    const index = tableData.value.findIndex(item => item.id === row.id);
    if (index !== -1) {
      tableData.value.splice(index, 1);
      ElMessage.success('刪除成功');
    }
  }).catch(() => {
    ElMessage.info('已取消刪除');
  });
};

/**
 * 處理表單提交
 * @param {object} formData - 表單回傳的資料
 */
const onFormSubmit = (formData: any) => {
  if (formData.id) {
    // 更新
    const index = tableData.value.findIndex(item => item.id === formData.id);
    if (index !== -1) {
      tableData.value[index] = { ...tableData.value[index], ...formData };
      ElMessage.success('更新成功');
    }
  } else {
    // 新增
    const newId = tableData.value.length > 0 ? Math.max(...tableData.value.map(item => item.id)) + 1 : 1;
    tableData.value.push({
      ...formData,
      id: newId,
      registrationDate: new Date().toISOString().split('T')[0], // 模擬註冊日期
    });
    ElMessage.success('新增成功');
  }
  isDialogVisible.value = false;
};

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
.MemberManagementPage
  //- -- 頁面標題 --
  h1.MemberManagementPage__title 會員管理

  //- -- 搜尋與操作區 --
  ElCard.MemberManagementPage__toolbar(shadow="never")
    ElForm(:inline="true" :model="searchForm" class="dark-form")
      ElFormItem(label="姓名")
        ElInput(v-model="searchForm.name" placeholder="請輸入姓名" maxlength="200")
      ElFormItem(label="Email")
        ElInput(v-model="searchForm.email" placeholder="請輸入Email" maxlength="200")
      ElFormItem
        ElButton(type="primary" @click="onClickSearch") 搜尋
        ElButton(@click="onClickReset") 重設
    ElButton(type="primary" @click="onClickAdd") 新增會員

  //- -- 會員列表 --
  ElCard.MemberManagementPage__table-card(shadow="never")
    ElTable(:data="tableData" stripe style="width: 100%" class="dark-table")
      ElTableColumn(prop="id" label="ID" width="80")
      ElTableColumn(prop="name" label="姓名" width="180")
      ElTableColumn(prop="email" label="Email")
      ElTableColumn(prop="registrationDate" label="註冊日期" width="180")
      ElTableColumn(prop="status" label="狀態" width="100")
        template(#default="{ row }")
          ElTag(:type="row.status === '啟用' ? 'success' : 'danger'" effect="dark") {{ row.status }}
      ElTableColumn(label="操作" width="180")
        template(#default="{ row }")
          ElButton(size="small" type="primary" link @click="onClickEdit(row)") 編輯
          ElButton(size="small" type="danger" link @click="onClickDelete(row)") 刪除

  //- -- 新增/編輯對話框 --
  MemberForm(
    v-model:visible="isDialogVisible"
    :member-data="currentMember"
    @submit="onFormSubmit"
  )

</template>

<style lang="scss" scoped>
// -- 佈局 --------------------------------------------------------------------------------------------
.MemberManagementPage {
  // 頁面容器
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

// -- 組件 --------------------------------------------------------------------------------------------
.MemberManagementPage__title {
  // 頁面標題
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #fff;
  text-shadow: 0 0 10px rgba(79, 172, 247, 0.5);
}

.MemberManagementPage__toolbar {
  // 工具列容器
  margin-bottom: 24px;
  background-color: rgba(25, 26, 46, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;

  :deep(.el-card__body) {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

.MemberManagementPage__table-card {
  // 表格容器
  background-color: rgba(25, 26, 46, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  overflow: hidden;

  :deep(.el-card__body) {
    padding: 0;
  }
}

// -- 深色主題表單與表格 --
:deep(.dark-form) {
  .el-form-item__label {
    color: #a6aebb;
  }
  .el-input__wrapper {
    background-color: rgba(0, 0, 0, 0.2);
    box-shadow: none;
  }
  .el-input__inner {
    color: #fff;
  }
}

:deep(.dark-table) {
  --el-table-tr-bg-color: transparent;
  --el-table-border-color: rgba(255, 255, 255, 0.1);
  --el-table-header-bg-color: rgba(255, 255, 255, 0.05);
  --el-table-header-text-color: #e0e0e0;
  --el-table-text-color: #a6aebb;
  --el-table-row-hover-bg-color: rgba(255, 255, 255, 0.05);

  background-color: transparent;

  .el-table__header-wrapper th {
    background-color: var(--el-table-header-bg-color);
  }
}
</style>