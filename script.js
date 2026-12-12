(function () {
  'use strict';

  /* Small helper: pick a random item, never the same index twice in a row */
  function makePicker(list) {
    var last = -1;
    return function () {
      var i;
      do {
        i = Math.floor(Math.random() * list.length);
      } while (i === last && list.length > 1);
      last = i;
      return list[i];
    };
  }

  /* ── Random prompt generator ──
     Add more prompts: write a new line in quotes and end it with a comma. */
  var prompts = [
    "Write about a character who finds a letter addressed to someone with their exact name.",
    "Two characters are stuck in a waiting room. One of them is lying about why they're there.",
    "Describe a place using only sound and smell — no sight at all.",
    "A character discovers their reflection is half a second too slow.",
    "Write the last entry in someone's journal before they disappear.",
    "Start a story with the line: 'Nobody believed her, which was exactly the point.'",
    "A character has to deliver bad news they don't actually believe is bad.",
    "Write a scene set entirely inside an elevator between two strangers.",
    "Someone finds an old voicemail they never listened to. What does it say?",
    "A character is given directions to a place that, officially, does not exist.",
    "Write about the last ordinary day before everything changed — without saying what changed.",
    "Two characters agree on the facts but completely disagree on what they mean."
  ];

  var promptOutput = document.getElementById('promptOutput');
  var promptButton = document.getElementById('promptBtn');
  var pickPrompt = makePicker(prompts);

  if (promptButton && promptOutput) {
    promptButton.addEventListener('click', function () {
      promptOutput.textContent = '✧ ' + pickPrompt() + ' ✧';
    });
  }

  /* ── Writing tip of the day ──
     The tip changes every day (it depends on the date), so everyone sees
     the same tip on the same day. */
  var tips = [
    "Write the messy first draft. You can edit a bad page, but you can't edit a blank one.",
    "Read your dialogue out loud. If it sounds odd in your mouth, it will sound odd on the page.",
    "Replace one vague word today (nice, thing, very) with a specific detail.",
    "Start your scene as late as you can, and leave it as early as you can.",
    "Give every character something they want, even in a tiny scene.",
    "Keep a notebook for overheard lines, odd names, and strange little details.",
    "Stuck? Change something: the point of view, the setting, or the time of day.",
    "Set a 10-minute timer and write without stopping. Fix nothing until it rings.",
    "Some writers polish as they go, others finish the draft first. Try both and see which keeps you moving.",
    "Cut one sentence that only repeats what the sentence before it already said.",
    "Reading is research. Notice what a book does to you, then ask how the author did it.",
    "Let a draft rest for a day or two before revising. Fresh eyes catch more.",
    "Use senses beyond sight: what does the place sound, smell, or feel like?",
    "Your first idea is often the most obvious one. Write down a second and a third before choosing."
  ];

  var tipText = document.getElementById('tipText');

  if (tipText) {
    var today = new Date();
    var dayNumber = Math.floor(
      (Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) -
       Date.UTC(today.getFullYear(), 0, 0)) / 86400000
    );
    tipText.textContent = tips[dayNumber % tips.length];
  }

  /* ── Story idea mixer: setting + character + problem ── */
  var settings = [
    "a night train that never stops",
    "a lighthouse turned into a library",
    "a school during a blackout",
    "a tiny town where it's always autumn",
    "an airport at 3 a.m.",
    "a city after the flood",
    "a bookshop with a locked back room",
    "a café on its last day open"
  ];

  var characters = [
    "a retired detective who hates mysteries",
    "a shy translator",
    "a kid who can't lie",
    "a night-shift baker",
    "a museum guard",
    "a runaway apprentice",
    "a twin nobody else remembers",
    "a ghost who's afraid of the dark"
  ];

  var problems = [
    "finds a map to a place that doesn't exist yet",
    "must keep a secret for 24 hours",
    "meets a stranger who knows their name",
    "realises everyone else forgot one important day",
    "has to return something they never borrowed",
    "can only get out by telling the truth",
    "receives a message sent ten years ago",
    "has been mistaken for someone else"
  ];

  var ideaBtn = document.getElementById('ideaBtn');
  var ideaSetting = document.getElementById('ideaSetting');
  var ideaCharacter = document.getElementById('ideaCharacter');
  var ideaProblem = document.getElementById('ideaProblem');
  var pickSetting = makePicker(settings);
  var pickCharacter = makePicker(characters);
  var pickProblem = makePicker(problems);

  if (ideaBtn && ideaSetting && ideaCharacter && ideaProblem) {
    ideaBtn.addEventListener('click', function () {
      ideaSetting.textContent = pickSetting();
      ideaCharacter.textContent = pickCharacter();
      ideaProblem.textContent = pickProblem();
    });
  }

  /* ── Writing sprint timer ── */
  function initTimer() {
    var display = document.getElementById('timerDisplay');
    var startBtn = document.getElementById('timerStart');
    var resetBtn = document.getElementById('timerReset');
    var message = document.getElementById('timerMsg');
    var presetButtons = document.querySelectorAll('.timer-presets button');

    if (!display || !startBtn || !resetBtn || !message) { return; }

    var defaultMessage = message.textContent;
    var total = 600;        // seconds in the chosen sprint
    var remaining = total;  // seconds left
    var endAt = 0;          // moment (ms) when the sprint ends
    var ticker = null;

    function format(seconds) {
      var m = Math.floor(seconds / 60);
      var s = seconds % 60;
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function show() {
      display.textContent = format(remaining);
    }

    function stop() {
      if (ticker) {
        clearInterval(ticker);
        ticker = null;
      }
      startBtn.textContent = '▶ START';
    }

    function update() {
      remaining = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      show();
      if (remaining === 0) {
        stop();
        message.textContent = "time's up! ✧ don't edit yet, just be proud of what you wrote";
      }
    }

    function start() {
      if (remaining <= 0) { remaining = total; }
      endAt = Date.now() + remaining * 1000;
      ticker = setInterval(update, 250);
      startBtn.textContent = '⏸ PAUSE';
      message.textContent = "keep writing, don't stop to edit ✧";
    }

    startBtn.addEventListener('click', function () {
      if (ticker) {
        stop();
        message.textContent = 'paused ✧ press start when you are ready';
      } else {
        start();
      }
    });

    resetBtn.addEventListener('click', function () {
      stop();
      remaining = total;
      show();
      message.textContent = defaultMessage;
    });

    Array.prototype.forEach.call(presetButtons, function (btn) {
      btn.addEventListener('click', function () {
        total = parseInt(btn.getAttribute('data-min'), 10) * 60;
        remaining = total;
        stop();
        show();
        message.textContent = defaultMessage;
        Array.prototype.forEach.call(presetButtons, function (other) {
          other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
        });
      });
    });

    show();
  }

  initTimer();

  /* ── "Your visits" counter ──
     It only counts visits from THIS browser (saved in localStorage).
     It's not a global counter, so it never shows made-up numbers. */
  var counter = document.getElementById('visitCount');

  if (counter) {
    var visits = 1;
    try {
      visits = (parseInt(localStorage.getItem('suhay-visits'), 10) || 0) + 1;
      localStorage.setItem('suhay-visits', String(visits));
    } catch (e) {
      // storage blocked (private mode, etc.): leave the default number
    }
    counter.textContent = String(visits).padStart(6, '0');
  }
})();