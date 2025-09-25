<script setup lang="ts">
// -- 引入 --------------------------------------------------------------------------------------------
import { reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { User, Lock } from '@element-plus/icons-vue';

// -- 資料 --------------------------------------------------------------------------------------------
/**
 * 表單 DOM 元素
 * @type {Ref<FormInstance | undefined>}
 */
const formRef = ref<FormInstance>();

/**
 * 登入表單資料
 */
const formModel = reactive({
  username: '',
  password: '',
});

/**
 * 登入表單驗證規則
 */
const formRules = reactive<FormRules>({
  username: [
    { required: true, message: '請輸入使用者名稱', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '請輸入密碼', trigger: 'blur' },
  ],
});

/**
 * 是否正在提交
 * @type {Ref<boolean>}
 */
const isSubmitting = ref(false);

// -- 接收事件 -----------------------------------------------------------------------------------------
/**
 * 點擊登入按鈕
 */
const ClickSignIn = () => {
  SignInFlow();
};

// -- 流程 --------------------------------------------------------------------------------------------
/**
 * 登入流程
 */
const SignInFlow = async () => {
  // 第一步：檢查是否正在提交
  if (isSubmitting.value) return;

  // 第二步：驗證表單
  if (!formRef.value) return;
  const isValid = await formRef.value.validate().catch(() => false);
  if (!isValid) return;

  isSubmitting.value = true;

  try {
    // 第三步：呼叫 API (此處為模擬)
    await ApiSignIn();

    // 第四步：登入成功，導向至 Dashboard
    ElMessage.success('登入成功');
    await navigateTo('/dashboard'); // 成功後導頁
  } catch (error) {
    // 登入失敗會在 ApiSignIn 中處理
  } finally {
    isSubmitting.value = false;
  }
};

// -- 函式 --------------------------------------------------------------------------------------------
// (目前無...)

// -- Api ---------------------------------------------------------------------------------------------
/**
 * 登入 API
 * @returns {Promise<boolean>}
 */
const ApiSignIn = async (): Promise<boolean> => {
  console.log('Form data:', formModel);
  // 模擬 API 呼叫延遲
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 模擬 API 成功/失敗
  if (formModel.username === 'admin' && formModel.password === 'password') {
    // 實際應用中，應在此處儲存 token
    const token = useCookie('auth-token');
    token.value = 'dummy-token-for-admin'; // 設置模擬 token
    return true;
  } else {
    ElMessage.error('使用者名稱或密碼錯誤');
    return Promise.reject(new Error('使用者名稱或密碼錯誤'));
  }
};


// -- 生命週期 -----------------------------------------------------------------------------------------
// (目前無...)

// -- 發送事件 -----------------------------------------------------------------------------------------
// (目前無...)

// -- 對外暴露 -----------------------------------------------------------------------------------------
// (目前無...)
</script>

<template lang="pug">
.SignInPage
  .SignInPage__background
  .SignInPage__container
    .SignInPage__logo
      img(src="/logo.svg" alt="Logo")
    h1.SignInPage__title 後台管理系統
    ElForm.SignInPage__form(
      ref="formRef"
      :model="formModel"
      :rules="formRules"
      label-position="top"
      @submit.prevent="ClickSignIn"
    )
      //- -- 使用者名稱 --
      ElFormItem(prop="username")
        ElInput(
          v-model="formModel.username"
          placeholder="使用者名稱 (admin)"
          size="large"
          maxlength="200"
        )
          template(#prefix)
            ElIcon
              User

      //- -- 密碼 --
      ElFormItem(prop="password")
        ElInput(
          v-model="formModel.password"
          type="password"
          placeholder="密碼 (password)"
          show-password
          size="large"
          maxlength="200"
        )
          template(#prefix)
            ElIcon
              Lock

      //- -- 登入按鈕 --
      ElFormItem
        ElButton.SignInPage__button(
          type="primary"
          native-type="submit"
          size="large"
          :loading="isSubmitting"
          @click="ClickSignIn"
        ) 登入

</template>

<style lang="scss" scoped>
// -- 佈局 --------------------------------------------------------------------------------------------
.SignInPage {
  // 版面置中
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  overflow: hidden;
  position: relative;
}

.SignInPage__background {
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

.SignInPage__container {
  // 登入框容器 (毛玻璃效果)
  width: 420px;
  padding: 40px;
  background-color: rgba(25, 26, 46, 0.7);
  border-radius: 16px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
}

// -- 組件 --------------------------------------------------------------------------------------------
.SignInPage__logo {
  // Logo
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
  img {
    height: 60px;
    width: 60px;
  }
}

.SignInPage__title {
  // 標題
  margin-bottom: 24px;
  font-size: 24px;
  font-weight: 600;
  text-align: center;
  color: #fff;
}

.SignInPage__form {
  // 表單
  .el-form-item {
    margin-bottom: 24px;
  }

  :deep(.el-input__wrapper) {
    background-color: rgba(0, 0, 0, 0.2);
    border: none;
    box-shadow: none;
    color: #fff;
  }
  :deep(.el-input__inner) {
    color: #fff;
  }
}

.SignInPage__button {
  // 登入按鈕
  width: 100%;
  background: linear-gradient(90deg, #4facf7, #00f2fe);
  border: none;
  &:hover, &:focus, &:active {
    opacity: 0.9;
    box-shadow: 0 0 15px rgba(79, 172, 247, 0.5);
  }
}
</style>