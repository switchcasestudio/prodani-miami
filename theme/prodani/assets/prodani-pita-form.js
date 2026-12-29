/* PRO Pita waitlist: Shopify Forms block first, native form as the fallback.
   Shopify answers a new visitor's first request with an empty list, and then the block
   renders nothing. The section asks again; this file covers the case where it stays empty.
   Decision: 1.5s after the last answer, or 8s after this script ran, whichever is first. */
(() => {
  const app = document.querySelector('[data-pita-app]');
  const native = document.querySelector('[data-pita-native]');
  if (!app || !native) return;

  let done = false;
  let settle = 0;
  const mounted = () => {
    const el = app.querySelector('shopify-forms-embed');
    return !!(el && el.shadowRoot && el.shadowRoot.querySelector('form'));
  };
  const finish = (useNative) => {
    if (done) return;
    done = true;
    clearInterval(poll);
    clearTimeout(limit);
    app.classList.add('is-settled');
    if (!useNative) return;
    app.remove(); // a late app form must not appear next to the native one
    native.hidden = false;
  };
  const answered = () => !!(window.pdPitaForms && window.pdPitaForms.answered); // set in the section, after its retries

  const poll = setInterval(() => {
    if (mounted()) return finish(false);
    if (!settle && answered()) settle = performance.now();
    if (settle && performance.now() - settle > 1500) finish(true);
  }, 150);
  const limit = setTimeout(() => finish(!mounted()), 8000);

  // Back from a native submit: its message is in the native form.
  if (native.querySelector('.pd-pita__form-ok, .pd-pita__form-err')) finish(true);
})();
