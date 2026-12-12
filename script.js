(function () {
  'use strict';

  /* ── Random prompt generator ── */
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

  var output = document.getElementById('promptOutput');
  var button = document.getElementById('promptBtn');
  var last = -1;

  function newPrompt() {
    var i;
    // avoid showing the same prompt twice in a row
    do {
      i = Math.floor(Math.random() * prompts.length);
    } while (i === last && prompts.length > 1);
    last = i;
    output.textContent = '✧ ' + prompts[i] + ' ✧';
  }

  if (button && output) {
    button.addEventListener('click', newPrompt);
  }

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
