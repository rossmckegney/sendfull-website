/* =================================================================
   The Automation Readiness Diagnostic — vanilla-JS port of the
   React app under app/src/ (Diagnostic.jsx + diagnostic/* + lib/*).
   No framework, no build step.
   ================================================================= */
(function () {
  'use strict';

  /* ============================================================
     DATA — questions.js
     ============================================================ */
  var SECTIONS = {
    1: { id: 1, name: 'Strategy Gap Risk Signals' },
    2: { id: 2, name: 'Could You Automate?' },
    3: { id: 3, name: 'Should You Automate?' },
  };

  var QUESTIONS = [
    {
      id: 'q1', section: 1,
      text: 'When your leadership talks about AI or automation strategy, the conversation most often starts with:',
      options: [
        { points: 4, label: "A specific business problem we're trying to solve" },
        { points: 3, label: 'A user need we’ve validated through research' },
        { points: 2, label: 'A capability we want to add to our product' },
        { points: 1, label: 'Fear of falling behind / “we need an AI strategy”' },
        { points: 0, label: 'A top-down directive to “use AI more”' },
      ],
    },
    {
      id: 'q2', section: 1,
      text: 'The primary metrics used to declare this initiative successful are:',
      options: [
        { points: 4, label: 'Effectiveness and efficiency: both whether the work succeeded and how efficiently it was done' },
        { points: 3, label: 'Effectiveness alone: whether the work succeeded, without tracking efficiency' },
        { points: 2, label: 'Efficiency alone: speed, throughput, or cycle time, without tracking whether the work succeeded' },
        { points: 1, label: 'Cost or headcount reduction: money saved or roles eliminated' },
        { points: 0, label: 'AI use: feature adoption or usage value' },
      ],
    },
    {
      id: 'q3', section: 1,
      text: "How well does your team's hands-on understanding of generative AI match leadership's expectations of it?",
      options: [
        { points: 4, label: 'Closely matched: shared, realistic sense of what the tools can and cannot do' },
        { points: 3, label: 'Mostly matched: agreement on the basics, differences on specifics' },
        { points: 2, label: 'Noticeable gap: agree on the goal, disagree on what is realistic' },
        { points: 1, label: 'Large gap: disagree on what the tools should be used for' },
        { points: 0, label: 'Gap unknown: expectations have not been discussed' },
      ],
    },
    {
      id: 'q4', section: 1,
      text: 'If you introduced a major AI capability into your workflow tomorrow, the surrounding workflows, training, and team structures would be:',
      options: [
        { points: 4, label: 'Mostly ready: redesign is underway and early pieces are in place' },
        { points: 3, label: 'Partly ready: redesign has started in some areas, not others' },
        { points: 2, label: 'Planned but not started: we know what to change, work has not begun' },
        { points: 1, label: 'Not planned: we would ship and adapt afterward' },
        { points: 0, label: 'Unsure' },
      ],
    },
    {
      id: 'q5', section: 1,
      text: 'When did your team last do structured, hands-on experimentation with a new AI capability as a group (not individually)?',
      options: [
        { points: 4, label: 'Within the last month' },
        { points: 3, label: 'Within the last quarter' },
        { points: 2, label: 'Within the last year' },
        { points: 1, label: 'Never as a structured activity' },
        { points: 0, label: 'Don’t know' },
      ],
    },
    {
      id: 'q6', section: 2,
      text: 'How confident are you that the technology can reliably deliver the outcomes you need at your required quality bar?',
      options: [
        { points: 4, label: 'Highly confident, backed by piloted evidence on our own data' },
        { points: 3, label: 'Confident, based on benchmarks and external case studies' },
        { points: 2, label: 'Moderately confident, based on demos and vendor claims' },
        { points: 1, label: 'Skeptical but hopeful' },
        { points: 0, label: 'Don’t know' },
      ],
    },
    {
      id: 'q7', section: 2,
      text: 'Have you piloted or benchmarked the specific capability on your own data and workflows?',
      options: [
        { points: 4, label: 'Yes, with documented results across multiple scenarios' },
        { points: 3, label: 'Yes, with a single pilot' },
        { points: 2, label: 'Informally, individual team members have experimented' },
        { points: 1, label: 'No, but we’ve seen demos' },
        { points: 0, label: 'No, we’re going on the vendor\'s word or vibes' },
      ],
    },
    {
      id: 'q8', section: 2,
      text: 'Do you have the in-house expertise (or vetted partners) to build, deploy, monitor, and maintain this automation?',
      options: [
        { points: 4, label: 'Strong across all four phases' },
        { points: 3, label: 'Gaps exist, but we know where they are and have a plan to fill them' },
        { points: 2, label: 'Gaps exist, and we are still working out how to fill them' },
        { points: 1, label: 'Significant gaps, no plans on how to fill them yet' },
        { points: 0, label: 'No expertise, in-house or sourced' },
      ],
    },
    {
      id: 'q9', section: 2,
      text: 'How closely has the team looked at how this work gets done, step by step?',
      options: [
        { points: 4, label: 'Very closely: we have mapped what we plan to automate and are aligned on what to automate versus keep human' },
        { points: 3, label: 'Somewhat closely: we have identified the main pieces of the work, not the individual steps' },
        { points: 2, label: 'At a high level: we have thought about the work as a whole, not broken into pieces' },
        { points: 1, label: 'In passing: the topic has come up but we have not worked through it' },
        { points: 0, label: 'Not at all' },
      ],
    },
    {
      id: 'q10', section: 2,
      text: 'Have you mapped the technical, data, and organizational dependencies this automation will touch (integrations, permissions, oversight, downstream consumers)?',
      options: [
        { points: 4, label: 'Fully: the connections across systems, people, and downstream teams are well understood' },
        { points: 3, label: 'Mostly: the main connections are understood, with some still to work through' },
        { points: 2, label: 'In parts: some areas are well understood, others are not' },
        { points: 1, label: 'Roughly: there is a general sense of the connections, but they have not been worked through' },
        { points: 0, label: 'Not at all' },
      ],
    },
    {
      id: 'q11', section: 3,
      text: 'How clearly defined are the user needs this automation would serve?',
      options: [
        { points: 4, label: 'Grounded in direct evidence: user needs are defined based on customer interviews, observation, or usage data' },
        { points: 3, label: 'Grounded in indirect evidence: user needs are defined based on support tickets, sales conversations, or other secondhand sources' },
        { points: 2, label: 'Grounded in team judgment: user needs are defined based on the team\'s experience and working knowledge' },
        { points: 1, label: 'Not yet defined: user needs have come up in conversation but have not been worked through' },
        { points: 0, label: 'Not applicable: this project is based on a technical capability, not on user needs' },
      ],
    },
    {
      id: 'q12', section: 3,
      text: 'Compared to how users perform this task today, the proposed automation would be:',
      options: [
        { points: 4, label: 'A meaningful step-change improvement, validated with users' },
        { points: 3, label: 'A meaningful improvement, hypothesized but not yet validated' },
        { points: 2, label: 'Roughly equivalent, just faster or cheaper' },
        { points: 1, label: 'Unclear without seeing it built' },
        { points: 0, label: 'We haven’t compared' },
      ],
    },
    {
      id: 'q13', section: 3,
      text: 'How well do you understand the broader ecosystem this automation will sit inside (stakeholders, handoffs, downstream effects)?',
      options: [
        { points: 4, label: 'Mapped: we’ve identified bottlenecks it removes and creates' },
        { points: 3, label: 'Partially mapped' },
        { points: 2, label: 'Discussed informally' },
        { points: 1, label: 'Haven’t really examined it' },
        { points: 0, label: 'Don’t know' },
      ],
    },
    {
      id: 'q14', section: 3,
      text: 'If this initiative ships and “succeeds” by your current metrics, are there second-order effects you’re worried about (e.g., skill atrophy, desynchronization with adjacent workflows)?',
      options: [
        { points: 4, label: 'Examined rigorously: second-order effects have been identified and stress-tested (e.g., through a premortem)' },
        { points: 3, label: 'Examined informally: second-order effects have been discussed and named, but not stress-tested' },
        { points: 2, label: 'Acknowledged: second-order effects have come up in passing, without being worked through' },
        { points: 1, label: 'Not examined: second-order effects have not been considered' },
        { points: 0, label: 'Not on the radar: the team has been focused on shipping, not on what happens after' },
      ],
    },
    {
      id: 'q15', section: 3,
      text: 'Are the people whose work this automation will change involved in shaping it?',
      options: [
        { points: 4, label: 'Yes, from the start (e.g., co-designing)' },
        { points: 3, label: 'Yes, but starting later in the process' },
        { points: 2, label: 'They will be consulted before launch' },
        { points: 1, label: 'They will be informed at launch' },
        { points: 0, label: 'No, we don\'t plan to involve them' },
      ],
    },
  ];
  var TOTAL_QUESTIONS = QUESTIONS.length;

  /* ============================================================
     DATA — content.js
     ============================================================ */
  var QUADRANTS = {
    hold: {
      key: 'hold', name: 'Hold', cell: 'bl', color: 'var(--q-hold)',
      glow: '#AA698A33',
      headline: 'Value and capability are both still open.',
      summary: 'Not enough to invest further until one of those changes.',
    },
    question: {
      key: 'question', name: 'Question', cell: 'br', color: 'var(--q-question)',
      glow: '#C4A05A33',
      headline: 'You could automate this. The value is not there.',
      summary: 'The capability is real. It is not aimed at how you win.',
    },
    assist: {
      key: 'assist', name: 'Assist', cell: 'tl', color: 'var(--q-assist)',
      glow: '#3E6F8A33',
      headline: 'High value. Capability still catching up.',
      summary: 'Worth doing with a person in the loop, and more automation only as the technology proves out.',
    },
    automate: {
      key: 'automate', name: 'Automate', cell: 'tr', color: 'var(--q-automate)',
      glow: '#2E408133',
      headline: 'High value and high capability.',
      summary: 'You can move toward human-on-the-loop if the strategy and the oversight match the technology.',
    },
  };

  var RISK_BANDS = {
    intentional: {
      key: 'intentional', label: 'Intentional', range: '15–20', color: 'var(--risk-good)',
      summary: 'Deliberate. Leadership and the team share a realistic picture.',
    },
    atrisk: {
      key: 'atrisk', label: 'At risk', range: '8–14', color: 'var(--risk-mid)',
      summary: 'Some of this is deliberate, and enough is reactive that it can drift.',
    },
    deepgap: {
      key: 'deepgap', label: 'Deep in the Strategy Gap', range: '0–7', color: 'var(--risk-deep)',
      summary: 'Reactive goal, vague metrics, execution not tied to the goal. Slow down before you spend more.',
    },
  };

  /* Chapter labels follow Rosenfeld Media’s table of contents for
     What Your Machines Should Do (November 2026). A number is included
     only when the published chapter title matches the topic. Chapters 5
     (Seeing the System), 6 (Reinforcing Strategy Through Automation), and
     9 (Designing Iron Man Suits) do not name “system purpose,”
     “Automation Choice Check,” or “Cognitive Allocation Model,” so those
     numbers are omitted rather than guessed. */
  var RECOMMENDATIONS = {
    hold: {
      chapter: 'What Your Machines Should Do', title: 'Revisit why this system exists before you invest',
      body: 'Not enough signal to act yet. Read What Your Machines Should Do, then retake this in 90 days.',
      workshopFit: 'low',
    },
    question: {
      chapter: 'What Your Machines Should Do', title: 'Run an Automation Choice Check',
      body: 'Point this capability at a problem that changes how you win.',
      workshopFit: 'medium',
    },
    'assist-high': {
      chapter: 'Intuition Building Sprint', title: 'Build a shared picture before you add capability',
      body: 'The value is there and the strategy signals are weak. Run an Intuition Building Sprint, then sequence the rollout.',
      workshopFit: 'high',
    },
    'assist-low': {
      chapter: 'What Your Machines Should Do', title: 'Design the human-in-the-loop handoffs',
      body: 'Intentional enough to move. Use the Cognitive Allocation Model to decide which steps stay human.',
      workshopFit: 'medium',
    },
    'automate-high': {
      chapter: 'Strategy-First AI Workshop', title: 'Run a premortem before you scale',
      body: 'Capability is ahead of the strategy. Pause, run a premortem, and do the workshop before this gets bigger.',
      workshopFit: 'critical',
    },
    'automate-low': {
      chapter: 'Chapter 10 · Evaluating Automated Systems', title: 'Set the evaluation framework before launch',
      body: 'Capable and intentional. Define the operating envelope, success criteria, and tolerance bands. See chapter 10.',
      workshopFit: 'medium',
    },
  };

  /* ============================================================
     SCORING — scoring.js (ported exactly)
     ============================================================ */
  function sectionQuestionIds(section) {
    return QUESTIONS.filter(function (q) { return q.section === section; })
      .map(function (q) { return q.id; });
  }
  function sumSection(answers, section) {
    return sectionQuestionIds(section).reduce(function (total, id) {
      return total + (answers[id] != null ? answers[id] : 0);
    }, 0);
  }
  function getQuadrant(could, should) {
    var highCould = could > 0.5;
    var highShould = should > 0.5;
    if (highShould && highCould) return 'automate';
    if (highShould && !highCould) return 'assist';
    if (!highShould && highCould) return 'question';
    return 'hold';
  }
  function getRiskBand(score) {
    if (score >= 15) return 'intentional';
    if (score >= 8) return 'atrisk';
    return 'deepgap';
  }
  function getRecommendationKey(quadrant, riskScore) {
    /* Section 1 points go up as the approach gets more intentional
       (15–20 intentional, 8–14 at risk, 0–7 deep gap). An earlier
       check used `riskScore >= 8`, which sent intentional teams the
       "strategy is behind" advice and deep-gap teams the "you are
       intentional" advice. Risky advice applies below 15. */
    var highRisk = riskScore < 15;
    if (quadrant === 'hold') return 'hold';
    if (quadrant === 'question') return 'question';
    if (quadrant === 'assist') return highRisk ? 'assist-high' : 'assist-low';
    return highRisk ? 'automate-high' : 'automate-low';
  }
  function computeResult(answers) {
    var section1 = sumSection(answers, 1);
    var section2 = sumSection(answers, 2);
    var section3 = sumSection(answers, 3);
    var could = section2 / 20;
    var should = section3 / 20;
    var quadrant = getQuadrant(could, should);
    var riskScore = section1;
    var riskBand = getRiskBand(riskScore);
    var recommendationKey = getRecommendationKey(quadrant, riskScore);
    return {
      section1: section1, section2: section2, section3: section3,
      could: could, should: should, quadrant: quadrant,
      riskScore: riskScore, riskBand: riskBand, recommendationKey: recommendationKey,
    };
  }
  function answeredCount(answers) {
    return QUESTIONS.filter(function (q) {
      return answers[q.id] !== undefined;
    }).length;
  }
  function isComplete(answers) {
    return answeredCount(answers) === QUESTIONS.length;
  }

  /* ============================================================
     STORAGE — storage.js (ported exactly, same localStorage keys)
     ============================================================ */
  var DRAFT_KEY = 'ard:draft:v1';
  var SUBMISSIONS_KEY = 'ard:submissions:v1';

  function canStore() {
    try {
      return typeof window !== 'undefined' && !!window.localStorage;
    } catch (e) {
      return false;
    }
  }
  function readLS(key, fallback) {
    if (!canStore()) return fallback;
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeLS(key, value) {
    if (!canStore()) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* quota / private mode */ }
  }
  function loadDraft() {
    return readLS(DRAFT_KEY, { lead: null, answers: {}, updatedAt: null });
  }
  function saveDraft(draft) {
    var copy = { lead: draft.lead, answers: draft.answers, updatedAt: new Date().toISOString() };
    writeLS(DRAFT_KEY, copy);
  }
  function clearDraft() {
    if (!canStore()) return;
    try { window.localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  }
  function listSubmissions() {
    return readLS(SUBMISSIONS_KEY, []);
  }
  function latestSubmission() {
    var all = listSubmissions();
    return all.length ? all[all.length - 1] : null;
  }
  function saveSubmission(payload) {
    var id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : 'sub_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    var record = {
      id: id,
      createdAt: new Date().toISOString(),
      lead: payload.lead,
      answers: payload.answers,
      result: payload.result,
    };
    var all = listSubmissions();
    all.push(record);
    writeLS(SUBMISSIONS_KEY, all);
    return record;
  }

  /* ============================================================
     ICON SVG snippets
     ============================================================ */
  var ICON = {
    arrowRight: function (w) {
      return '<svg class="btn-arrow" width="' + (w || 20) + '" height="' + (w || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';
    },
    arrowLeft: function (w) {
      return '<svg width="' + (w || 16) + '" height="' + (w || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>';
    },
    check: function (w) {
      return '<svg width="' + (w || 15) + '" height="' + (w || 15) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    },
    compass: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 5-5 2.2 2.2-5 5-2.2Z"/></svg>',
    gauge: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 14 4-4"/><circle cx="12" cy="18" r="1.4"/></svg>',
    route: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/></svg>',
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ============================================================
     APP STATE  (mirrors Diagnostic.jsx)
     ============================================================ */
  var COMPUTE_MS = 400;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var state = {
    phase: 'intro', // intro | lead | questions | computing | results
    lead: null,
    answers: {},
    qIndex: 0,
    result: null,
    emailStatus: null, // null | sending | sent | failed
    viewingSaved: false,
    booted: false,
  };
  var savedSubmission = false;

  var panelEl, stageEl, barExtraEl, progressSlotEl;

  /* ============================================================
     ANALYTICS + RESULTS EMAIL
     ============================================================ */
  var FORMSPREE_ENDPOINT = 'https://formspree.io/f/mykdjprq';
  var SHEET_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzC3HqLrSRdYav27J2KmE0iF1TgejydlwcWZe6EEuAWIe0872ht-uwsZa6gdvRI6_mVEw/exec';
  var SENDFULL_EMAIL = 'hello@sendfull.com';

  /* Numeric LinkedIn Campaign Manager conversion IDs. Unset until created,
     so lintrk is not called with a guessed id. */
  var LINKEDIN_CONVERSIONS = {
    toolkit_start: null,
    toolkit_complete: null
  };

  /* Fire a Google Analytics (gtag) event; no-op if GA is unavailable.
     LinkedIn is fired only for funnel conversions that have a numeric id. */
  function track(name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    } catch (e) {
      /* analytics must never break the quiz */
    }
    try {
      var conversionId = LINKEDIN_CONVERSIONS[name];
      if (typeof window.lintrk === 'function' && typeof conversionId === 'number') {
        window.lintrk('track', { conversion_id: conversionId });
      }
    } catch (e2) {
      /* analytics must never break the quiz */
    }
  }

  function emailStatusText(status) {
    if (status === 'sent') return 'Sent to Sendfull. We’ll be in touch.';
    if (status === 'failed') return 'Could not send. Email ' + SENDFULL_EMAIL + '.';
    if (status === 'saved') return 'Saved in this browser.';
    if (status === 'shared') return 'Shared scores. No name or email is in this link.';
    return 'Sending a summary to Sendfull.';
  }

  function setEmailStatus(status) {
    state.emailStatus = status;
    var el = document.getElementById('diag-email-status');
    if (el) {
      el.textContent = emailStatusText(status);
      el.setAttribute('data-email-status', status);
    }
  }

  /* Plain-text body for the results email. */
  function buildResultsBody(lead, result) {
    var quad = QUADRANTS[result.quadrant];
    var band = RISK_BANDS[result.riskBand];
    var rec = RECOMMENDATIONS[result.recommendationKey];
    var lines = [
      'AUTOMATION READINESS DIAGNOSTIC — RESULTS',
      '',
      'Name: ' + (lead.name || '(not given)'),
      'Email: ' + (lead.email || '(not given)'),
      'Company: ' + (lead.company || '(not given)'),
      'Role: ' + (lead.role || '(not given)'),
      'Initiative assessed: ' + (lead.initiative || '(not given)'),
    ];
    if (lead.context) lines.push('What it does: ' + lead.context);
    lines.push('');
    lines.push('QUADRANT: ' + quad.name);
    lines.push(quad.headline + ' ' + quad.summary);
    lines.push('');
    lines.push(
      'Could you automate? (capability): ' +
        Math.round(result.could * 100) + '% (' + result.section2 + '/20)'
    );
    lines.push(
      'Should you automate? (value): ' +
        Math.round(result.should * 100) + '% (' + result.section3 + '/20)'
    );
    lines.push(
      'Strategy Gap Risk: ' + band.label + ' (' + result.riskScore +
        '/20, band ' + band.range + ')'
    );
    lines.push('');
    lines.push('RECOMMENDED NEXT STEP — ' + rec.chapter);
    lines.push(rec.title);
    lines.push(rec.body);
    return lines.join('\n');
  }

  /* POST the completed result to Formspree. Only the form's recipient
     (hello@sendfull.com) receives it — the respondent is NOT copied.
     Fire-and-forget — never blocks the results UI. */
  function sendResultsEmail(lead, result) {
    if (!lead || !lead.email) {
      setEmailStatus('failed');
      return;
    }
    setEmailStatus('sending');

    var quad = QUADRANTS[result.quadrant];
    var fd = new FormData();
    fd.append('email', lead.email); // reply-to
    fd.append(
      '_subject',
      'Automation Readiness Diagnostic — ' + (lead.name || lead.email) +
        ' (' + quad.name + ')'
    );
    fd.append('name', lead.name || '');
    fd.append('company', lead.company || '');
    fd.append('role', lead.role || '');
    fd.append('initiative', lead.initiative || '');
    fd.append('quadrant', quad.name);
    fd.append(
      'strategy_gap_risk',
      RISK_BANDS[result.riskBand].label + ' (' + result.riskScore + '/20)'
    );
    fd.append('message', buildResultsBody(lead, result));

    fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fd,
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        track('diagnostic_results_email_sent');
        setEmailStatus('sent');
      })
      .catch(function () {
        track('diagnostic_results_email_failed');
        setEmailStatus('failed');
      });
  }

  /* Integer 0–4, or null. The sheet drops the whole row if any answer is off. */
  function sheetAnswer(value) {
    if (typeof value !== 'number' || value !== Math.floor(value) || value < 0 || value > 4) {
      return null;
    }
    return value;
  }

  /* Shape the completed run for the private sheet. Throws on anything the
     web app would reject, so the caller can skip the POST. Question ids
     are already q1–q15 in section order; the keys are assigned by that
     order so a future id change still lands in q1–q15. */
  function buildSheetPayload(lead, answers) {
    if (QUESTIONS.length !== 15) throw new Error('invalid answers');
    lead = lead || {};
    answers = answers || {};
    var mapped = {};
    var i;
    for (i = 0; i < 15; i++) {
      var n = sheetAnswer(answers[QUESTIONS[i].id]);
      if (n === null) throw new Error('invalid answers');
      mapped['q' + (i + 1)] = n;
    }
    var section1 = mapped.q1 + mapped.q2 + mapped.q3 + mapped.q4 + mapped.q5;
    var section2 = mapped.q6 + mapped.q7 + mapped.q8 + mapped.q9 + mapped.q10;
    var section3 = mapped.q11 + mapped.q12 + mapped.q13 + mapped.q14 + mapped.q15;
    var name = String(lead.name == null ? '' : lead.name).trim();
    var email = String(lead.email == null ? '' : lead.email).trim();
    var initiative = String(lead.initiative == null ? '' : lead.initiative).trim();
    if (!name || !EMAIL_RE.test(email) || !initiative) throw new Error('invalid lead');

    var could = section2 / 20;
    var should = section3 / 20;
    var quadrant = getQuadrant(could, should);
    var riskBand = getRiskBand(section1);
    var recommendationKey = getRecommendationKey(quadrant, section1);
    var payload = {
      name: name,
      email: email,
      company: String(lead.company == null ? '' : lead.company).trim(),
      role: String(lead.role == null ? '' : lead.role).trim(),
      initiative: initiative,
      context: String(lead.context == null ? '' : lead.context).trim(),
      answers: mapped,
      section1: section1,
      section2: section2,
      section3: section3,
      riskBand: riskBand,
      quadrant: quadrant,
      recommendationKey: recommendationKey,
      website: String(lead.website == null ? '' : lead.website),
    };

    var href = '';
    try {
      if (typeof location !== 'undefined' && location && location.href) {
        href = String(location.href);
      }
    } catch (e) {
      href = '';
    }
    if (
      href.indexOf('https://www.sendfull.com/') === 0 ||
      href.indexOf('https://sendfull.com/') === 0
    ) {
      payload.pageUrl = href;
    }
    return payload;
  }

  function firstUnanswered() {
    for (var i = 0; i < QUESTIONS.length; i++) {
      if (state.answers[QUESTIONS[i].id] === undefined) return i;
    }
    return 0;
  }
  /* ---------- top bar ---------- */
  function renderBar() {
    if (progressSlotEl) progressSlotEl.innerHTML = '';
    if (state.phase === 'questions') {
      var q = QUESTIONS[state.qIndex];
      var n = state.qIndex + 1;
      var pct = Math.round((n / TOTAL_QUESTIONS) * 100);
      var label = 'Question ' + n + ' of ' + TOTAL_QUESTIONS;
      var progressHtml =
        '<div class="diag-progress">' +
        '<div class="diag-progress-meta">' +
        '<span class="progress-label">' + label + '</span>' +
        '<span class="progress-section">' + esc(SECTIONS[q.section].name) + '</span>' +
        '</div>' +
        '<div class="progress" role="progressbar" aria-valuemin="1" aria-valuemax="' + TOTAL_QUESTIONS +
        '" aria-valuenow="' + n + '" aria-valuetext="' + label + ', ' + esc(SECTIONS[q.section].name) + '">' +
        '<div class="progress-fill"></div></div></div>';
      var host = progressSlotEl || barExtraEl;
      host.innerHTML = progressHtml;
      var fill = host.querySelector('.progress-fill');
      requestAnimationFrame(function () {
        if (fill) fill.style.width = pct + '%';
      });
      barExtraEl.innerHTML = '<a href="/diagnostic/" class="nav-link">Exit</a>';
    } else if (state.phase === 'lead') {
      barExtraEl.innerHTML =
        '<a href="/diagnostic/" class="nav-link">Exit</a>' + savedResultsLink();
      bindSavedResults();
    } else if (state.phase === 'results') {
      barExtraEl.innerHTML = '<a href="/diagnostic/" class="nav-link">Overview</a>';
    } else {
      barExtraEl.innerHTML = '';
    }
  }

  /* ---------- phase render dispatch ---------- */
  function render() {
    window.scrollTo({ top: 0, behavior: 'auto' });
    renderBar();

    var isWide = state.phase === 'results';
    panelEl.className = 'diag-panel' + (isWide ? ' diag-panel-wide' : '');

    var wrapClass = '';
    if (state.phase === 'questions' || state.phase === 'computing') {
      wrapClass = 'card diag-card';
    }

    var inner = document.createElement('div');
    inner.className = 'step-enter' + (wrapClass ? ' ' + wrapClass : '');

    if (state.phase === 'lead') renderLead(inner);
    else if (state.phase === 'questions') renderQuestion(inner);
    else if (state.phase === 'computing') renderComputing(inner);
    else if (state.phase === 'results') renderResults(inner);

    panelEl.innerHTML = '';
    panelEl.appendChild(inner);

    var navigating = state.booted;
    state.booted = true;
    if (!navigating) return;
    var heading = panelEl.querySelector('#diag-heading');
    if (heading) {
      try { heading.focus({ preventScroll: true }); } catch (e) { heading.focus(); }
    }
    announce(announceText());
  }

  function announce(msg) {
    var el = document.getElementById('diag-live');
    if (!el || !msg) return;
    el.textContent = '';
    window.setTimeout(function () { el.textContent = msg; }, 40);
  }

  function announceText() {
    if (state.phase === 'questions') {
      return 'Question ' + (state.qIndex + 1) + ' of ' + TOTAL_QUESTIONS;
    }
    if (state.phase === 'results' && state.result) {
      var quad = QUADRANTS[state.result.quadrant];
      return quad.name + '. ' + quad.headline;
    }
    if (state.phase === 'lead') return 'Who you are, and which project.';
    if (state.phase === 'computing') return 'Scoring your answers.';
    return '';
  }

  function savedResultsLink() {
    return latestSubmission()
      ? '<button type="button" class="nav-link" id="bar-last">Last results</button>'
      : '';
  }
  function bindSavedResults() {
    var last = barExtraEl.querySelector('#bar-last');
    if (last) last.addEventListener('click', handleViewLast);
  }

  /* ---------- LEAD FORM ---------- */
  function renderLead(host) {
    host.className = 'card diag-card step-enter';
    var f = state.lead || { name: '', email: '', company: '', role: '', initiative: '', context: '' };

    host.innerHTML =
      '<h2 class="h2" id="diag-heading" tabindex="-1">Who you are, and which project.</h2>' +
      '<form class="lead-form" novalidate id="lead-form">' +
      '<input type="text" name="website" id="lf-website" tabindex="-1" autocomplete="off" aria-hidden="true" value="" style="position:absolute;left:-10000px;top:0;width:1px;height:1px;overflow:hidden;" />' +
      '<div class="form-grid">' +
      field('lf-name', 'Your name', 'input', f.name, 'Jane Rivera', 'name') +
      field('lf-email', 'Work email', 'input', f.email, 'jane@company.com', 'email', 'email') +
      '</div>' +
      '<div class="form-grid">' +
      field('lf-company', 'Company <span class="opt">· optional</span>', 'input', f.company, 'Northwind Inc.', 'company') +
      field('lf-role', 'Your role <span class="opt">· optional</span>', 'input', f.role, 'VP Product', 'role') +
      '</div>' +
      field('lf-init', 'The initiative you’re assessing', 'input', f.initiative, 'e.g. Automated claims triage agent', 'initiative') +
      field('lf-ctx', 'In a sentence, what is it meant to do? <span class="opt">· optional</span>', 'textarea', f.context, 'Route incoming claims to the right adjuster and pre-fill the first response.', 'context') +
      '<div class="checkbox-row">' +
      '<input type="checkbox" id="lf-agree" />' +
      '<label for="lf-agree">' +
      'I understand this is informational, not professional advice. I agree to the ' +
      '<a class="textlink" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>' +
      ' and ' +
      '<a class="textlink" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.' +
      '</label>' +
      '</div>' +
      '<div class="q-nav">' +
      '<button type="button" class="q-back" id="lead-back">' + ICON.arrowLeft(16) + ' Back</button>' +
      '<button type="submit" class="btn btn-primary" id="lead-submit" disabled>See results</button>' +
      '</div>' +
      '</form>';

    host.querySelector('#lead-back').addEventListener('click', handleBack);
    host.querySelector('#lead-form').addEventListener('submit', function (e) {
      e.preventDefault();
      submitLead(host);
    });

    /* keep the Start button disabled until required fields are filled
       AND the agreement checkbox is checked. We don't validate format
       here (that happens on submit) — just non-empty + email-shape +
       checkbox. */
    function refreshSubmitState() {
      var get = function (id) {
        var el = host.querySelector('#' + id);
        return el ? el.value.trim() : '';
      };
      var ok =
        !!get('lf-name') &&
        EMAIL_RE.test(get('lf-email')) &&
        !!get('lf-init') &&
        host.querySelector('#lf-agree').checked;
      host.querySelector('#lead-submit').disabled = !ok;
    }
    /* clear error on input + recheck submit state */
    host.querySelectorAll('.input, .textarea').forEach(function (el) {
      el.addEventListener('input', function () {
        el.classList.remove('error');
        var err = el.parentNode.querySelector('.field-error');
        if (err) err.remove();
        refreshSubmitState();
      });
    });
    host.querySelector('#lf-agree').addEventListener('change', refreshSubmitState);
    refreshSubmitState();

    function field(id, label, kind, value, placeholder, key, type, hint) {
      var control =
        kind === 'textarea'
          ? '<textarea id="' + id + '" class="textarea" data-key="' + key + '" placeholder="' + esc(placeholder) + '">' + esc(value) + '</textarea>'
          : '<input id="' + id + '" class="input" data-key="' + key + '"' +
            (type ? ' type="' + type + '"' : '') +
            ' value="' + esc(value) + '" placeholder="' + esc(placeholder) + '"' +
            autoComplete(key) + '/>';
      return (
        '<div class="field"><label for="' + id + '">' + label + '</label>' +
        control +
        (hint ? '<span class="field-hint">' + hint + '</span>' : '') +
        '</div>'
      );
    }
    function autoComplete(key) {
      var map = { name: 'name', email: 'email', company: 'organization', role: 'organization-title' };
      return map[key] ? ' autocomplete="' + map[key] + '"' : '';
    }
  }

  function submitLead(host) {
    /* defense in depth: the Start button is also disabled until the
       agreement checkbox is checked, but block the submit path too in
       case the disabled state was bypassed. */
    var agree = host.querySelector('#lf-agree');
    if (agree && !agree.checked) return;

    var get = function (key) {
      var el = host.querySelector('[data-key="' + key + '"]');
      return el ? el.value : '';
    };
    var websiteEl = host.querySelector('#lf-website');
    var form = {
      name: get('name'), email: get('email'), company: get('company'),
      role: get('role'), initiative: get('initiative'), context: get('context'),
      website: websiteEl ? websiteEl.value : '',
    };
    var errors = {};
    if (!form.name.trim()) errors.name = 'Please add your name.';
    if (!form.email.trim()) errors.email = 'Please add your email.';
    else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'That email doesn’t look right.';
    if (!form.initiative.trim()) errors.initiative = 'Name the initiative you’re assessing.';

    /* show errors */
    var keyToId = { name: 'lf-name', email: 'lf-email', initiative: 'lf-init' };
    var focused = false;
    Object.keys(keyToId).forEach(function (key) {
      var el = host.querySelector('#' + keyToId[key]);
      if (!el) return;
      var existing = el.parentNode.querySelector('.field-error');
      if (existing) existing.remove();
      el.classList.remove('error');
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
      if (errors[key]) {
        el.classList.add('error');
        el.setAttribute('aria-invalid', 'true');
        var span = document.createElement('span');
        span.className = 'field-error';
        span.id = keyToId[key] + '-error';
        span.textContent = errors[key];
        el.setAttribute('aria-describedby', span.id);
        el.parentNode.appendChild(span);
        if (!focused) {
          el.focus();
          focused = true;
        }
      }
    });

    if (Object.keys(errors).length === 0) {
      handleLeadSubmit({
        name: form.name.trim(), email: form.email.trim(), company: form.company.trim(),
        role: form.role.trim(), initiative: form.initiative.trim(), context: form.context.trim(),
        website: form.website,
      });
    }
  }

  /* ---------- QUESTION ---------- */
  function renderQuestion(host) {
    var q = QUESTIONS[state.qIndex];
    var section = SECTIONS[q.section];
    var value = state.answers[q.id];

    var opts = q.options.map(function (opt) {
      var selected = value === opt.points;
      return (
        '<label class="q-option">' +
        '<input type="radio" name="answer" value="' + opt.points + '"' +
        (selected ? ' checked' : '') + '>' +
        '<span class="q-radio" aria-hidden="true"><i></i></span>' +
        '<span>' + esc(opt.label) + '</span>' +
        '</label>'
      );
    }).join('');

    var nextLabel = 'Next';

    host.innerHTML =
      '<form id="q-form" class="q-form">' +
      '<div class="q-head">' +
      '<p class="q-section-tag">Section ' + q.section + ' of 3 · ' + esc(section.name) + '</p>' +
      '<h1 class="q-text" id="diag-heading" tabindex="-1">' + esc(q.text) + '</h1>' +
      '</div>' +
      '<p class="sr-only">Choose one answer. Arrow keys move between answers.</p>' +
      '<fieldset class="q-options">' +
      '<legend class="sr-only">' + esc(q.text) + '</legend>' +
      opts +
      '</fieldset>' +
      '<p class="field-error" id="q-error" hidden>Choose an answer to continue.</p>' +
      '<div class="q-nav">' +
      '<button type="button" class="q-back" id="q-back">' + ICON.arrowLeft(16) + ' Back</button>' +
      '<button type="submit" class="btn btn-primary" id="q-next">' + nextLabel + '</button>' +
      '</div></form>';

    host.querySelector('#q-back').addEventListener('click', handleBack);
    host.querySelector('#q-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (state.answers[q.id] === undefined) {
        var err = host.querySelector('#q-error');
        if (err) err.hidden = false;
        var first = host.querySelector('input[type="radio"]');
        if (first) first.focus();
        return;
      }
      handleNext();
    });
    host.querySelectorAll('input[type="radio"]').forEach(function (input) {
      input.addEventListener('change', function () {
        handleSelect(parseInt(input.value, 10));
      });
    });
  }

  /* ---------- COMPUTING ---------- */
  function renderComputing(host) {
    host.innerHTML =
      '<div class="computing">' +
      '<div class="computing-ring" aria-hidden="true"></div>' +
      '<h2 class="h2" id="diag-heading" tabindex="-1">Scoring your answers.</h2>' +
      '</div>';
  }

  /* ---------- RESULTS ---------- */
  function renderResults(host) {
    host.className = 'step-enter';
    host.removeAttribute('style');
    var r = state.result;
    var quad = QUADRANTS[r.quadrant];
    var band = RISK_BANDS[r.riskBand];
    var rec = RECOMMENDATIONS[r.recommendationKey];
    var couldPct = Math.round(r.could * 100);
    var shouldPct = Math.round(r.should * 100);
    var initiative = (state.lead && state.lead.initiative) || 'This project';
    var emailNote = state.emailStatus || (state.viewingSaved ? 'saved' : 'sending');

    host.innerHTML =
      '<div class="results">' +
      '<div class="verdict" style="--verdict-color:' + quad.color + ';--verdict-glow:' + quad.glow + '">' +
      '<div class="verdict-inner stack gap-3">' +
      '<p class="verdict-eyebrow">' + esc(initiative) + '</p>' +
      '<h1 class="verdict-quad" id="diag-heading" tabindex="-1"><em>' + esc(quad.name) + '</em></h1>' +
      '<p><strong style="color:var(--text)">' + esc(quad.headline) + '</strong> ' + esc(quad.summary) + '</p>' +
      '</div></div>' +

      '<div class="card diag-card score-board">' +
      '<dl class="score-list">' +
      '<div><dt>Could you</dt><dd>' + couldPct + '%</dd></div>' +
      '<div><dt>Should you</dt><dd>' + shouldPct + '%</dd></div>' +
      '<div><dt>Strategy gap</dt><dd>' + r.riskScore + '<small>/20</small></dd></div>' +
      '</dl>' +
      '<p class="score-band" style="color:' + band.color + '">' + esc(band.label) + '</p>' +
      '<p class="muted">' + esc(band.summary) + '</p>' +
      '</div>' +

      '<div class="card diag-card">' +
      '<h2 class="h3">Autonomy Decision Matrix</h2>' +
      '<div id="results-matrix"></div>' +
      '</div>' +

      '<div class="rec">' +
      '<p class="rec-chapter">' + esc(rec.chapter) + '</p>' +
      '<h2 class="h3">' + esc(rec.title) + '</h2>' +
      '<p>' + esc(rec.body) + '</p>' +
      '</div>' +

      '<div class="card diag-card next-steps">' +
      '<h2 class="h3">Next</h2>' +
      '<p>The workshop is the next step. Two hours for 5 to 8 senior leaders. You diagnose, then sequence the work.</p>' +
      '<ul class="next-list">' +
      '<li><a class="textlink" href="/workshop/">AI Automation Workshop</a></li>' +
      '<li><a class="textlink" href="/book-a-call/" data-ga-event="book_call_click">Book a call</a></li>' +
      '<li><a class="textlink" href="https://rosenfeldmedia.com/books/what-your-machines-should-do/" target="_blank" rel="noreferrer">What Your Machines Should Do</a></li>' +
      '</ul>' +
      '<div class="result-actions">' +
      '<button type="button" class="btn btn-ghost btn-sm" id="results-copy">Copy summary</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="results-print">Print</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="results-retake">Retake</button>' +
      '</div>' +
      '<p class="muted" id="diag-email-status" data-email-status="' + esc(emailNote) + '">' +
      esc(emailStatusText(emailNote)) + '</p>' +
      '<p class="results-disclaimer-short">Informational only, not professional advice. <a class="textlink" href="/terms/">Terms</a>.</p>' +
      '</div></div>';

    window.SendfullMatrix.render(host.querySelector('#results-matrix'), r, 'You are here');
    host.querySelector('#results-retake').addEventListener('click', handleRetake);
    host.querySelector('#results-copy').addEventListener('click', copySummary);
    host.querySelector('#results-print').addEventListener('click', function () { window.print(); });
  }

  /* ---------- RISK GAUGE (port of RiskGauge.jsx) ---------- */
  function renderGauge(host, score, bandKey) {
    var CX = 100, CY = 104, R = 82, MAX = 20;
    function pt(v) {
      var theta = Math.PI - (v / MAX) * Math.PI;
      return [CX + R * Math.cos(theta), CY - R * Math.sin(theta)];
    }
    function arc(v0, v1) {
      var a = pt(v0), b = pt(v1);
      return 'M ' + a[0] + ' ' + a[1] + ' A ' + R + ' ' + R + ' 0 0 1 ' + b[0] + ' ' + b[1];
    }
    var meta = RISK_BANDS[bandKey];
    var BANDS = [
      { from: 0, to: 7, color: 'var(--risk-deep)' },
      { from: 7, to: 14, color: 'var(--risk-mid)' },
      { from: 14, to: 20, color: 'var(--risk-good)' },
    ];
    var end = pt(score);
    /* arc length of the score fill — for stroke-dash draw-in.
       full 180deg arc length = pi*R; fraction = score/MAX */
    var fillLen = Math.PI * R; /* dasharray length covers the whole semicircle */

    var bandPaths = BANDS.map(function (b) {
      return (
        '<path d="' + arc(b.from, b.to) + '" fill="none" stroke="' + b.color +
        '" stroke-width="13" stroke-linecap="butt" opacity="0.22"/>'
      );
    }).join('');

    var ticks = [0, 10, 20].map(function (v) {
      var t = pt(v);
      return (
        '<text x="' + t[0] + '" y="' + (t[1] + (v === 10 ? -14 : 20)) + '" text-anchor="middle" ' +
        'fill="var(--text-faint)" font-size="9" font-family="var(--font-display)" font-weight="600">' + v + '</text>'
      );
    }).join('');

    host.className = 'gauge';
    host.innerHTML =
      '<svg class="gauge-svg" viewBox="0 0 200 128">' +
      '<path d="' + arc(0, 20) + '" fill="none" stroke="oklch(100% 0 0 / 0.07)" stroke-width="13" stroke-linecap="round"/>' +
      bandPaths +
      '<path class="gauge-fill" d="' + arc(0, Math.max(score, 0.01)) + '" fill="none" stroke="' + meta.color +
      '" stroke-width="13" stroke-linecap="round" style="--gauge-len:' + fillLen + '"/>' +
      '<circle class="gauge-end" cx="' + end[0] + '" cy="' + end[1] + '" r="9" fill="var(--bg)" stroke="' + meta.color + '" stroke-width="4"/>' +
      ticks +
      '</svg>' +
      '<div class="center" style="margin-top:-28px">' +
      '<div class="gauge-score" style="color:' + meta.color + '">' +
      '<span data-countup="' + score + '" data-duration="1.5">0</span>' +
      '<span style="font-size:1.1rem;color:var(--text-faint)">/20</span></div>' +
      '<div class="gauge-band" style="color:' + meta.color + '">' + esc(meta.label) + '</div>' +
      '</div>';

    observeOnce(host, 0.5, function () {
      host.classList.add('in');
    });
  }

  /* ---------- shared helpers ---------- */
  /* in-view detection — scroll-based, reliable in every browser
     (no IntersectionObserver dependency). */
  var _watch = [];
  function _watchCheck() {
    var vh = window.innerHeight;
    _watch = _watch.filter(function (w) {
      var r = w.el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh * 0.9 && (r.width || r.height)) {
        w.cb();
        return false;
      }
      return true;
    });
    if (!_watch.length) {
      document.removeEventListener('scroll', _watchCheck, { capture: true });
    }
  }
  function whenInView(el, cb) {
    if (!el) {
      cb();
      return;
    }
    var reduce =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      cb();
      return;
    }
    if (!_watch.length) {
      /* capture-phase on document catches scroll from <body> too */
      document.addEventListener('scroll', _watchCheck, { capture: true, passive: true });
    }
    _watch.push({ el: el, cb: cb });
    _watchCheck();
  }

  /* signature kept (threshold arg ignored) so callers need no change */
  function observeOnce(el, threshold, cb) {
    whenInView(el, cb);
  }

  function initCountUps(scope) {
    var reduce =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function run(el) {
      var to = parseFloat(el.getAttribute('data-countup')) || 0;
      var dur = (parseFloat(el.getAttribute('data-duration')) || 1.4) * 1000;
      if (reduce) {
        el.textContent = String(to);
        return;
      }
      var start = performance.now();
      function tick(now) {
        var t = Math.min((now - start) / dur, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(eased * to));
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    Array.prototype.slice
      .call(scope.querySelectorAll('[data-countup]'))
      .forEach(function (el) {
        whenInView(el, function () {
          run(el);
        });
      });
  }

  /* ============================================================
     HANDLERS (mirror Diagnostic.jsx)
     ============================================================ */
  function enterQuestions(index, resumed) {
    state.qIndex = index;
    state.phase = 'questions';
    state.viewingSaved = false;
    if (resumed) track('diagnostic_resume');
    else {
      track('diagnostic_start');
      track('toolkit_start', { tool: 'diagnostic' });
    }
    track('toolkit_step', {
      step_number: index + 1,
      step_count: TOTAL_QUESTIONS,
      tool: 'diagnostic'
    });
    render();
  }

  function handleLeadSubmit(data) {
    state.lead = data;
    track('diagnostic_lead_submit');
    saveDraft({ lead: data, answers: state.answers });
    goComputing();
  }

  function handleSelect(points) {
    var q = QUESTIONS[state.qIndex];
    var prev = state.answers[q.id];
    if (prev !== points) {
      state.answers[q.id] = points;
      track('diagnostic_question_answered', {
        question_index: state.qIndex + 1,
        question_id: q.id,
      });
      saveDraft({ lead: state.lead, answers: state.answers });
    }
    var err = panelEl.querySelector('#q-error');
    if (err) err.hidden = true;
  }

  function handleNext() {
    var q = QUESTIONS[state.qIndex];
    if (state.answers[q.id] === undefined) return;
    if (state.qIndex >= TOTAL_QUESTIONS - 1) {
      state.phase = 'lead';
      render();
    } else {
      state.qIndex += 1;
      track('toolkit_step', {
        step_number: state.qIndex + 1,
        step_count: TOTAL_QUESTIONS,
        tool: 'diagnostic'
      });
      render();
    }
  }

  function handleBack() {
    if (state.phase === 'lead') {
      state.qIndex = TOTAL_QUESTIONS - 1;
      state.phase = 'questions';
      render();
    } else if (state.phase === 'questions') {
      if (state.qIndex === 0) {
        window.location.href = '/diagnostic/';
      } else {
        state.qIndex -= 1;
        render();
      }
    }
  }

  function handleRetake() {
    track('diagnostic_retake');
    clearDraft();
    savedSubmission = false;
    state.answers = {};
    state.lead = null;
    state.qIndex = 0;
    state.result = null;
    state.emailStatus = null;
    state.viewingSaved = false;
    enterQuestions(0, false);
  }

  function handleViewLast() {
    var record = latestSubmission();
    if (!record || !record.result) return;
    state.lead = record.lead;
    state.answers = record.answers || {};
    state.result = record.result;
    state.viewingSaved = true;
    state.emailStatus = 'saved';
    savedSubmission = true;
    state.phase = 'results';
    render();
  }

  function buildShareText(lead, result) {
    var quad = QUADRANTS[result.quadrant];
    var band = RISK_BANDS[result.riskBand];
    var rec = RECOMMENDATIONS[result.recommendationKey];
    return [
      'Automation Readiness Diagnostic',
      'Project: ' + ((lead && lead.initiative) || ''),
      'Quadrant: ' + quad.name + '. ' + quad.headline,
      'Could you: ' + Math.round(result.could * 100) + '% (' + result.section2 + '/20)',
      'Should you: ' + Math.round(result.should * 100) + '% (' + result.section3 + '/20)',
      'Strategy gap: ' + band.label + ' (' + result.riskScore + '/20)',
      'Next: ' + rec.title + '. ' + rec.body,
      'https://www.sendfull.com/diagnostic/',
    ].join('\n');
  }

  function copySummary() {
    var text = buildShareText(state.lead, state.result);
    var btn = document.getElementById('results-copy');
    function done() {
      if (!btn) return;
      var prev = btn.textContent;
      btn.textContent = 'Copied';
      window.setTimeout(function () { btn.textContent = prev; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-999px';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(area);
  }

  function goComputing() {
    state.viewingSaved = false;
    state.phase = 'computing';
    render();
    var reduce =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(function () {
      var r = computeResult(state.answers);
      state.result = r;
      if (!savedSubmission) {
        savedSubmission = true;
        saveSubmission({ lead: state.lead, answers: state.answers, result: r });
        clearDraft();
        track('diagnostic_complete', {
          quadrant: r.quadrant,
          risk_band: r.riskBand,
          recommendation: r.recommendationKey,
          could_score: r.section2,
          should_score: r.section3,
          risk_score: r.riskScore,
        });
        track('toolkit_complete', {
          tool: 'diagnostic',
          step_count: TOTAL_QUESTIONS
        });
        sendResultsEmail(state.lead, r);
        try {
          var sheetPayload = buildSheetPayload(state.lead, state.answers);
          fetch(SHEET_WEB_APP_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(sheetPayload),
          }).catch(function () {});
        } catch (e) {
          /* sheet save must never break the results screen */
        }
      }
      state.phase = 'results';
      writeShareHash(r);
      render();
    }, reduce ? 0 : COMPUTE_MS);
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function resultFromSections(section1, section2, section3) {
    var could = section2 / 20;
    var should = section3 / 20;
    var quadrant = getQuadrant(could, should);
    var riskBand = getRiskBand(section1);
    return {
      section1: section1,
      section2: section2,
      section3: section3,
      could: could,
      should: should,
      quadrant: quadrant,
      riskScore: section1,
      riskBand: riskBand,
      recommendationKey: getRecommendationKey(quadrant, section1),
    };
  }

  function readSharedResult() {
    var match = /^#s=(\d{1,2}),(\d{1,2}),(\d{1,2})$/.exec(window.location.hash || '');
    if (!match) return null;
    var scores = [1, 2, 3].map(function (i) { return parseInt(match[i], 10); });
    if (scores.some(function (n) { return n < 0 || n > 20; })) return null;
    return resultFromSections(scores[0], scores[1], scores[2]);
  }

  function writeShareHash(result) {
    var hash = '#s=' + result.section1 + ',' + result.section2 + ',' + result.section3;
    if (window.location.hash === hash) return;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search + hash);
    }
  }

  function init() {
    panelEl = document.getElementById('diag-panel');
    barExtraEl = document.getElementById('diag-bar-extra');
    progressSlotEl = document.getElementById('diag-progress-slot');
    if (!panelEl || !barExtraEl) return;

    /* hydrate any saved draft */
    var draft = loadDraft();
    var shared = readSharedResult();
    if (shared) {
      state.result = shared;
      state.viewingSaved = true;
      state.emailStatus = 'shared';
      state.phase = 'results';
      savedSubmission = true;
      render();
      return;
    }

    if (draft.lead) state.lead = draft.lead;
    if (draft.answers) state.answers = draft.answers;

    if (isComplete(state.answers)) {
      track('diagnostic_resume');
      state.phase = 'lead';
      render();
    } else if (answeredCount(state.answers) > 0 || state.lead) {
      enterQuestions(firstUnanswered(), true);
    } else {
      enterQuestions(0, false);
    }
  }

  if (typeof document !== 'undefined' && document && document.getElementById) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildSheetPayload: buildSheetPayload };
  }
})();
