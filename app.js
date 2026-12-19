document.addEventListener("DOMContentLoaded", async () => {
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

  if (!client || !modal || !openBtn || !form) {
    console.error("Missing Supabase client or HTML elements.");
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

    title.textContent = isSignup
      ? "إنشاء حساب جديد"
      : "حساب الأكاديمية";

    submitBtn.textContent = isSignup
      ? "إنشاء الحساب"
      : "تسجيل الدخول";

    switchBtn.textContent = isSignup
      ? "لديك حساب؟ سجّل الدخول"
      : "ليس لديك حساب؟ أنشئ حسابًا";

    passwordInput.autocomplete = isSignup
      ? "new-password"
      : "current-password";

    showMessage(
      isSignup
        ? "أدخل بياناتك لإنشاء حساب جديد."
        : "سجّل الدخول لمتابعة تعلمك."
    );
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitBtn.disabled = true;
    showMessage("جارٍ تنفيذ الطلب...");

    try {
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      let result;

      if (isSignup) {
        result = await client.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: nameInput.value.trim()
            }
          }
        });
      } else {
        result = await client.auth.signInWithPassword({
          email,
          password
        });
      }

      if (result.error) throw result.error;

      if (isSignup && !result.data.session) {
        showMessage("تم إنشاء الحساب. راجع بريدك الإلكتروني لتأكيده.");
      } else {
        showMessage("تم تسجيل الدخول بنجاح.");
        await updateAccount();
      }

    } catch (error) {
      showMessage("حدث خطأ: " + error.message);

    } finally {
      submitBtn.disabled = false;
    }
  });

  async function updateAccount() {
    const { data, error } = await client.auth.getUser();

    if (error) {
      console.error(error);
      return;
    }

    if (data.user) {
      openBtn.innerHTML = "حسابي ✓";
      logoutBtn.hidden = false;
    } else {
      openBtn.innerHTML = 'حسابي <span>↗</span>';
      logoutBtn.hidden = true;
    }
  }

  logoutBtn.addEventListener("click", async () => {
    const { error } = await client.auth.signOut();

    if (error) {
      showMessage(error.message);
      return;
    }

    showMessage("تم تسجيل الخروج.");
    await updateAccount();
  });

  await updateAccount();
});
