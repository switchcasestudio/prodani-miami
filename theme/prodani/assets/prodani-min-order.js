/* Minimum order on the cart page (see sections/main-cart-footer.liquid).
   Liquid renders the right state on every page load. This keeps Check out, the express
   buttons and the phone bar in step when a quantity changes without a page load: Dawn
   re-renders the totals (.js-contents), which carries [data-pd-min data-short]. */
(function () {
  var footer = document.getElementById('main-cart-footer');
  if (!footer) return;
  var barBtn = document.querySelector('[data-pd-cart-bar-go]');
  var barText = barBtn ? barBtn.textContent : '';

  function sync() {
    var mark = footer.querySelector('[data-pd-min]');
    if (!mark) return;                       // totals not rendered (empty cart): leave Dawn's state
    var short = mark.getAttribute('data-short') === '1';
    footer.classList.toggle('is-below-min', short);
    var btn = document.getElementById('checkout');
    if (btn && btn.disabled !== short) btn.disabled = short;
    if (barBtn) {
      var t = short ? '$' + mark.getAttribute('data-min') + ' minimum' : barText;
      if (barBtn.textContent !== t) barBtn.textContent = t;
    }
  }

  new MutationObserver(sync).observe(footer, { subtree: true, childList: true });
  sync();
})();
