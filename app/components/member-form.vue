<script setup lang="ts">
// -- 引入 --------------------------------------------------------------------------------------------
import { reactive, ref, watch } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';

// -- 資料 --------------------------------------------------------------------------------------------
/**
 * 組件 Props
 */
type Props = {
  visible: boolean;
  memberData?: any;
};
const props = withDefaults(defineProps<Props>(), {
  visible: false,
  memberData: null,
});

/**
 * 表單 DOM 元素
 */
const formRef = ref<FormInstance>();

/**
 * 表單資料
 */
const formModel = reactive({
  id: null,
  name: '',
  email: '',
  status: '啟用',
});

/**
 * 表單驗證規則
 */
const formRules = reactive<FormRules>({
  name: [{ required: true, message: '請輸入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '請輸入Email', trigger: 'blur' },
    { type: 'email', message: '請輸入有效的Email格式', trigger: ['blur', 'change'] },
  ],
  status: [{ required: true, message: '請選擇狀態', trigger: 'change' }],
});

/**
 * 是否為編輯模式
 * @returns {boolean}
 */
const isEditMode = computed(() => !!props.memberData);

// -- 接收事件 -----------------------------------------------------------------------------------------
/**
 * 監聽 props.memberData 來填充表單
 */
watch(() => props.memberData, (newVal) => {
  if (newVal) {
    formModel.id = newVal.id;
    formModel.name = newVal.name;
    formModel.email = newVal.email;
    formModel.status = newVal.status;
  } else {
    // 重設表單
    formRef.value?.resetFields();
    formModel.id = null;
  }
});

/**
 * 點擊確認按鈕
 */
const onClickConfirm = async () => {
  if (!formRef.value) return;
  const isValid = await formRef.value.validate();
  if (isValid) {
    emit('submit', { ...formModel });
  }
};

/**
 * 關閉對話框時的處理
 */
const onDialogClose = () => {
  formRef.value?.resetFields();
  emit('update:visible', false);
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
type Emit = {
  (e: 'update:visible', value: boolean): void;
  (e: 'submit', data: any): void;
};
const emit = defineEmits<Emit>();

// -- 對外暴露 -----------------------------------------------------------------------------------------
// (目前無...)
</script>

<template lang="pug">
.MemberForm
  ElDialog(
    :model-value="visible"
    :title="isEditMode ? '編輯會員' : '新增會員'"
    width="500px"
    @close="onDialogClose"
  )
    ElForm(ref="formRef" :model="formModel" :rules="formRules" label-width="80px")
      //- -- 姓名 --
      ElFormItem(label="姓名" prop="name")
        ElInput(v-model="formModel.name" placeholder="請輸入姓名" maxlength="200")

      //- -- Email --
      ElFormItem(label="Email" prop="email")
        ElInput(v-model="formModel.email" placeholder="請輸入Email" maxlength="200")

      //- -- 狀態 --
      ElFormItem(label="狀態" prop="status")
        ElRadioGroup(v-model="formModel.status")
          ElRadioButton(label="啟用")
          ElRadioButton(label="停用")

    template(#footer)
      span.dialog-footer
        ElButton(@click="onDialogClose") 取消
        ElButton(type="primary" @click="onClickConfirm") 確認

</template>

<style lang="scss" scoped>
// -- 佈局 --------------------------------------------------------------------------------------------
.MemberForm {
  // 組件根元素
}
</style>