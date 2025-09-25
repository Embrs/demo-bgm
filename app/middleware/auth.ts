/**
 * 身份驗證中間件
 */
export default defineNuxtRouteMiddleware((to) => {
  // 登入頁面不需要驗證
  if (to.path === '/sign-in') {
    return;
  }

  // 從 Cookie 中獲取模擬的 token
  const token = useCookie('auth-token');

  // 如果沒有 token，則導向到登入頁
  if (!token.value) {
    console.log('Auth middleware: No token found, redirecting to sign-in.');
    return navigateTo('/sign-in');
  }

  // 如果有 token，則允許訪問
  console.log('Auth middleware: Token found, allowing access.');
});