document.addEventListener("DOMContentLoaded", () => {
  const client = window.supabaseClient;

  const modal = document.getElementById("authModal");
  const openBtn = document.getElementById("authOpen");
  const closeBtn = document.getElementById("authClose");
  const form = document.getElementById("authForm");
  const switchBtn = document.getElementById("authSwitch");
  const logoutBtn = document.getElementById("authLogout");

  const nameInput = document.getElementById("authName");
  const emailInput = document.getElementById("authEmail");
  const passwordInput = document.getElementById("authPassword");
  const submitBtn = document.getElementById("authSubmit");
  const message = document.getElementById("authMessage");
  const title = document.getElementById("authTitle");

  if (!client) {
    console.error("Supabase client not found.");
    return;
  }

  let isSignup = false;

  function showMessage(text) {
    message.textContent = text;
  }

  function openModal() {
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  switchBtn.addEventListener("click", () => {
    isSignup = !isSignup;

    nameInput.parentElement.hidden = !isSignup;
    title.textContent = isSignup ? "إنشاء حساب جديد" : "حساب الأكاديمية";
    submitBtn.textContent = isSignup ? "إنشاء الحساب" : "تسجيل الدخول";
    switchBtn.textContent = isSignup
      ? "لديك حساب؟ سجّل الدخول"
      : "ليس لديك حساب؟ أنشئ حسابًا";

    passwordInput.autocomplete = isSignup
      ? "new-password"
      : "current-password
