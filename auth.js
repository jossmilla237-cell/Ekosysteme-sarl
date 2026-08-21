/* ============================================================
   AUTH.JS — Connexion / inscription réelles via Supabase
   Ne pas modifier ce fichier : tous les réglages se font dans
   config.js (URL du projet + clé anon).
   ============================================================ */
(function () {
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    if (typeof SITE_CONFIG === "undefined") return;
    var cfg = SITE_CONFIG.supabase || {};
    var configured =
      cfg.url && cfg.url.indexOf("VOTRE_") === -1 &&
      cfg.anonKey && cfg.anonKey.indexOf("VOTRE_") === -1;

    var notConfiguredNotice = document.getElementById("supabase-not-configured");

    if (!configured) {
      if (notConfiguredNotice) notConfiguredNotice.classList.remove("hidden");

      var lf = document.getElementById("login-form");
      if (lf) {
        lf.addEventListener("submit", function (e) {
          e.preventDefault();
          if (notConfiguredNotice) notConfiguredNotice.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
      // register-form keeps its Formspree/mailto fallback (wired in the footer script)
      return;
    }

    if (typeof supabase === "undefined") {
      console.error("Supabase JS n'a pas pu être chargé (vérifiez la connexion).");
      return;
    }

    window.sb = supabase.createClient(cfg.url, cfg.anonKey);

    // ---- Nav: reflect logged-in state ----
    var navSlot = document.getElementById("nav-auth-slot");
    function renderLoggedIn(user) {
      if (!navSlot) return;
      var name = (user.user_metadata && user.user_metadata.full_name) || user.email;
      navSlot.innerHTML =
        '<a href="espace-membre.html" class="hidden sm:inline-block text-on-surface-variant hover:text-primary transition-colors font-body text-sm font-medium px-2">' +
        name.split(" ")[0] +
        '</a>' +
        '<button id="logout-btn" type="button" class="hidden sm:inline-block border border-primary text-primary px-4 py-2.5 rounded font-body text-sm font-semibold hover:bg-primary hover:text-white transition-colors">Déconnexion</button>';
      var btn = document.getElementById("logout-btn");
      if (btn) {
        btn.addEventListener("click", async function () {
          await window.sb.auth.signOut();
          window.location.href = "index.html";
        });
      }
    }
    window.sb.auth.getSession().then(function (res) {
      var session = res.data.session;
      if (session && session.user) renderLoggedIn(session.user);
    });

    // ---- Register form ----
    var regForm = document.getElementById("register-form");
    if (regForm) {
      regForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        var errBox = document.getElementById("register-error");
        if (errBox) errBox.classList.add("hidden");
        var fd = new FormData(regForm);
        var email = fd.get("email");
        var password = fd.get("password");

        var submitBtn = regForm.querySelector('button[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Création du compte..."; }

        var result = await window.sb.auth.signUp({
          email: email,
          password: password,
          options: {
            data: {
              full_name: fd.get("name"),
              phone: fd.get("phone"),
              account_type: fd.get("type")
            }
          }
        });

        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Envoyer ma demande d'inscription"; }

        if (result.error) {
          if (errBox) { errBox.textContent = result.error.message; errBox.classList.remove("hidden"); }
          return;
        }

        var successBox = document.getElementById("register-success");
        regForm.classList.add("hidden");
        if (successBox) successBox.classList.remove("hidden");
      });
    }

    // ---- Login form ----
    var loginForm = document.getElementById("login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        var errBox = document.getElementById("login-error");
        if (errBox) errBox.classList.add("hidden");
        var fd = new FormData(loginForm);

        var submitBtn = loginForm.querySelector('button[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Connexion..."; }

        var result = await window.sb.auth.signInWithPassword({
          email: fd.get("email"),
          password: fd.get("password")
        });

        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Se connecter"; }

        if (result.error) {
          if (errBox) { errBox.textContent = result.error.message; errBox.classList.remove("hidden"); }
          return;
        }
        window.location.href = "espace-membre.html";
      });
    }

    // ---- Protected dashboard ----
    if (document.body.dataset.protected === "true") {
      window.sb.auth.getSession().then(function (res) {
        if (!res.data.session) {
          window.location.href = "login.html";
          return;
        }
        var user = res.data.session.user;
        var elName = document.getElementById("member-name");
        if (elName) elName.textContent = (user.user_metadata && user.user_metadata.full_name) || user.email;
        var elEmail = document.getElementById("member-email");
        if (elEmail) elEmail.textContent = user.email;
        var elType = document.getElementById("member-type");
        if (elType) elType.textContent = (user.user_metadata && user.user_metadata.account_type) || "—";
        var elPhone = document.getElementById("member-phone");
        if (elPhone) elPhone.textContent = (user.user_metadata && user.user_metadata.phone) || "—";
      });
      var logoutBtn2 = document.getElementById("dashboard-logout");
      if (logoutBtn2) {
        logoutBtn2.addEventListener("click", async function () {
          await window.sb.auth.signOut();
          window.location.href = "index.html";
        });
      }
    }
  });
})();
