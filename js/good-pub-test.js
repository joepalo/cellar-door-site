(function () {
  var STORAGE_KEY = 'cd_gpg_test_v1';
  var QUESTIONS = [
    'Online hours, menus, links and event information are accurate.',
    'The frontage is postcard-ready from road, pavement and car park.',
    'The accessible arrival route is clear and usable.',
    'The entrance produces quick acknowledgement and a confident welcome.',
    'Lighting, sound, smell, temperature and furniture fit the session.',
    'The team is well presented, briefed and visibly deployed.',
    "The team can recommend food and drink for the guest's occasion.",
    'Draught, glassware, measures and perfect serves build trust.',
    'The range includes appealing no-and-low and adult soft choices.',
    'Menus are clean, current, clear and supported by accurate availability.',
    'Allergen questions receive a safe, confident process - never a guess.',
    'Food arrives to specification, temperature and the correct guest.',
    'Waits are realistic, communicated and actively managed.',
    'Tables, chairs, highchairs, condiments and touch points stay clean.',
    'Toilets are clean, stocked, working and dignified.',
    'Accessible facilities remain unobstructed and usable.',
    'Garden and outside spaces are safe, serviced and weather-ready.',
    'Events and messages give a clear reason to visit now or return.',
    'Private-hire enquiries have a visible, fast and informed route.',
    "Current boards, signs and digital listings agree on today's offer.",
    'Complaints are owned, recovered and used to fix recurring causes.',
    'Social content is local, current and true to the visit.',
    'The goodbye is warm and includes a relevant invitation back.',
    'The shift leaves a named action, owner and check-back date.'
  ];

  var mount = document.getElementById('good-pub-test');
  if (!mount) return;

  var scores = loadScores();

  function loadScores() {
    var empty = new Array(QUESTIONS.length).fill(null);
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (Array.isArray(saved) && saved.length === QUESTIONS.length) {
        return saved.map(function (v) {
          return v === 0 || v === 1 || v === 2 ? v : null;
        });
      }
    } catch (_) {
      // ignore storage errors
    }
    return empty;
  }

  function saveScores() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    } catch (_) {
      // ignore storage errors
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function bandFor(total, answered) {
    if (answered === 0) return 'Tap 0, 1 or 2 on each line as you walk the pub.';
    if (total >= 42) return 'Setting the pace: protect consistency on peak sessions.';
    if (total >= 32) return 'Strong pub: tighten the weaker gaps before they slip.';
    if (total >= 20) return 'Patchy delivery: pick three visible fixes for this week.';
    return 'Reset the non-negotiables first and re-walk in seven days.';
  }

  function render() {
    // The same score and action buttons are rebuilt in the same order.
    var focusIndex = Array.prototype.indexOf.call(mount.querySelectorAll('button'), document.activeElement);
    while (mount.firstChild) mount.removeChild(mount.firstChild);

    var intro = el(
      'p',
      'small muted',
      '0 = absent or poor · 1 = inconsistent · 2 = clearly delivered. Saved only in your browser.'
    );
    mount.appendChild(intro);

    var list = el('div', 'test-list');
    QUESTIONS.forEach(function (q, idx) {
      var row = el('div', 'test-row');
      row.appendChild(el('span', 'test-num', String(idx + 1)));
      row.appendChild(el('span', 'test-q', q));

      var btns = el('div', 'test-btns');
      [0, 1, 2].forEach(function (val) {
        var btn = el('button', 'test-btn', String(val));
        btn.type = 'button';
        btn.setAttribute('data-score', String(val));
        btn.setAttribute('aria-pressed', scores[idx] === val ? 'true' : 'false');
        btn.setAttribute('aria-label', 'Point ' + (idx + 1) + ': score ' + val);
        btn.addEventListener('click', function () {
          scores[idx] = scores[idx] === val ? null : val;
          saveScores();
          render();
        });
        btns.appendChild(btn);
      });

      row.appendChild(btns);
      list.appendChild(row);
    });
    mount.appendChild(list);

    var answered = 0;
    var total = 0;
    var strengths = [];
    var actions = [];

    scores.forEach(function (val, idx) {
      if (val !== null) {
        answered += 1;
        total += val;
        if (val === 2) strengths.push((idx + 1) + '. ' + QUESTIONS[idx]);
        if (val === 0 || val === 1) actions.push({ score: val, label: (idx + 1) + '. ' + QUESTIONS[idx] });
      }
    });
    actions.sort(function (a, b) { return a.score - b.score; });

    var summary = el('div', 'test-summary');
    var scoreline = el('div', 'test-scoreline');
    scoreline.appendChild(el('strong', '', total + ' / 48'));
    scoreline.appendChild(el('span', 'muted', answered + ' of ' + QUESTIONS.length + ' scored'));
    scoreline.appendChild(el('span', '', bandFor(total, answered)));
    summary.appendChild(scoreline);

    var cols = el('div', 'test-cols');

    var sBox = el('div', 'test-box');
    sBox.appendChild(el('h3', '', 'Three strengths to recognise'));
    var sList = el('ul');
    var topStrengths = strengths.slice(0, 3);
    if (topStrengths.length === 0) {
      sList.appendChild(el('li', 'muted', 'Score items 2 to highlight what the pub delivers well.'));
    } else {
      topStrengths.forEach(function (t) { sList.appendChild(el('li', '', t)); });
    }
    sBox.appendChild(sList);
    cols.appendChild(sBox);

    var aBox = el('div', 'test-box');
    aBox.appendChild(el('h3', '', 'Three actions to own'));
    var aList = el('ul');
    var topActions = actions.slice(0, 3);
    if (topActions.length === 0) {
      aList.appendChild(el('li', 'muted', answered === 0 ? 'Items scored 0 or 1 appear here automatically.' : 'No 0 or 1 items yet — keep checking back on peak shifts.'));
    } else {
      topActions.forEach(function (item) {
        aList.appendChild(el('li', '', '[' + item.score + '/2] ' + item.label));
      });
    }
    aBox.appendChild(aList);
    cols.appendChild(aBox);

    summary.appendChild(cols);

    var btnRow = el('div', 'actions test-actions');
    var printBtn = el('button', 'btn quiet', 'Print test sheet');
    printBtn.type = 'button';
    printBtn.addEventListener('click', function () { window.print(); });
    var resetBtn = el('button', 'btn quiet', 'Reset scores');
    resetBtn.type = 'button';
    resetBtn.addEventListener('click', function () {
      scores = new Array(QUESTIONS.length).fill(null);
      saveScores();
      render();
    });
    btnRow.appendChild(printBtn);
    btnRow.appendChild(resetBtn);
    summary.appendChild(btnRow);

    mount.appendChild(summary);
    var btns = mount.querySelectorAll('button');
    if (focusIndex >= 0 && btns[focusIndex]) btns[focusIndex].focus({ preventScroll: true });
  }

  render();
})();
