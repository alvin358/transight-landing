// assets/js/demo-drawer.js
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('demoForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const email   = form.email.value.trim();
    const purpose = form.purpose.value.trim();
    const org     = form.org.value.trim();

    const to = "contact@bonanza-factory.co.kr";
    const subject = encodeURIComponent("TranSight Demo Request");
    const body = encodeURIComponent(
`Email: ${email}
Organization: ${org || '-'}
Purpose:
${purpose}

Sent from TranSight website`
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    // UX 정리
    form.reset();
    form.classList.remove('was-validated');
    const drawerEl = document.getElementById('demoDrawer');
    if (window.bootstrap && drawerEl) {
      const off = bootstrap.Offcanvas.getOrCreateInstance(drawerEl);
      setTimeout(() => off.hide(), 300);
    }
  });
});
