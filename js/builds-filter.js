(function () {
  var pills = Array.prototype.slice.call(document.querySelectorAll('.filter-pill[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.build-card[data-cat]'));
  var countEl = document.getElementById('buildsCount');

  function applyFilter(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var cats = (card.getAttribute('data-cat') || '').split(/\s+/);
      var match = cat === 'all' || cats.indexOf(cat) !== -1;
      card.hidden = !match;
      if (match) shown += 1;
    });
    pills.forEach(function (pill) {
      pill.setAttribute('aria-pressed', pill.getAttribute('data-filter') === cat ? 'true' : 'false');
    });
    if (countEl) {
      countEl.textContent = 'Showing ' + shown + ' of ' + cards.length + ' verified builds';
    }
  }

  if (pills.length && cards.length) {
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        applyFilter(pill.getAttribute('data-filter') || 'all');
      });
    });
    applyFilter('all');
  }

  var printBtn = document.getElementById('printProofBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }
})();
