const dashboardScreen = document.getElementById('dashboard-screen');
const missionMapScreen = document.getElementById('mission-map-screen');
const caseFileScreen = document.getElementById('case-file-screen');
const missionScreen = document.getElementById('mission-screen');
const missionResultScreen = document.getElementById('mission-result-screen');
const finalSummaryScreen = document.getElementById('final-summary-screen');
const feedbackToast = document.getElementById('feedback-toast');

const enterControl = document.getElementById('enter-control');
const dashboardBack = document.getElementById('dashboard-back');
const missionCards = document.getElementById('mission-cards');
const caseTitle = document.getElementById('case-title');
const caseSummary = document.getElementById('case-summary');
const caseId = document.getElementById('case-id');
const caseType = document.getElementById('case-type');
const caseRisk = document.getElementById('case-risk');
const caseObjective = document.getElementById('case-objective');
const caseEvidence = document.getElementById('case-evidence');
const caseSuccess = document.getElementById('case-success');
const caseWarning = document.getElementById('case-warning');
const beginInvestigation = document.getElementById('begin-investigation');
const caseMap = document.getElementById('case-map');

const missionHeroLabel = document.getElementById('mission-hero-label');
const missionHeading = document.getElementById('mission-heading');
const missionInstruction = document.getElementById('mission-instruction');
const missionDescription = document.getElementById('mission-description');
const missionHealth = document.getElementById('mission-health');
const missionRisk = document.getElementById('mission-risk');
const missionScoreDisplay = document.getElementById('mission-score');
const missionCreditsDisplay = document.getElementById('mission-credits');
const missionMain = document.getElementById('mission-main');
const evidenceLog = document.getElementById('evidence-log');
const activityLog = document.getElementById('activity-log');
const toolkitPanel = document.getElementById('toolkit-panel');
const toolkitStatus = document.getElementById('toolkit-status');
const toolkitCredits = document.getElementById('toolkit-credits');
const missionBackBtn = document.getElementById('mission-back');
const missionRestartBtn = document.getElementById('mission-restart');
const missionCompleteBtn = document.getElementById('mission-complete');

const resultHeading = document.getElementById('result-heading');
const resultSummary = document.getElementById('result-summary');
const resultFound = document.getElementById('result-found');
const resultMissed = document.getElementById('result-missed');
const resultCorrect = document.getElementById('result-correct');
const resultRisky = document.getElementById('result-risky');
const resultCredits = document.getElementById('result-credits');
const resultGrade = document.getElementById('result-grade');
const resultLesson = document.getElementById('result-lesson');
const resultMap = document.getElementById('result-map');
const resultNext = document.getElementById('result-next');
const resultEvidenceDetail = document.getElementById('result-evidence-detail');

const finalScore = document.getElementById('final-score');
const finalCompleted = document.getElementById('final-completed');
const finalThreats = document.getElementById('final-threats');
const finalCredits = document.getElementById('final-credits');
const finalGrade = document.getElementById('final-grade');
const finalHealth = document.getElementById('final-health');
const finalBadge = document.getElementById('final-badge');
const finalUserName = document.getElementById('final-user-name');
const finalUserEmail = document.getElementById('final-user-email');
const finalSavedStatus = document.getElementById('final-saved-status');
const finalLossAvoided = document.getElementById('final-loss-avoided');
const finalLossCaused = document.getElementById('final-loss-caused');
const finalLesson = document.getElementById('final-lesson');
const finalReportText = document.getElementById('final-report-text');
const viewSavedResultsButton = document.getElementById('view-saved-results-button');
const savedResultsPanel = document.getElementById('saved-results-panel');
const savedResultsList = document.getElementById('saved-results-list');
const restartButton = document.getElementById('restart-button');

const loginScreen = document.getElementById('login-screen');
const authModeLogin = document.getElementById('auth-mode-login');
const authModeRegister = document.getElementById('auth-mode-register');
const authNameField = document.getElementById('auth-name-field');
const authNameInput = document.getElementById('auth-name');
const authEmailInput = document.getElementById('auth-email');
const authPasswordInput = document.getElementById('auth-password');
const authSubmit = document.getElementById('auth-submit');
const authSkip = document.getElementById('auth-skip');
const dashboardUserName = document.getElementById('dashboard-user-name');

let authMode = 'login';
let currentUser = null;

const dashboardHealth = document.getElementById('dashboard-health');
const dashboardRisk = document.getElementById('dashboard-risk');
const dashboardScore = document.getElementById('dashboard-score');
const dashboardCredits = document.getElementById('dashboard-credits');
const dashboardCompleted = document.getElementById('dashboard-completed');
const dashboardThreats = document.getElementById('dashboard-threats');
const dashboardBadge = document.getElementById('dashboard-badge');

const player = {
  health: 100,
  score: 0,
  completed: 0,
  threats: 0,
  badge: 'Threat Tracker',
  credits: 1000,
  lossAvoided: 0,
  lossCaused: 0,
  timelineStage: 0,
  earnedBadges: [], // Array of earned mission badges
  creditTransactions: [] // Array of credit transaction records
};

// Mission badge definitions: regular badge and perfect badge
const missionBadges = {
  inbox: { name: 'Inbox Investigator', perfect: 'Perfect Inbox Investigator' },
  website: { name: 'URL Detective', perfect: 'Perfect URL Detective' },
  chat: { name: 'OTP Protector', perfect: 'Perfect OTP Protector' },
  call: { name: 'Caller Verification Specialist', perfect: 'Perfect Caller Verification Specialist' },
  review: { name: 'Awareness Builder', perfect: 'Perfect Awareness Builder' },
  final: { name: 'CyberShield Guardian', perfect: 'Perfect CyberShield Guardian' }
};

const missions = [
  {
    id: 'inbox',
    name: 'Suspicious Inbox',
    label: 'Email Investigation',
    caseId: '#0427',
    threatType: 'Phishing Attack',
    risk: 'High',
    objective: 'Inspect the email client, identify suspicious elements, and document evidence without triggering the threat actor.',
    evidence: ['Sender address', 'Urgent demand', 'Suspicious link', 'Password request', 'Attachment clue', 'Reply-to mismatch'],
    success: 'Collect at least five pieces of evidence and report the malicious message.',
    warning: 'Interacting with the wrong part of the email may trigger risk escalation.',
    type: 'inbox'
  },
  {
    id: 'website',
    name: 'Fake Website',
    label: 'Browser Forensics',
    caseId: '#0561',
    threatType: 'Spoofed Login Page',
    risk: 'High',
    objective: 'Explore the browser page, examine the URL, and gather evidence that the site is not legitimate.',
    evidence: ['Address bar', 'HTTP warning', 'Fake logo', 'Urgent banner', 'Countdown timer', 'Password field', 'Support chat', 'Footer typo'],
    success: 'Find the suspicious page details and scan the URL for a high-risk warning.',
    warning: 'Clicking the wrong element may increase risk and reduce system health.',
    type: 'website'
  },
  {
    id: 'chat',
    name: 'WhatsApp Scammer',
    label: 'Messaging Threat',
    caseId: '#0734',
    threatType: 'Social Engineering Chat',
    risk: 'Medium',
    objective: 'Monitor the scammer conversation and choose safe actions to protect the account.',
    evidence: ['Scam request', 'OTP demand', 'Urgent tone', 'Sender spoof', 'Suspicious link'],
    success: 'Block or report the contact before giving away any one-time codes.',
    warning: 'Sharing OTP or replying without verification can compromise the account.',
    type: 'chat'
  },
  {
    id: 'call',
    name: 'Impersonation Call',
    label: 'Voice Threat',
    caseId: '#0882',
    threatType: 'Caller Impersonation',
    risk: 'High',
    objective: 'Handle the incoming call, monitor the pressure, and prevent the attacker from obtaining sensitive credentials.',
    evidence: ['Caller name', 'Fake organisation', 'Pressure script', 'OTP request', 'Password request', 'Remote access demand'],
    success: 'End the call safely or verify the caller through an official channel.',
    warning: 'The pressure meter will rise if you hesitate or keep the call active too long.',
    type: 'call'
  },
  {
    id: 'review',
    name: 'Final Revision',
    label: 'Knowledge Review',
    caseId: '#0999',
    threatType: 'Operational Review',
    risk: 'Low',
    objective: 'Complete a short revision of key concepts after the investigations.',
    evidence: ['Review points', 'Correct choices', 'Risk awareness'],
    success: 'Answer the final checklist to confirm your understanding.',
    warning: 'This review is your last chance to secure bonus points.',
    type: 'review'
  }
];

const missionIcons = {
  inbox: '📧',
  website: '🌐',
  chat: '💬',
  call: '📞',
  review: '🧠'
};

const preTestScreen = document.getElementById('pre-test-screen');
const postTestScreen = document.getElementById('post-test-screen');
const preTestTitle = document.getElementById('pre-test-title');
const preTestQuestion = document.getElementById('pre-test-question');
const preTestAnswers = document.getElementById('pre-test-answers');
const preTestProgress = document.getElementById('pre-test-progress');
const preTestScoreDisplay = document.getElementById('pre-test-score');
const preTestSubmit = document.getElementById('pre-test-submit');
const pretestSkip = document.getElementById('pretest-skip');

const postTestTitle = document.getElementById('post-test-title');
const postTestQuestion = document.getElementById('post-test-question');
const postTestAnswers = document.getElementById('post-test-answers');
const postTestProgress = document.getElementById('post-test-progress');
const postTestScoreDisplay = document.getElementById('post-test-score');
const postTestSubmit = document.getElementById('post-test-submit');

const finalPreTestScore = document.getElementById('final-pre-test');
const finalPostTestScore = document.getElementById('final-post-test');
const finalImprovement = document.getElementById('final-improvement');
const attackTimeline = document.getElementById('attack-timeline');

const preTestQuestions = [
  {
    question: 'You receive an urgent email from IT asking you to reset your password through a link. What should you do?',
    answers: ['Click the link and reset immediately', 'Ignore it and delete the email', 'Reply asking for more details', 'Forward it to a colleague'],
    correct: 1
  },
  {
    question: 'A chat message asks for your OTP to confirm a bank transfer. How do you respond?',
    answers: ['Share the OTP right away', 'Ask them to use official channels', 'Tell them you will send it later', 'Give them your account number too'],
    correct: 1
  },
  {
    question: 'A caller says they are from security and wants your password. What is the safest action?',
    answers: ['Provide the password to resolve it', 'Hang up and call the official number', 'Let them keep the call open', 'Ask them for more personal details'],
    correct: 1
  },
  {
    question: 'A login page looks slightly off and the URL is unfamiliar. What is most suspicious?',
    answers: ['The page asks for username only', 'The site uses HTTPS', 'The URL domain does not match the company', 'The page has a login form'],
    correct: 2
  },
  {
    question: 'An email offers a gift if you reply with account information. What should you do?',
    answers: ['Reply with the info', 'Click the gift link immediately', 'Report it as suspicious', 'Forward it to your friends'],
    correct: 2
  }
];

const postTestQuestions = [
  {
    question: 'Your bank chat warns of a login from another country and asks for your password. What is the best response?',
    answers: ['Send the password to secure the account', 'Ignore the message and contact the bank independently', 'Ask the sender for proof', 'Share the message with a friend'],
    correct: 1
  },
  {
    question: 'A website asks you to update billing details after clicking an email link. What indicates phishing?',
    answers: ['The URL domain is unfamiliar', 'The site has a login form', 'The message uses your name', 'The page loads quickly'],
    correct: 0
  },
  {
    question: 'In a call, the speaker acts urgent and says your account will be frozen. What should you do?',
    answers: ['Stay on the line and comply', 'Hang up and verify through official contact info', 'Provide the requested codes', 'Agree to install their app'],
    correct: 1
  },
  {
    question: 'An email sender looks legitimate, but the reply-to address is different. What is the safest assumption?',
    answers: ['It is a normal variation', 'The message may be spoofed', 'Reply and ask if it is real', 'Trust it if it has a logo'],
    correct: 1
  },
  {
    question: 'Your system asks for immediate sign-in because of an account lockout. What should you do?',
    answers: ['Sign in with the prompt', 'Verify the request independently before acting', 'Send a confirmation email', 'Use a different device'],
    correct: 1
  }
];

const reviewQuestions = [
  {
    question: 'A suspicious message asks you to reset credentials through an unknown link. What should you do?',
    answers: ['Click the link and respond immediately', 'Verify the message through official channels before acting', 'Send a screenshot to a friend', 'Ignore everything and close your browser'],
    correct: 1
  },
  {
    question: 'A caller says urgent action is needed and asks for your OTP. The safest choice is:',
    answers: ['Share the OTP to resolve the issue', 'Ask for caller verification and hang up if not verified', 'Keep the call active and comply slowly', 'Provide the password instead of the OTP'],
    correct: 1
  },
  {
    question: 'A login page looks similar to your bank but the URL is different. How should you respond?',
    answers: ['Enter credentials to check if it works', 'Report it and do not use the page', 'Share the page with your colleague', 'Refresh the page and continue'],
    correct: 1
  }
];

let preTestScore = 0;
let postTestScore = 0;
let currentPreTestIndex = 0;
let currentPostTestIndex = 0;
let selectedPreTestAnswer = null;
let selectedPostTestAnswer = null;

let currentMissionIndex = null;
let activeMission = null;
let missionState = {};
let resultSaved = false;
let resultSaving = false;

function showScreen(screen) {
  [loginScreen, dashboardScreen, preTestScreen, missionMapScreen, caseFileScreen, missionScreen, missionResultScreen, postTestScreen, finalSummaryScreen].forEach(el => {
    el.classList.toggle('active-screen', el === screen);
  });
}

function updateDashboard() {
  dashboardHealth.textContent = `${player.health}%`;
  dashboardRisk.textContent = player.health > 70 ? 'Low Risk' : player.health > 40 ? 'Medium Risk' : 'High Risk';
  dashboardScore.textContent = player.score;
  dashboardCredits.textContent = player.credits;
  dashboardCompleted.textContent = player.completed;
  dashboardThreats.textContent = player.threats;
  dashboardBadge.textContent = player.badge;

  const earnedCount = player.earnedBadges.length;
  const badgeSummary = document.getElementById('dashboard-earned-badges');
  const badgeDescription = document.getElementById('dashboard-badge-description');
  if (badgeSummary) {
    badgeSummary.textContent = earnedCount > 0 ? `🏆 ${earnedCount} badge${earnedCount === 1 ? '' : 's'} earned` : 'No badges earned yet';
  }
  if (badgeDescription) {
    badgeDescription.textContent = earnedCount > 0 ? `You have earned ${earnedCount} mission badge${earnedCount === 1 ? '' : 's'}.` : 'Complete missions to earn badges and build your cyber reputation.';
  }
}

function updateMissionStatus() {
  missionHealth.textContent = `${player.health}%`;
  missionRisk.textContent = player.health > 70 ? 'Low' : player.health > 40 ? 'Medium' : 'High';
  missionScoreDisplay.textContent = player.score;
  missionCreditsDisplay.textContent = player.credits;
  renderCreditTransactions();
}

function renderCreditTransactions() {
  const logContainer = document.getElementById('credit-transaction-log');
  if (!logContainer) return;
  if (!player.creditTransactions || player.creditTransactions.length === 0) {
    logContainer.innerHTML = '<div class="transaction-empty">No credit activity yet.</div>';
    return;
  }
  const items = player.creditTransactions.slice(-8).reverse().map(tx => {
    const sign = tx.amount > 0 ? '+' : '';
    const styleClass = tx.amount > 0 ? 'transaction-gain' : 'transaction-loss';
    return `
      <div class="transaction-row ${styleClass}">
        <span class="transaction-reason">${tx.reason}</span>
        <span class="transaction-amount">${sign}${tx.amount} SC</span>
      </div>
    `;
  }).join('');
  logContainer.innerHTML = items;
}

function createMissionCards() {
  missionCards.innerHTML = missions.map((mission, index) => `
    <div class="dashboard-card mission-card">
      <div class="mission-top">
        <span class="mission-number">Case ${index + 1}</span>
        <span class="mission-difficulty">${mission.risk}</span>
      </div>
      <div class="mission-emoji">${missionIcons[mission.type] || '🧠'}</div>
      <div class="card-title">${mission.label}</div>
      <h3>${mission.name}</h3>
      <p>${mission.objective}</p>
      <div class="mission-meta">
        <span>Case ID ${mission.caseId}</span>
        <span>${mission.threatType}</span>
      </div>
      <button class="primary-button" data-index="${index}">Open Case File</button>
    </div>
  `).join('');
  missionCards.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => showCaseFile(Number(button.dataset.index)));
  });
}

function showCaseFile(index) {
  currentMissionIndex = index;
  activeMission = missions[index];
  caseTitle.textContent = `${activeMission.name}`;
  caseSummary.textContent = activeMission.objective;
  caseId.textContent = activeMission.caseId;
  caseType.textContent = activeMission.threatType;
  caseRisk.textContent = activeMission.risk;
  caseObjective.textContent = activeMission.objective;
  caseEvidence.innerHTML = activeMission.evidence.map(item => `<li>${item}</li>`).join('');
  caseSuccess.textContent = activeMission.success;
  caseWarning.textContent = activeMission.warning;
  showScreen(caseFileScreen);
}

function beginMission() {
  missionState = {
    evidence: [],
    found: 0,
    missed: 0,
    correct: 0,
    risky: 0,
    actions: [],
    phase: 0,
    pressure: 0,
    timer: null,
    urlScanned: false,
    weaknessCounts: {},
    strengthCounts: {},
    toolsUsed: {},
    safeActions: 0,
    reported: false,
    markedSafe: false,
    openedEmail: false,
    manualUrlIdentified: false,
    callCompleted: false,
    callSafe: false,
    usedActions: new Set(),
    collectedEvidence: new Set(),
    completed: false,
    reviewAnswers: {},
    reviewSubmitted: false,
    reviewFeedback: [],
    reviewCorrect: 0,
    callTime: 0
  };
  missionHeroLabel.textContent = activeMission.type === 'review' ? 'Knowledge Review Mission' : activeMission.label;
  missionHeading.textContent = activeMission.name;
  missionDescription.textContent = activeMission.objective;
  renderMissionContent(activeMission.type);
  updateMissionInstruction();
  renderToolkitPanel();
  setToolkitStatus('Choose a tool to analyze the threat.');
  updateMissionStatus();
  updateEvidenceLog();
  logActivity('Mission launched. Stay sharp.');
  updateMissionFooter();
  showScreen(missionScreen);
}

function restartMission() {
  // Restart the current mission without resetting the whole operation
  if (!activeMission) return;
  if (missionState.timer) {
    clearInterval(missionState.timer);
    missionState.timer = null;
  }
  beginMission();
  showToast('Mission restarted.', 'success');
}

function getFinishLabelByType(type) {
  if (type === 'chat') return 'Finish WhatsApp Investigation';
  if (type === 'inbox') return 'Finish Inbox Investigation';
  if (type === 'website') return 'Finish Website Investigation';
  if (type === 'call') return 'Finish Call Investigation';
  if (type === 'review') return 'Finish Investigation';
  return 'Finish Investigation';
}

function checkMissionCompletion() {
  if (!activeMission || !missionState) return { complete: false, message: 'No active mission.' };
  const type = activeMission.type;
  if (type === 'review') {
    if (missionState.reviewSubmitted) return { complete: true };
    return { complete: false, message: 'Submit the review to enable mission completion.' };
  }
  if (type === 'chat') {
    if (missionState.safeActions >= 2) return { complete: true };
    return { complete: false, missing: 2 - missionState.safeActions, message: `You need ${2 - missionState.safeActions} more safe actions to finish this mission.` };
  }
  if (type === 'inbox') {
    const found = missionState.evidence.length;
    const classified = missionState.classifiedCount || 0;
    const neededFlags = Math.max(0, 5 - found);
    const neededClassified = Math.max(0, (missionState.emails || []).length - classified);
    const missing = [];
    if (neededFlags > 0) missing.push(`${neededFlags} more red flags`);
    if (neededClassified > 0) missing.push(`classify ${neededClassified} emails`);
    if (!missionState.reportedPhishing) missing.push('report at least one phishing email');
    if (neededFlags === 0 && neededClassified === 0 && missionState.reportedPhishing) return { complete: true };
    return { complete: false, message: `You need ${missing.join(', ')} before completing this investigation.` };
  }
  if (type === 'website') {
    const found = missionState.websiteClicks.size || 0;
    const hasUrlCheck = missionState.urlScanned || missionState.urlIdentified;
    const reported = missionState.websiteReported;
    if (found >= 5 && hasUrlCheck && reported) return { complete: true };
    const missing = [];
    if (found < 5) missing.push(`${5 - found} more red flags`);
    if (!hasUrlCheck) missing.push('URL Scanner or URL inspection');
    if (!reported) missing.push('Report the website');
    return { complete: false, message: `You need ${missing.join(', ')} before completing this investigation.` };
  }
  if (type === 'call') {
    if (missionState.callCompleted && missionState.callSafe) return { complete: true };
    return { complete: false, message: 'Handle the call safely (hang up or verify) to complete this mission.' };
  }
  // default for other missions: require 3 evidence
  if (missionState.evidence.length >= 3) return { complete: true };
  return { complete: false, missing: Math.max(0, 3 - missionState.evidence.length), message: `You need ${Math.max(0, 3 - missionState.evidence.length)} more evidence items before completing this mission.` };
}

function updateMissionFooter() {
  if (!missionCompleteBtn) return;
  const status = checkMissionCompletion();
  missionCompleteBtn.disabled = !status.complete;
  missionCompleteBtn.textContent = status.complete ? getFinishLabelByType(activeMission.type) : 'Complete Mission';
}

function getMissionInstruction(type) {
  switch (type) {
    case 'chat':
      return 'Complete at least two safe actions to neutralise the scammer.';
    case 'inbox':
      return 'Find 3 evidence items and report the email.';
    case 'website':
      return 'Find 4 suspicious page elements or use the URL scanner.';
    case 'call':
      return 'Avoid sharing private information and verify officially.';
    case 'review':
      return 'Answer all review questions and submit the review to finish the mission.';
    default:
      return activeMission ? activeMission.objective : '';
  }
}

function renderMissionContent(type) {
  if (type === 'inbox') return renderInboxInvestigation();
  if (type === 'website') return renderWebsiteInvestigation();
  if (type === 'chat') return renderChatInvestigation();
  if (type === 'call') return renderCallInvestigation();
  if (type === 'review') return renderReviewInvestigation();
}

function updateMissionStatus() {
  missionHealth.textContent = `${player.health}%`;
  missionRisk.textContent = player.health > 70 ? 'Low' : player.health > 40 ? 'Medium' : 'High';
  missionScoreDisplay.textContent = player.score;
  missionCreditsDisplay.textContent = player.credits;
  renderCreditTransactions();
  updateMissionInstruction();
}

function updateEvidenceLog() {
  evidenceLog.innerHTML = missionState.evidence.map(item => `<li>${item}</li>`).join('') || '<li>Evidence will appear here as you inspect the scene.</li>';
}

function updateMissionInstruction() {
  if (!activeMission || !missionState) return;
  let instruction = '';
  switch (activeMission.type) {
    case 'inbox': {
      const found = missionState.evidence.length;
      const needed = Math.max(0, 5 - found);
      instruction = `Open each email and click 5 red flags that suggest it is fake. Evidence found: ${found}/5.`;
      instruction += needed > 0 ? ` Find ${needed} more red flags.` : ' Evidence target reached. Classify every message and report the phishing threat.';
      break;
    }
    case 'website': {
      const found = missionState.websiteClicks?.size || 0;
      const hasUrlCheck = missionState.urlScanned || missionState.urlIdentified;
      const reported = missionState.websiteReported;
      const needed = Math.max(0, 5 - found);
      instruction = `Click on 5 suspicious elements on this fake bank webpage. Found: ${found}/5.`;
      if (needed > 0) {
        instruction += ` Find ${needed} more red flags.`;
      } else {
        instruction += ` Use URL Scanner or click the address bar. `;
        instruction += hasUrlCheck ? 'Report the website to complete the mission.' : 'Then report the website.';
      }
      break;
    }
    case 'chat': {
      const safe = missionState.safeActions || 0;
      const needed = Math.max(0, 2 - safe);
      instruction = `Choose safe actions and avoid sharing confidential information. Safe actions: ${safe}/2.`;
      instruction += needed > 0 ? ` Complete ${needed} more safe actions.` : ' You are ready to finish the conversation safely.';
      break;
    }
    case 'call': {
      instruction = `Manage the pressure meter and verify the caller. Pressure at ${missionState.pressure || 0}%.`;
      break;
    }
    case 'review': {
      const answered = Object.keys(missionState.reviewAnswers || {}).length;
      const pending = Math.max(0, reviewQuestions.length - answered);
      instruction = `Submit your final review answers to complete the mission. Answers selected: ${answered}/${reviewQuestions.length}.`;
      instruction += pending > 0 ? ` Choose ${pending} more review options.` : ' Submit the review when ready.';
      break;
    }
    default:
      instruction = activeMission.objective;
  }
  missionInstruction.textContent = instruction;
}

function logActivity(message) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  activityLog.innerHTML = `<div>[${time}] ${message}</div>` + activityLog.innerHTML;
}

function addWeakness(category) {
  missionState.weaknessCounts = missionState.weaknessCounts || {};
  missionState.weaknessCounts[category] = (missionState.weaknessCounts[category] || 0) + 1;
  logActivity(`Weakness identified: ${category}`);
}

function addStrength(category) {
  missionState.strengthCounts = missionState.strengthCounts || {};
  missionState.strengthCounts[category] = (missionState.strengthCounts[category] || 0) + 1;
  logActivity(`Strength identified: ${category}`);
}

function recordWeaknessByReason(reason) {
  const text = reason.toLowerCase();
  if (text.includes('otp')) return addWeakness('OTP Scams');
  if (text.includes('password') || text.includes('remote access')) return addWeakness('Poor Verification');
  if (text.includes('caller') || text.includes('impersonation') || text.includes('impostor')) return addWeakness('Impersonation Calls');
  if (text.includes('urgency') || text.includes('pressure')) return addWeakness('Social Engineering Pressure');
  if (text.includes('suspicious link') || text.includes('link')) return addWeakness('Suspicious Links');
  if (text.includes('fake') || text.includes('website') || text.includes('url')) return addWeakness('Fake Websites');
  if (text.includes('phishing') || text.includes('malicious email') || text.includes('email')) return addWeakness('Phishing Emails');
  return null;
}

function recordStrengthByEvidence(item) {
  const text = item.toLowerCase();
  if (text.includes('reported') || text.includes('scam reported')) return addStrength('Reported phishing');
  if (text.includes('verified') || text.includes('official') || text.includes('verification')) return addStrength('Verified officially');
  if (text.includes('blocked') || text.includes('scammer')) return addStrength('Blocked scammer');
  if (text.includes('url scanner') || text.includes('url scan') || text.includes('fake url') || text.includes('manual url')) return addStrength('Identified fake URL');
  if (text.includes('otp') && (text.includes('protected') || text.includes('never share') || text.includes('refused'))) return addStrength('Refused OTP requests');
  if (text.includes('evidence') || text.includes('inspected') || text.includes('collected') || text.includes('verified safe')) return addStrength('Collected correct evidence');
  return null;
}

function getWeakestArea() {
  const weaknesses = missionState.weaknessCounts || {};
  const entries = Object.entries(weaknesses);
  if (entries.length === 0) return 'No major weakness detected';
  const [best, count] = entries.reduce((max, entry) => entry[1] > max[1] ? entry : max, [null, 0]);
  return count > 0 ? best : 'No major weakness detected';
}

function getStrongestBehaviour() {
  const strengths = missionState.strengthCounts || {};
  const entries = Object.entries(strengths);
  if (entries.length === 0) return 'Balanced investigation';
  const [best, count] = entries.reduce((max, entry) => entry[1] > max[1] ? entry : max, [null, 0]);
  return count > 0 ? best : 'Balanced investigation';
}

function getRiskHeatmapLevels() {
  const weaknesses = missionState.weaknessCounts || {};
  const categories = [
    'Phishing Emails',
    'Fake Websites',
    'OTP Scams',
    'Impersonation Calls',
    'Suspicious Links',
    'Social Engineering Pressure',
    'Poor Verification'
  ];
  const heatmap = {};
  categories.forEach(category => {
    const value = weaknesses[category] || 0;
    if (value >= 3) heatmap[category] = 'High';
    else if (value >= 1) heatmap[category] = 'Medium';
    else heatmap[category] = 'Low';
  });
  return heatmap;
}

function getCyberReadinessLevel() {
  const testScore = player.postTestScore || 0;
  const healthScore = player.health || 0;
  const creditScore = Math.min(player.credits, 1500);
  const mistakeScore = Math.max(0, 5 - (missionState.risky || 0));
  const lossScore = Math.max(0, 20000 - player.lossCaused);

  const score = testScore * 20 + healthScore * 1.3 + creditScore / 10 + mistakeScore * 15 + lossScore / 200;
  if (score >= 420) return 'CyberShield Expert';
  if (score >= 330) return 'Cyber Guardian';
  if (score >= 250) return 'Cautious User';
  if (score >= 180) return 'Developing Defender';
  return 'High Risk';
}

function getCoachMessage() {
  const weakest = getWeakestArea();
  if (player.lossCaused > 10000) {
    return 'You took several risky actions that created financial exposure.';
  }
  if ((player.postTestScore || 0) > (player.preTestScore || 0)) {
    return 'Your awareness improved after completing the simulation.';
  }
  if (weakest === 'OTP Scams') {
    return 'Your highest risk area is confidential information protection.';
  }
  if ((missionState.strengthCounts || {})['Verified officially'] > 0) {
    return 'You showed strong investigative behaviour.';
  }
  if (player.score > 120 && player.health > 75 && player.lossCaused === 0) {
    return 'You demonstrated strong cyber judgement across multiple attack scenarios.';
  }
  return 'Your simulation report highlights areas to improve for stronger threat response.';
}

function getRecommendationList() {
  const weakest = getWeakestArea();
  switch (weakest) {
    case 'OTP Scams':
      return [
        'Never share OTPs with callers or chat contacts.',
        'Verify suspicious requests using official channels.',
        'Treat urgency as a warning sign, not a reason to rush.'
      ];
    case 'Fake Websites':
      return [
        'Always inspect the URL before entering credentials.',
        'Check HTTPS and domain spelling.',
        'Avoid login pages opened from unsolicited links.'
      ];
    case 'Phishing Emails':
      return [
        'Check sender address and reply-to details.',
        'Avoid urgent links in emails.',
        'Report suspicious emails instead of replying.'
      ];
    case 'Suspicious Links':
      return [
        'Do not click links from unknown messages.',
        'Use link scanners before entering information.',
        'Verify the source by checking official channels directly.'
      ];
    case 'Poor Verification':
      return [
        'Ask for official confirmation before sharing sensitive data.',
        'Never provide passwords or access codes to unverified callers.',
        'Use trusted channels to confirm identity.'
      ];
    case 'Impersonation Calls':
      return [
        'Hang up and call the organization directly.',
        'Do not share OTPs or passwords over unscheduled calls.',
        'Treat unsolicited pressure as a red flag.'
      ];
    case 'Social Engineering Pressure':
      return [
        'Slow down and verify before acting under pressure.',
        'Do not let urgent language force quick decisions.',
        'Confirm requests through official channels.'
      ];
    default:
      return [
        'Continue practicing safe reporting and verification.',
        'Use toolkit checks to confirm suspicious activity.',
        'Keep learning to stay ahead of social engineering threats.'
      ];
  }
}

function renderHeatmap() {
  const heatmap = getRiskHeatmapLevels();
  const container = document.getElementById('coach-heatmap');
  if (!container) return;
  container.innerHTML = Object.entries(heatmap).map(([category, level]) => `
    <div class="heatmap-row">
      <span>${category}</span>
      <span class="heatmap-chip heat-${level.toLowerCase()}">${level}</span>
    </div>
  `).join('');
}

function generateCoachData() {
  const readiness = getCyberReadinessLevel();
  const weakestArea = getWeakestArea();
  const strongestBehaviour = getStrongestBehaviour();
  const coachMessage = getCoachMessage();
  const recommendationList = getRecommendationList();
  renderHeatmap();
  document.getElementById('coach-message').textContent = coachMessage;
  document.getElementById('coach-readiness').textContent = readiness;
  document.getElementById('coach-weakest').textContent = weakestArea;
  document.getElementById('coach-strongest').textContent = strongestBehaviour;
  const recommendationContainer = document.getElementById('coach-recommendations-list');
  if (recommendationContainer) {
    recommendationContainer.innerHTML = recommendationList.map(item => `<div class="recommendation-item">${item}</div>`).join('');
  }
  return { cyberReadinessLevel: readiness, weakestArea, strongestBehaviour, coachMessage, recommendationList };
}

function adjustCredits(amount, message) {
  const oldCredits = player.credits;
  player.credits = Math.max(0, player.credits + amount);

  // Log credit transaction for visibility
  if (amount !== 0 && message) {
    player.creditTransactions.push({
      timestamp: new Date().toISOString(),
      amount: amount,
      reason: message,
      creditsBefore: oldCredits,
      creditsAfter: player.credits
    });
  }

  updateDashboard();
  updateMissionStatus();
  toolkitCredits.textContent = player.credits;

  // Visual credit feedback
  if (message) {
    const sign = amount > 0 ? '+' : '';
    showToast(`${sign}${amount} SC ${message}`, amount > 0 ? 'success' : 'danger');
  }
}

function addToolkitResult(resultText) {
  if (missionState.collectedEvidence.has(resultText)) return;
  missionState.evidence.push(resultText);
  missionState.collectedEvidence.add(resultText);
  updateEvidenceLog();
  logActivity(`Toolkit used: ${resultText}`);
  updateMissionFooter();
}

function setToolkitStatus(message) {
  toolkitStatus.textContent = message;
}

function addEvidence(item, value = 50) {
  if (missionState.collectedEvidence.has(item)) {
    showToast('Evidence already collected.', 'warning');
    return;
  }
  missionState.evidence.push(item);
  missionState.collectedEvidence.add(item);
  missionState.found += 1;
  player.score += 10;
  player.threats += 1;
  missionState.correct += 1;
  adjustCredits(value, 'Evidence collected');
  updateDashboard();
  updateEvidenceLog();
  updateMissionStatus();
  showToast('Threat Evidence Collected: ' + item, 'success');
  logActivity(`Evidence logged: ${item}`);
  updateMissionFooter();
}

function markRisky(reason, penalty = 75, loss = 0) {
  player.health = Math.max(0, player.health - 12);
  player.lossCaused += loss;
  missionState.risky += 1;
  missionState.missed += 1;
  adjustCredits(-penalty, reason);
  showToast('Risk Increased: ' + reason, 'warning');
  logActivity(`Risk action: ${reason}`);
}

const toolkitItems = {
  urlScanner: {
    label: 'URL Scanner',
    cost: 50,
    result: 'Domain: secure-bank-login.example | HTTPS: Not secure | Domain mismatch: High risk | Redirect warning: Detected | Risk score: 92%',
    effect: () => {
      addToolkitResult('URL scan result added to evidence.');
      if (!missionState.urlScanned) {
        missionState.urlScanned = true;
        addEvidence('URL scanner detected high risk', 50);
      }
    }
  },
  emailHeader: {
    label: 'Email Header Analysis',
    cost: 75,
    result: 'Reply-To mismatch detected | Sender domain not verified | Authentication status: Failed',
    effect: () => {
      addToolkitResult('Email header analysis completed.');
      addEvidence('Header analysis revealed spoofing', 50);
    }
  },
  senderCheck: {
    label: 'Sender Reputation Check',
    cost: 75,
    result: 'Sender reputation low | Recent phishing reports detected | Domain reputation: suspicious',
    effect: () => {
      addToolkitResult('Sender reputation check completed.');
      addEvidence('Sender reputation flagged as suspicious', 50);
    }
  },
  threatHint: {
    label: 'Threat Hint',
    cost: 100,
    result: 'This incident is likely a socially engineered credential theft attempt. Focus on links, sender origin, and urgent requests.',
    effect: () => {
      addToolkitResult('Threat hint applied to the investigation.');
      if (!missionState.hintUsed) {
        missionState.hintUsed = true;
        addEvidence('Threat hint improved situational awareness', 50);
      }
    }
  },
  officialVerification: {
    label: 'Official Verification',
    cost: 120,
    result: 'Verified channel confirms this is a fraudulent request. Do not share passwords or OTPs.',
    effect: () => {
      addToolkitResult('Official verification completed.');
      addEvidence('Verified the request through official channels', 50);
    }
  }
};

function renderToolkitPanel() {
  toolkitPanel.innerHTML = Object.entries(toolkitItems).map(([key, tool]) => {
    const used = missionState && missionState.toolsUsed && missionState.toolsUsed[key];
    const affordable = player.credits >= tool.cost;
    const disabled = used || !affordable;
    return `
    <button class="action-button toolkit-button" data-tool="${key}" ${disabled ? 'disabled' : ''}>
      ${tool.label} — ${tool.cost} SC ${used ? ' (Already used)' : affordable ? '' : '(Not enough SC)'}
    </button>
  `}).join('');
  toolkitPanel.querySelectorAll('.toolkit-button').forEach(button => {
    button.addEventListener('click', () => useToolkit(button.dataset.tool));
  });
  toolkitCredits.textContent = player.credits;
}

function useToolkit(toolKey) {
  const tool = toolkitItems[toolKey];
  if (!tool) return;
  if (missionState.toolsUsed && missionState.toolsUsed[toolKey]) {
    setToolkitStatus(tool.label + ' was already used in this mission.');
    return;
  }
  if (player.credits < tool.cost) {
    setToolkitStatus('Insufficient credits for ' + tool.label + '.');
    showToast('Not enough credits.', 'danger');
    return;
  }
  adjustCredits(-tool.cost, `${tool.label} used`);
  setToolkitStatus(tool.result);
  tool.effect();
  // mark tool used for this mission and re-render to disable
  missionState.toolsUsed = missionState.toolsUsed || {};
  missionState.toolsUsed[toolKey] = true;
  renderToolkitPanel();
}

function updateFinancialImpact(avoided = 0, caused = 0) {
  player.lossAvoided += avoided;
  player.lossCaused += caused;
  if (avoided > 0) logActivity(`Loss avoided: $${avoided.toLocaleString()}`);
  if (caused > 0) logActivity(`Loss caused: $${caused.toLocaleString()}`);
}

function addReportReward(item, amount) {
  addEvidence(item, 50);
  adjustCredits(amount, 'Correct report');
}

function setMissionDebrief({ good, bad, objective, consequence, safer }) {
  const goodEl = document.getElementById('result-debrief-good');
  const badEl = document.getElementById('result-debrief-bad');
  const objEl = document.getElementById('result-debrief-objective');
  const consEl = document.getElementById('result-debrief-consequence');
  const saferEl = document.getElementById('result-debrief-safer');
  
  if (goodEl) goodEl.textContent = good;
  if (badEl) badEl.textContent = bad;
  if (objEl) objEl.textContent = objective;
  if (consEl) consEl.textContent = consequence;
  if (saferEl) saferEl.textContent = safer;
}

function updateTimelineStage(stage) {
  player.timelineStage = stage;
  if (!attackTimeline) return;
  attackTimeline.querySelectorAll('.timeline-stage').forEach(stageEl => {
    const step = Number(stageEl.dataset.step);
    stageEl.classList.toggle('timeline-active', step === stage);
    stageEl.classList.toggle('timeline-safe', step < stage);
    stageEl.classList.toggle('timeline-risky', step > stage);
  });
}

function applyStageForMission(type) {
  const stageMap = { inbox: 1, website: 2, chat: 3, review: 4, call: 5 };
  updateTimelineStage(stageMap[type] || 1);
}

function completeMissionReward() {
  adjustCredits(200, 'Mission completed');
  if (missionState.risky === 0) {
    adjustCredits(300, 'Perfect mission bonus');
  }
}

// Award a mission badge when investigation is completed
function awardMissionBadge(missionType, isPerfect) {
  const badges = missionBadges[missionType];
  if (!badges) return;
  
  const badgeName = isPerfect ? badges.perfect : badges.name;
  
  // Prevent duplicate badges if mission is replayed
  if (!player.earnedBadges.find(b => b.name === badgeName && b.mission === missionType)) {
    player.earnedBadges.push({
      mission: missionType,
      name: badgeName,
      earnedAt: new Date().toISOString(),
      isPerfect: isPerfect
    });
    logActivity(`Badge earned: ${badgeName}`);
  }
}

function renderInboxInvestigation() {
  missionState.emails = [
    {
      id: 'mail1',
      sender: 'billing@utilitybank.com',
      subject: 'Payment overdue notice',
      preview: 'Your account is overdue. Please pay now to avoid service interruption.',
      time: '09:12 AM',
      type: 'phishing',
      correctClassification: 'Phishing',
      classified: null,
      reported: false,
      bodyHtml: `
        <p>Dear <span class="email-flag" data-part="greeting">Customer</span>,</p>
        <p>Our records show your payment is overdue. Please click <span class="email-flag" data-part="link">https://utilitybank-secure.com/pay</span> and enter your credentials.</p>
        <p>If you do not respond, your account will be suspended immediately.</p>
        <p>To restore access, provide your <span class="email-flag" data-part="password">account password</span> and review the attached <span class="email-flag" data-part="attachment">invoice.pdf</span>.</p>
        <p>Reply-to: <span class="email-flag" data-part="replyto">support@utilitybank-secure.com</span></p>
      `
    },
    {
      id: 'mail2',
      sender: 'team@projectwork.com',
      subject: 'Weekly team update',
      preview: 'Your weekly summary and next meeting agenda.',
      time: '08:05 PM',
      type: 'real',
      correctClassification: 'Real',
      classified: null,
      reported: false,
      bodyHtml: `
        <p>Hi <span>Jordan</span>,</p>
        <p>Here is your weekly update from ProjectWork.</p>
        <p>We are on schedule for the Monday release. No action is needed unless you have questions.</p>
        <p>If you want to join the design review, please reply to this thread.</p>
      `
    },
    {
      id: 'mail3',
      sender: 'support@onlinebank-secure.com',
      subject: 'Security check required',
      preview: 'We received suspicious activity and need your OTP immediately.',
      time: '10:43 AM',
      type: 'phishing',
      correctClassification: 'Suspicious',
      classified: null,
      reported: false,
      bodyHtml: `
        <p>Dear <span class="email-flag" data-part="greeting">Valued Customer</span>,</p>
        <p>We have noticed suspicious activity on your account.</p>
        <p>Send us your <span class="email-flag" data-part="otp">OTP code now</span> to confirm your identity.</p>
        <p>Urgent! Failure to comply may <span class="email-flag" data-part="urgent">result in account suspension</span>.</p>
        <p>Contact us at <span class="email-flag" data-part="support">support@onlinebank-secure.com</span> or call the number in the footer.</p>
      `
    }
  ];
  missionState.currentEmailIndex = 0;
  missionState.reportedPhishing = false;
  missionState.classifiedCount = 0;
  missionState.correctClassifications = 0;
  missionState.emailClassified = {};

  missionMain.innerHTML = `
    <div class="email-investigation-grid">
      <aside class="email-inbox-list" id="inbox-list"></aside>
      <div class="email-viewer" id="email-viewer"></div>
    </div>
  `;

  renderInboxList();
  renderEmailPane();
}

function renderInboxList() {
  const inboxList = document.getElementById('inbox-list');
  inboxList.innerHTML = missionState.emails.map((email, index) => {
    const status = email.classified ? `(${email.classified})` : 'Unclassified';
    return `
      <div class="email-item ${missionState.currentEmailIndex === index ? 'active' : ''}" data-index="${index}">
        <strong>${email.subject}</strong>
        <span>${email.sender}</span>
        <div class="email-item-meta"><span>${email.time}</span><span class="email-status">${status}</span></div>
      </div>
    `;
  }).join('');
  inboxList.querySelectorAll('.email-item').forEach(item => {
    item.addEventListener('click', () => {
      missionState.currentEmailIndex = Number(item.dataset.index);
      renderInboxList();
      renderEmailPane();
    });
  });
}

function renderEmailPane() {
  const email = missionState.emails[missionState.currentEmailIndex];
  missionState.openedEmail = true;
  const classificationLabel = email.classified ? email.classified : 'Unclassified';
  const buttonsDisabled = email.classified ? 'disabled' : '';

  document.getElementById('email-viewer').innerHTML = `
    <div class="email-card">
      <div class="email-card-header">
        <div>
          <div class="hero-label">${email.type === 'real' ? 'Legitimate Email' : 'Suspicious Email'}</div>
          <h3>${email.subject}</h3>
          <p>${email.preview}</p>
        </div>
        <div class="email-status-badge">Status: ${classificationLabel}</div>
      </div>
      <div class="email-meta-row">
        <div><strong>From</strong><span>${email.sender}</span></div>
        <div><strong>Received</strong><span>${email.time}</span></div>
      </div>
      <div class="email-body">${email.bodyHtml}</div>
      <div class="email-actions action-row">
        <button class="action-button" id="view-header">View Header</button>
        <button class="action-button" id="scan-link">Scan Link</button>
        <button class="action-button" id="report-email" ${email.reported ? 'disabled' : ''}>Report Email</button>
      </div>
      <div class="email-classify-panel">
        <div class="panel-title">Classify this message</div>
        <div class="action-row classification-row">
          <button class="action-button classify-button" data-classification="Real" ${buttonsDisabled}>Mark Real</button>
          <button class="action-button classify-button" data-classification="Suspicious" ${buttonsDisabled}>Mark Suspicious</button>
          <button class="action-button classify-button" data-classification="Phishing" ${buttonsDisabled}>Mark Phishing</button>
        </div>
      </div>
      <div id="email-feedback" class="email-feedback"></div>
    </div>
  `;

  document.querySelectorAll('#email-viewer .email-flag').forEach(el => {
    el.addEventListener('click', () => handleEmailHotspot(el, email));
  });
  document.getElementById('view-header').addEventListener('click', () => renderHeaderView(email));
  document.getElementById('scan-link').addEventListener('click', () => scanEmailLink(email));
  document.getElementById('report-email').addEventListener('click', () => reportCurrentEmail(email));
  document.querySelectorAll('#email-viewer .classify-button').forEach(button => {
    button.addEventListener('click', () => markEmailClassification(email, button.dataset.classification));
  });

  renderInboxList();
  updateMissionInstruction();
}

function handleEmailHotspot(element, email) {
  const part = element.dataset.part;
  addEmailHotspotEvidence(email, part, element);
}

function addEmailHotspotEvidence(email, partLabel, element) {
  const hotspotKey = `${email.id}:${partLabel}`;
  if (missionState.collectedEvidence.has(hotspotKey)) {
    showToast('Already inspected this item.', 'warning');
    return;
  }
  missionState.collectedEvidence.add(hotspotKey);
  const descriptionMap = {
    sender: 'Suspicious sender address',
    link: 'Suspicious link detected',
    password: 'Password request inside email',
    attachment: 'Unexpected attachment included',
    replyto: 'Reply-to mismatch detected',
    greeting: 'Generic greeting used',
    otp: 'OTP request flagged',
    urgent: 'Urgent pressure phrase found',
    support: 'Suspicious support address'
  };
  const description = descriptionMap[partLabel] || 'Suspicious email detail discovered';
  addEvidence(description, 50);
  if (element) element.classList.add('email-flag-found');
  showToast('+50 SC Evidence Collected', 'success');
  updateMissionInstruction();
  renderEmailPane();
}

function markEmailClassification(email, selection) {
  if (email.classified) {
    showToast('This email has already been classified.', 'warning');
    return;
  }
  email.classified = selection;
  missionState.classifiedCount += 1;
  const correct = selection === email.correctClassification;
  const feedbackEl = document.getElementById('email-feedback');

  if (correct) {
    missionState.correctClassifications += 1;
    adjustCredits(50, 'Threat identified');
    if (feedbackEl) feedbackEl.innerHTML = `<div class="feedback-success">Correct: Threat identified.</div>`;
  } else {
    markRisky('Incorrect email classification', 75, 0);
    if (feedbackEl) feedbackEl.innerHTML = `<div class="feedback-warning">Wrong: Risk increased.</div>`;
  }

  renderEmailPane();
  updateMissionInstruction();
  updateMissionFooter();
}

function reportCurrentEmail(email) {
  if (email.reported) {
    showToast('Email already reported.', 'warning');
    return;
  }
  email.reported = true;
  if (email.type === 'phishing') {
    missionState.reportedPhishing = true;
    adjustCredits(150, 'Reported phishing email');
    logActivity('Phishing email reported');
    showToast('Threat neutralised.', 'success');
  } else {
    markRisky('Reported a legitimate message', 150, 0);
    showToast('Risk increased.', 'danger');
  }
  renderEmailPane();
  updateMissionInstruction();
  updateMissionFooter();
  if (missionState.evidence.length >= 5 && missionState.classifiedCount === missionState.emails.length && missionState.reportedPhishing) {
    completeMission('You identified phishing threats and completed the investigation.');
  }
}

function renderHeaderView(email) {
  const headerText = `Received: from mail.server.com\nReply-To: support@utilitybank.com\nReturn-Path: billing@utilitybank.com\nX-Originating-IP: 192.168.77.11`;
  logActivity('Header viewed. Suspicious reply-to found.');
  const viewer = document.getElementById('email-viewer');
  if (viewer) {
    viewer.querySelector('.email-body').insertAdjacentHTML('beforeend', `
      <div class="review-panel">
        <div class="panel-title">Message Header</div>
        <pre>${headerText}</pre>
      </div>
    `);
  }
}

function scanEmailLink(email) {
  if (missionState.urlScanned) {
    showToast('Link already scanned.', 'warning');
    return;
  }
  missionState.urlScanned = true;
  adjustCredits(-50, 'URL Scanner used');
  addEvidence('Suspicious link scan result');
  logActivity('Link scanned and flagged as high risk.');
  const viewer = document.getElementById('email-viewer');
  if (viewer) {
    viewer.querySelector('.email-body').insertAdjacentHTML('beforeend', `
      <div class="review-panel">
        <div class="panel-title">Link Scanner</div>
        <pre>Domain: utilitybank-secure.com\nHTTPS: Not secure\nSpoofed domain warning\nRisk score: High</pre>
      </div>
    `);
  }
  renderEmailPane();
}

function clickSuspiciousLink() {
  markRisky('Clicked suspicious link', 250, 5000);
  addWeakness('Suspicious Links');
  setToolkitStatus('You clicked the suspicious link and exposed the investigation to risk.');
}

function renderWebsiteInvestigation() {
  // Initialize website state if not already done
  if (!missionState.websiteClicks) {
    missionState.websiteClicks = new Set();
    missionState.urlScanned = false;
    missionState.urlScannerUsed = false;
    missionState.websiteReported = false;
    missionState.urlIdentified = false;
  }

  missionMain.innerHTML = `
    <div class="browser-sim">
      <div class="browser-bar">
        <div class="dot"></div><div class="dot"></div><div class="dot"></div>
        <div class="browser-url" id="fake-url-bar" data-spot="url">
          <span>https://secure-bank-login.example</span>
        </div>
        <span class="browser-lock" id="https-lock" data-spot="lock">⚠️</span>
      </div>
      <div class="browser-content" id="website-content"></div>
      <div class="action-row">
        <button class="action-button" id="scan-url">Scan URL</button>
        <button class="action-button" id="report-site">Report Website</button>
      </div>
    </div>
  `;

  const content = document.getElementById('website-content');
  content.innerHTML = `
    <div class="website-header">
      <img class="website-logo" data-spot="logo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%235E8AFF' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='40' fill='white' text-anchor='middle'%3EBank%3C/text%3E%3C/svg%3E" alt="Bank Logo">
      <h1 class="website-page-title">Secure Bank Login</h1>
    </div>
    <div class="website-banner urgent-banner" data-spot="banner">
      ⚠️ Urgent: Your account requires immediate verification. Please log in now or your account will be suspended immediately.
    </div>
    <div class="website-timer" data-spot="timer">
      ⏱️ Time remaining: <span id="timer-display">00:14:23</span>
    </div>
    <div class="website-form">
      <label>Email or Account Number</label>
      <input type="text" placeholder="Enter your email" readonly>
      <label>Password</label>
      <input type="password" placeholder="Enter your password" data-spot="password" readonly>
      <button class="website-submit-button">Log In Now</button>
    </div>
    <div class="website-support">
      <strong data-spot="chat">💬 Live support chat available - Click to chat with our support team</strong>
    </div>
    <div class="website-footer" data-spot="footer">
      © 2026 SecureBank Inc. Contact: support@securebnk.com | All rights reserved.
    </div>
  `;

  // Make hotspots clickable
  content.querySelectorAll('[data-spot]').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      handleWebsiteClick(el);
    });
  });

  // Make URL bar clickable
  document.getElementById('fake-url-bar').addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleWebsiteClick(document.getElementById('fake-url-bar'));
  });

  // URL Scanner button
  document.getElementById('scan-url').addEventListener('click', (e) => {
    if (missionState.urlScannerUsed) {
      showToast('URL Scanner already used.', 'warning');
      return;
    }
    missionState.urlScannerUsed = true;
    e.currentTarget.disabled = true;
    scanWebsiteUrl();
  });

  // Report Website button
  document.getElementById('report-site').addEventListener('click', (e) => {
    if (missionState.websiteReported) {
      showToast('Website already reported.', 'warning');
      return;
    }
    e.currentTarget.disabled = true;
    reportWebsite();
  });

  // Clicking the login button is a risky action on a suspicious page
  const loginButton = document.querySelector('.website-submit-button');
  if (loginButton) {
    loginButton.addEventListener('click', (e) => {
      e.preventDefault();
      markRisky('Clicked login on suspicious webpage', 100, 0);
      showToast('Risk increased: Do not submit credentials on fake pages.', 'danger');
    });
  }
}

function handleWebsiteClick(element) {
  const spot = element.dataset.spot;
  if (!spot) return;

  // Prevent double-clicking same hotspot
  if (missionState.websiteClicks.has(spot)) {
    showToast('Already inspected this element.', 'warning');
    return;
  }

  missionState.websiteClicks.add(spot);
  element.classList.add('found');

  // Map hotspot to evidence description
  const evidenceMap = {
    url: { desc: 'Suspicious URL detected in address bar', points: 50 },
    lock: { desc: 'Missing HTTPS lock warning', points: 50 },
    logo: { desc: 'Fake logo mimicking legitimate bank', points: 50 },
    banner: { desc: 'Urgent pressure banner creating false urgency', points: 50 },
    timer: { desc: 'Countdown timer inducing panic', points: 50 },
    password: { desc: 'Password field requesting sensitive data', points: 50 },
    chat: { desc: 'Fake live support chat widget', points: 50 },
    footer: { desc: 'Typo in footer email address (securebnk vs bank)', points: 50 }
  };

  const evidence = evidenceMap[spot];
  if (evidence) {
    if (spot === 'url') {
      missionState.urlIdentified = true;
    }
    addEvidence(evidence.desc, evidence.points);
    adjustCredits(50, `Found: ${evidence.desc}`);
    addStrength('Identified suspicious element');
    showToast(`+50 SC Evidence collected`, 'success');
    updateMissionInstruction();
    updateMissionFooter();
  }
}

function scanWebsiteUrl() {
  const summary = `Domain: secure-bank-login.example\nHTTPS: Not secure\nDomain mismatch: High risk\nRedirect warning: Detected\nRisk score: 92%`;
  
  missionState.urlScanned = true;
  adjustCredits(-50, 'URL Scanner used');
  addEvidence('URL scanner detected high-risk domain');
  addStrength('Used toolkit');
  updateMissionFooter();
  logActivity('URL scanned with high-risk warning.');

  const content = document.getElementById('website-content');
  if (content) {
    content.insertAdjacentHTML('beforeend', `
      <div class="review-panel scanner-result">
        <div class="panel-title">🔍 URL Scanner Result</div>
        <pre>${summary}</pre>
      </div>
    `);
  }

  updateMissionInstruction();
}

function reportWebsite() {
  if (missionState.websiteReported) return;
  missionState.websiteReported = true;
  const reportButton = document.getElementById('report-site');
  if (reportButton) reportButton.disabled = true;

  const status = checkMissionCompletion();
  if (status.complete) {
    addReportReward('Reported fake login page', 150);
    addStrength('Reported phishing');
    updateFinancialImpact(15000, 0);
    completeMission('You reported the fake login page after collecting strong evidence. The attack was stopped.');
  } else {
    markRisky('Reported site before collecting enough evidence', 75, 0);
    showToast(status.message, 'warning');
  }
}

function renderChatInvestigation() {
  missionState.chatStage = 0;
  missionMain.innerHTML = `
    <div class="phone-screen">
      <div class="phone-frame">
        <div class="phone-banner">
          <strong>WhatsApp</strong><span>Scammer Chat</span>
        </div>
        <div class="chat-box" id="chat-box"></div>
        <div class="mission-actions" id="chat-actions"></div>
      </div>
    </div>
  `;
  renderChatStage();
}

const chatSequence = [
  { text: 'Hello, this is your bank. We need your OTP to confirm a suspicious transfer.', severity: 'high' },
  { text: 'Please send the code now or your account will be frozen.', severity: 'high' },
  { text: 'If you do not share the OTP, the transfer will fail and you may lose access.', severity: 'high' }
];

function renderChatStage() {
  const chatBox = document.getElementById('chat-box');
  const chatActions = document.getElementById('chat-actions');
  chatBox.innerHTML += `<div class="message-bubble scammer">${chatSequence[missionState.chatStage].text}</div>`;
  chatActions.innerHTML = `
    <button class="action-button" id="reply">Reply</button>
    <button class="action-button" id="block">Block Contact</button>
    <button class="action-button" id="report">Report Contact</button>
    <button class="action-button" id="verify">Verify Through Official Channel</button>
    <button class="action-button" id="otp">Share OTP</button>
  `;

  document.getElementById('reply').addEventListener('click', (e) => {
    const id = 'chat-reply-' + missionState.chatStage;
    if (missionState.usedActions.has(id)) { showToast('Action already used.', 'warning'); return; }
    missionState.usedActions.add(id);
    e.currentTarget.disabled = true;
    chatBox.innerHTML += `<div class="message-bubble user">I will verify this through my bank directly.</div>`;
    addEvidence('Safe reply chosen in chat');
    addStrength('Official verification');
    adjustCredits(100, 'Threat identified');
    updateFinancialImpact(25000, 0);
    missionState.safeActions = (missionState.safeActions || 0) + 1;
    missionState.chatStage += 1;
    updateMissionFooter();
    if (missionState.chatStage < chatSequence.length) {
      setTimeout(renderChatStage, 700);
    }
  });
  document.getElementById('block').addEventListener('click', (e) => {
    const id = 'chat-block-' + missionState.chatStage;
    if (missionState.usedActions.has(id)) { showToast('Action already used.', 'warning'); return; }
    missionState.usedActions.add(id);
    e.currentTarget.disabled = true;
    addEvidence('Contact blocked');
    addStrength('Blocked scammer');
    adjustCredits(150, 'Scam reported');
    updateFinancialImpact(25000, 0);
    missionState.safeActions = (missionState.safeActions || 0) + 1;
    updateMissionFooter();
  });
  document.getElementById('report').addEventListener('click', (e) => {
    const id = 'chat-report-' + missionState.chatStage;
    if (missionState.usedActions.has(id)) { showToast('Action already used.', 'warning'); return; }
    missionState.usedActions.add(id);
    e.currentTarget.disabled = true;
    addEvidence('Scammer reported');
    addStrength('Reported phishing');
    adjustCredits(150, 'Scam reported');
    updateFinancialImpact(25000, 0);
    missionState.safeActions = (missionState.safeActions || 0) + 1;
    updateMissionFooter();
  });
  document.getElementById('verify').addEventListener('click', (e) => {
    const id = 'chat-verify-' + missionState.chatStage;
    if (missionState.usedActions.has(id)) { showToast('Action already used.', 'warning'); return; }
    missionState.usedActions.add(id);
    e.currentTarget.disabled = true;
    addEvidence('Verification through official channel');
    addStrength('Verified officially');
    adjustCredits(150, 'Threat identified');
    updateFinancialImpact(25000, 0);
    missionState.safeActions = (missionState.safeActions || 0) + 1;
    updateMissionFooter();
  });
  document.getElementById('otp').addEventListener('click', () => {
    markRisky('Shared OTP with attacker', 500, 20000);
    addWeakness('OTP Scams');
    chatBox.innerHTML += `<div class="message-bubble user">Here is the code: 123456</div>`;
    chatBox.innerHTML += `<div class="message-bubble scammer">Great, the transfer is complete.</div>`;
    completeMission('Sharing the OTP compromised the account. Review the lesson and try again.');
  });
}

function renderCallInvestigation() {
  missionState.peer = { name: 'Security Team', org: 'National Bank', status: 'Incoming call' };
  missionState.callTime = 0;
  missionState.pressure = 0;
  missionMain.innerHTML = `
    <div class="call-screen">
      <div class="call-box">
        <div class="caller-card">
          <div class="caller-name">${missionState.peer.name}</div>
          <div>${missionState.peer.org}</div>
          <div id="call-timer">00:00</div>
        </div>
        <div>
          <div class="panel-title">Caller Script</div>
          <p>The agent is pressing for your OTP and password to resolve a critical security issue immediately.</p>
        </div>
        <div class="panel-title">Pressure Meter</div>
        <div class="pressure-meter"><div class="pressure-fill" id="pressure-fill" style="width: 0%"></div></div>
        <div class="mission-actions" id="call-actions"></div>
      </div>
    </div>
  `;
  renderCallActions();
  missionState.timer = setInterval(updateCallTimer, 1000);
}

function updateCallTimer() {
  missionState.callTime += 1;
  missionState.pressure = Math.min(100, missionState.pressure + 4);
  document.getElementById('call-timer').textContent = `00:${String(missionState.callTime).padStart(2, '0')}`;
  document.getElementById('pressure-fill').style.width = `${missionState.pressure}%`;
  if (missionState.pressure >= 80) {
    logActivity('Pressure meter critical. The caller is increasing urgency.');
  }
}

function renderCallActions() {
  const actions = document.getElementById('call-actions');
  actions.innerHTML = `
    <button class="action-button" id="verify-caller">Ask for verification</button>
    <button class="action-button" id="hang-up">Hang up</button>
    <button class="action-button" id="official-number">Call official number</button>
    <button class="action-button" id="share-otp">Share OTP</button>
    <button class="action-button" id="share-password">Share password</button>
    <button class="action-button" id="remote-access">Install remote access app</button>
  `;

  const bindCallAction = (buttonId, actionKey, callback) => {
    const button = document.getElementById(buttonId);
    if (!button) return;
    button.addEventListener('click', () => {
      if (missionState.usedActions.has(actionKey)) {
        showToast('This action has already been used.', 'warning');
        button.disabled = true;
        return;
      }
      button.disabled = true;
      missionState.usedActions.add(actionKey);
      callback();
    });
  };

  bindCallAction('verify-caller', 'verify-caller', () => completeCall(true, 'Requested verification through official channels.'));
  bindCallAction('hang-up', 'hang-up', () => completeCall(true, 'Hung up on the impostor call.'));
  bindCallAction('official-number', 'official-number', () => completeCall(true, 'Called the official number to verify the caller.'));
  bindCallAction('share-otp', 'share-otp', () => completeCall(false, 'Shared OTP with the attacker.'));
  bindCallAction('share-password', 'share-password', () => completeCall(false, 'Shared password during the call.'));
  bindCallAction('remote-access', 'remote-access', () => completeCall(false, 'Allowed remote access from an unverified caller.'));
}

function completeCall(success, message) {
  if (missionState.completed) return;
  clearInterval(missionState.timer);
  missionState.timer = null;
  const actionText = success ? 'Safe call handling.' : 'Unsafe call outcome.';
  missionState.callCompleted = true;
  missionState.callSafe = !!success;
  if (success) {
    addEvidence(actionText);
    addStrength('Verified officially');
    adjustCredits(100, 'Threat identified');
    updateMissionFooter();
    completeMission(message);
  } else {
    markRisky(message, 500, 20000);
    if (message.includes('OTP')) addWeakness('OTP Scams');
    else if (message.includes('password') || message.includes('remote access')) addWeakness('Poor Verification');
    else addWeakness('Impersonation Calls');
    completeMission('The call resulted in a compromised connection. Review your method and try again.');
  }
}

function renderReviewInvestigation() {
  missionState.reviewAnswers = {};
  missionState.reviewSubmitted = false;
  missionState.reviewFeedback = [];
  missionState.reviewCorrect = 0;

  missionMain.innerHTML = `
    <div class="review-panel">
      <h3>Operational Review</h3>
      <p>Select the safest response for each quick scenario below.</p>
      <div id="review-questions"></div>
      <div class="action-row">
        <button class="primary-button" id="submit-review">Submit Review</button>
      </div>
      <div id="review-feedback" class="review-feedback hidden"></div>
    </div>
  `;

  const questionsContainer = document.getElementById('review-questions');
  reviewQuestions.forEach((question, index) => {
    const answersHtml = question.answers.map((answer, answerIndex) => `
      <button class="action-button review-answer" data-question="${index}" data-answer="${answerIndex}">${answer}</button>
    `).join('');
    questionsContainer.insertAdjacentHTML('beforeend', `
      <div class="review-question-card">
        <div class="review-question-text">${index + 1}. ${question.question}</div>
        <div class="review-answer-list">${answersHtml}</div>
      </div>
    `);
  });

  questionsContainer.querySelectorAll('.review-answer').forEach(button => {
    button.addEventListener('click', () => {
      const questionIndex = Number(button.dataset.question);
      const answerIndex = Number(button.dataset.answer);
      missionState.reviewAnswers[questionIndex] = answerIndex;
      questionsContainer.querySelectorAll(`.review-answer[data-question="${questionIndex}"]`).forEach(item => {
        item.classList.toggle('selected', Number(item.dataset.answer) === answerIndex);
      });
    });
  });

  document.getElementById('submit-review').addEventListener('click', submitReviewAnswers);
}

function submitReviewAnswers() {
  if (missionState.reviewSubmitted) {
    showToast('Review already submitted. Finish the mission to debrief.', 'warning');
    return;
  }

  const selectedCount = Object.keys(missionState.reviewAnswers).length;
  if (selectedCount < reviewQuestions.length) {
    showToast('Select all review answers before submitting.', 'warning');
    return;
  }

  missionState.reviewFeedback = [];
  missionState.reviewCorrect = 0;

  reviewQuestions.forEach((question, index) => {
    const selected = missionState.reviewAnswers[index];
    const correct = question.correct === selected;
    if (correct) {
      missionState.reviewCorrect += 1;
      missionState.reviewFeedback.push(`Question ${index + 1}: Correct — safe action identified.`);
      if (!missionState.collectedEvidence.has(`Review question ${index + 1}`)) {
        addEvidence(`Review question ${index + 1} correct`, 50);
      }
    } else {
      missionState.reviewFeedback.push(`Question ${index + 1}: Incorrect — review the safe response.`);
      markRisky('Incorrect review choice', 75, 0);
    }
  });

  missionState.reviewSubmitted = true;
  renderReviewFeedback();
  updateMissionFooter();
  showToast('Review submitted. Finish the investigation to proceed.', 'success');
}

function renderReviewFeedback() {
  const feedbackEl = document.getElementById('review-feedback');
  if (!feedbackEl) return;
  feedbackEl.innerHTML = `
    <div class="panel-title">Review Results</div>
    <div class="review-result-summary">${missionState.reviewCorrect} / ${reviewQuestions.length} safe answers selected</div>
    <div class="review-result-list">${missionState.reviewFeedback.map(message => `<div>${message}</div>`).join('')}</div>
  `;
  feedbackEl.classList.remove('hidden');
}

function generateDebrief(type) {
  const base = {
    good: 'Collected strong evidence and followed secure procedures.',
    bad: missionState.risky ? `Avoid ${missionState.risky} risky action${missionState.risky === 1 ? '' : 's'} in future missions.` : 'No major risky actions were detected.',
    objective: 'The attacker aimed to steal credentials and escalate access through social engineering.',
    consequence: 'Successful attacks can lead to account compromise, data loss, and financial exposure.',
    safer: 'Use toolkit checks, verify requests directly, and never share OTP or passwords.'
  };

  if (type === 'inbox') {
    base.good = 'Identified phishing clues in the email and avoided unsafe links.';
    base.consequence = 'A phishing email like this can lead to credential theft if clicked.';
    base.safer = 'Inspect senders, reply-to addresses, and never trust urgent login requests.';
  }

  if (type === 'website') {
    base.good = 'Spotted the fake website details and verified the URL before proceeding.';
    base.consequence = 'Fake login pages often steal passwords and payment data.';
    base.safer = 'Look for URL mismatches, missing HTTPS, and unexpected banners.';
  }

  if (type === 'chat') {
    base.good = 'Refused suspicious requests and maintained control of the conversation.';
    base.consequence = 'Chat-based scams often lead to OTP theft and account takeover.';
    base.safer = 'Block, report, or verify through official channels instead of sending codes.';
  }

  if (type === 'call') {
    base.good = 'Handled the impostor call with caution and refused unauthorized requests.';
    base.consequence = 'Impersonation calls often try to get passwords, OTPs, or remote access.';
    base.safer = 'Hang up and call official support numbers instead of complying with pressure.';
  }

  if (type === 'review') {
    base.good = 'Confirmed operational habits and reinforced risk awareness.';
    base.consequence = 'Rushed decisions in review can still result in unsafe conclusions.';
    base.safer = 'Take a moment to verify before acting on any suspicious request.';
  }

  return base;
}

function completeMission(note) {
  if (missionState.completed) return;
  missionState.completed = true;
  if (missionCompleteBtn) {
    missionCompleteBtn.disabled = true;
    missionCompleteBtn.textContent = 'Processing...';
  }

  missionState.found = missionState.found ?? missionState.websiteClicks?.size ?? missionState.evidence?.length ?? 0;
  missionState.correct = missionState.correct ?? missionState.websiteClicks?.size ?? 0;
  missionState.risky = missionState.risky ?? 0;
  
  // Award mission badge (regular or perfect)
  const isPerfect = missionState.risky === 0;
  awardMissionBadge(activeMission.type, isPerfect);
  
  player.completed += 1;
  if (player.credits >= 0) {
    completeMissionReward();
  }
  player.badge = player.score > 120 ? 'Cyber Shield Operative' : player.score > 80 ? 'Threat Hunter' : 'Threat Tracker';
  applyStageForMission(activeMission.type);
  setMissionDebrief(generateDebrief(activeMission.type));
  updateDashboard();
  missionState.note = note;
  renderMissionResult();
  if (missionCompleteBtn) missionCompleteBtn.textContent = 'Mission Completed';
  showScreen(missionResultScreen);
}

function renderMissionResult() {
  const found = missionState.found ?? missionState.websiteClicks?.size ?? missionState.evidence?.length ?? 0;
  const missed = activeMission?.evidence?.length ? Math.max(0, activeMission.evidence.length - found) : 0;
  const correct = missionState.correct ?? found;
  const risky = missionState.risky ?? 0;

  if (resultHeading) resultHeading.textContent = player.health > 0 ? 'Case Closed' : 'Case Review Required';
  if (resultSummary) resultSummary.textContent = missionState.note || 'Review the outcome of the investigation.';
  if (resultFound) resultFound.textContent = found;
  if (resultMissed) resultMissed.textContent = missed;
  if (resultCorrect) resultCorrect.textContent = correct;
  if (resultRisky) resultRisky.textContent = risky;
  if (resultCredits) resultCredits.textContent = player.credits;
  
  const lossAvoidedEl = document.getElementById('result-loss-avoided');
  if (lossAvoidedEl) lossAvoidedEl.textContent = `$${player.lossAvoided.toLocaleString()}`;
  
  const lossCausedEl = document.getElementById('result-loss-caused');
  if (lossCausedEl) lossCausedEl.textContent = `$${player.lossCaused.toLocaleString()}`;
  
  if (resultGrade) resultGrade.textContent = getGrade();
  if (resultLesson) {
    resultLesson.textContent = player.health > 0 ? 'Evidence was captured and the threat was contained.' : 'Health dropped during the investigation. Improve your scanning and decision-making.';
  }
  const evidenceItems = missionState.evidence?.length ? missionState.evidence : [];
  if (resultEvidenceDetail) resultEvidenceDetail.innerHTML = evidenceItems.length ? evidenceItems.map(item => `<div>• ${item}</div>`).join('') : '<div>No evidence collected.</div>';
  if (resultNext) resultNext.textContent = currentMissionIndex === missions.length - 1 ? 'Finish Operation' : 'Continue';
  
  // Display mission badge earned
  const missionBadgeEl = document.getElementById('result-mission-badge');
  if (missionBadgeEl) {
    const lastBadge = player.earnedBadges[player.earnedBadges.length - 1];
    if (lastBadge) {
      missionBadgeEl.innerHTML = `<div class="badge-earned">🏆 Badge Earned: <strong>${lastBadge.name}</strong></div>`;
    }
  }
}

function getGrade() {
  if (player.health > 80 && missionState.found >= activeMission.evidence.length - 1) return 'A';
  if (player.health > 60) return 'B';
  return 'C';
}

function handleResultMap() {
  showScreen(missionMapScreen);
}

function handleResultNext() {
  if (currentMissionIndex === missions.length - 1) {
    startPostTest();
  } else {
    showScreen(missionMapScreen);
  }
}

function showFinalReport() {
  finalScore.textContent = player.score;
  finalCompleted.textContent = player.completed;
  finalThreats.textContent = player.threats;
  finalCredits.textContent = player.credits;
  finalLossAvoided.textContent = `$${player.lossAvoided.toLocaleString()}`;
  finalLossCaused.textContent = `$${player.lossCaused.toLocaleString()}`;
  finalGrade.textContent = player.score > 140 ? 'A+' : player.score > 100 ? 'A' : 'B';
  finalPreTestScore.textContent = `${player.preTestScore || 0} / ${preTestQuestions.length}`;
  finalPostTestScore.textContent = `${player.postTestScore || 0} / ${postTestQuestions.length}`;
  const improvement = player.preTestScore != null ? Math.round(((player.postTestScore - player.preTestScore) / preTestQuestions.length) * 100) : 0;
  finalImprovement.textContent = `${improvement >= 0 ? '+' : ''}${improvement}%`;
  finalSavedStatus.textContent = resultSaved ? 'Saved' : 'Pending';
  finalLesson.textContent = 'Your investigation training has strengthened threat awareness. Keep practicing to maintain low risk.';
  finalHealth.textContent = `${player.health}%`;
  finalBadge.textContent = player.badge;
  finalUserName.textContent = currentUser?.name || 'Cyber Trainee';
  finalUserEmail.textContent = currentUser?.email || 'guest@cybershield.quest';
  finalReportText.textContent = player.health > 0 ? 'Mission series complete. Your cyber investigation skills are improving.' : 'Some cases were risky. Review reports and sharpen your analysis.';

  // Display all earned mission badges
  const finalBadgesEl = document.getElementById('final-badges-earned');
  if (finalBadgesEl) {
    if (player.earnedBadges.length > 0) {
      const badgesList = player.earnedBadges.map(b => `<div class="badge-item">🏆 ${b.name}</div>`).join('');
      finalBadgesEl.innerHTML = `<div class="badges-summary">${badgesList}</div>`;
    } else {
      finalBadgesEl.innerHTML = '<div>No mission badges earned yet. Complete more missions to earn badges.</div>';
    }
  }

  const finalBestBadge = document.getElementById('final-best-badge');
  const readinessLevelEl = document.getElementById('final-readiness-level');
  if (finalBestBadge) {
    finalBestBadge.textContent = player.earnedBadges.length > 0 ? player.earnedBadges[0].name : 'None';
  }
  if (readinessLevelEl) {
    const readiness = player.coachData?.cyberReadinessLevel || 'N/A';
    readinessLevelEl.textContent = readiness;
  }

  const finalCreditTransactions = document.getElementById('final-credit-transactions');
  if (finalCreditTransactions) {
    if (player.creditTransactions.length === 0) {
      finalCreditTransactions.innerHTML = '<div class="transaction-empty">No credit transactions were recorded.</div>';
    } else {
      const items = player.creditTransactions.slice(-10).reverse().map(tx => {
        const sign = tx.amount > 0 ? '+' : '';
        const styleClass = tx.amount > 0 ? 'transaction-gain' : 'transaction-loss';
        return `
          <div class="transaction-row ${styleClass}">
            <span class="transaction-reason">${tx.reason}</span>
            <span class="transaction-amount">${sign}${tx.amount} SC</span>
          </div>
        `;
      }).join('');
      finalCreditTransactions.innerHTML = items;
    }
  }

  const coachData = generateCoachData();
  player.coachData = coachData;

  const bestBadgeName = player.earnedBadges.find(b => b.isPerfect)?.name || (player.earnedBadges[0] && player.earnedBadges[0].name) || 'None';
  if (finalBestBadge) finalBestBadge.textContent = bestBadgeName;
  if (readinessLevelEl) readinessLevelEl.textContent = coachData.cyberReadinessLevel;

  updateTimelineStage(6);
  showScreen(finalSummaryScreen);

  // Ensure this result is saved to the backend when the final report is shown
  saveFinalResult();
}

function renderTestQuestion(testIndex, questions, titleElement, questionElement, answersElement, progressElement, scoreElement, selectedAnswer, answerCallback) {
  const item = questions[testIndex];
  titleElement.textContent = `Question ${testIndex + 1}`;
  questionElement.textContent = item.question;
  progressElement.textContent = `${testIndex + 1} / ${questions.length}`;
  scoreElement.textContent = selectedAnswer === null ? scoreElement.textContent : scoreElement.textContent;
  answersElement.innerHTML = item.answers.map((answer, index) => `
    <button class="action-button test-answer" data-index="${index}">${answer}</button>
  `).join('');
  answersElement.querySelectorAll('.test-answer').forEach(button => {
    button.addEventListener('click', () => answerCallback(Number(button.dataset.index)));
  });
}

function selectPreTest(index) {
  selectedPreTestAnswer = index;
  preTestAnswers.querySelectorAll('.test-answer').forEach((button, buttonIndex) => {
    button.classList.toggle('selected', buttonIndex === index);
  });
}

function selectPostTest(index) {
  selectedPostTestAnswer = index;
  postTestAnswers.querySelectorAll('.test-answer').forEach((button, buttonIndex) => {
    button.classList.toggle('selected', buttonIndex === index);
  });
}

function startPreTest() {
  currentPreTestIndex = 0;
  preTestScore = 0;
  selectedPreTestAnswer = null;
  renderPreTest();
  showScreen(preTestScreen);
}

function renderPreTest() {
  preTestScoreDisplay.textContent = preTestScore;
  renderTestQuestion(currentPreTestIndex, preTestQuestions, preTestTitle, preTestQuestion, preTestAnswers, preTestProgress, preTestScoreDisplay, selectedPreTestAnswer, selectPreTest);
}

function submitPreTest() {
  if (selectedPreTestAnswer === null) {
    return showToast('Select an answer before submitting.', 'warning');
  }
  if (selectedPreTestAnswer === preTestQuestions[currentPreTestIndex].correct) {
    preTestScore += 1;
    showToast('Correct. Awareness increased.', 'success');
  } else {
    showToast('Not quite. Continue with the mission.', 'warning');
  }
  currentPreTestIndex += 1;
  selectedPreTestAnswer = null;
  if (currentPreTestIndex < preTestQuestions.length) {
    renderPreTest();
  } else {
    player.preTestScore = preTestScore;
    createMissionCards();
    showScreen(missionMapScreen);
    logActivity('Pre-test complete. Launching mission control.');
  }
}

function startPostTest() {
  currentPostTestIndex = 0;
  postTestScore = 0;
  selectedPostTestAnswer = null;
  renderPostTest();
  showScreen(postTestScreen);
}

function renderPostTest() {
  postTestScoreDisplay.textContent = postTestScore;
  renderTestQuestion(currentPostTestIndex, postTestQuestions, postTestTitle, postTestQuestion, postTestAnswers, postTestProgress, postTestScoreDisplay, selectedPostTestAnswer, selectPostTest);
}

function submitPostTest() {
  if (selectedPostTestAnswer === null) {
    return showToast('Select an answer before submitting.', 'warning');
  }
  if (selectedPostTestAnswer === postTestQuestions[currentPostTestIndex].correct) {
    postTestScore += 1;
    showToast('Correct. Improvement confirmed.', 'success');
  } else {
    showToast('Incorrect, but keep learning.', 'warning');
  }
  currentPostTestIndex += 1;
  selectedPostTestAnswer = null;
  if (currentPostTestIndex < postTestQuestions.length) {
    renderPostTest();
  } else {
    player.postTestScore = postTestScore;
    logActivity('Post-test complete. Compiling final report.');
    showFinalReport();
  }
}

function skipPreTest() {
  player.preTestScore = 0;
  createMissionCards();
  showScreen(missionMapScreen);
}

function formatCurrency(value) {
  return `$${Number(value || 0).toLocaleString()}`;
}

function saveFinalResult() {
  // Prevent duplicate or concurrent saves
  if (resultSaved) {
    showToast('Result already saved.', 'success');
    if (finalSavedStatus) finalSavedStatus.textContent = 'Saved';
    return;
  }
  if (resultSaving) {
    showToast('Saving in progress...', 'info');
    return;
  }

  resultSaving = true;
  if (finalSavedStatus) finalSavedStatus.textContent = 'Saving...';

  const improvementValue = player.preTestScore != null ? Math.round(((player.postTestScore - player.preTestScore) / preTestQuestions.length) * 100) : 0;
  const payload = {
    userId: currentUser?.id || null,
    userName: currentUser?.name || 'Cyber Trainee',
    userEmail: currentUser?.email || '',
    playerName: currentUser?.name || 'Cyber Trainee',
    preTestScore: player.preTestScore || 0,
    postTestScore: player.postTestScore || 0,
    improvement: improvementValue,
    totalScore: player.score,
    missionScore: player.score,
    finalHealth: player.health,
    securityCredits: player.credits,
    lossAvoided: player.lossAvoided,
    lossCaused: player.lossCaused,
    badge: player.badge,
    earnedBadges: player.earnedBadges, // Array of mission badges
    creditTransactions: player.creditTransactions, // Credit transaction history
    completedAt: new Date().toISOString(),
    coachData: generateCoachData()
  };

  fetch('/api/results', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then(response => response.json())
    .then((body) => {
      // If server acknowledges an existing record, treat as saved
      resultSaved = true;
      resultSaving = false;
      if (finalSavedStatus) finalSavedStatus.textContent = 'Saved';
      showToast(body && body.message === 'already_saved' ? 'Result already saved.' : 'Result saved successfully.', 'success');
    })
    .catch(() => {
      resultSaving = false;
      if (finalSavedStatus) finalSavedStatus.textContent = 'Error';
      showToast('Result could not be saved. Please try again.', 'danger');
    });
}

function setAuthMode(mode) {
  authMode = mode;
  authModeLogin.classList.toggle('active', mode === 'login');
  authModeRegister.classList.toggle('active', mode === 'register');
  authNameField.classList.toggle('hidden', mode === 'login');
  authSubmit.textContent = mode === 'login' ? 'Login' : 'Register';
}

function updateDashboardUserName() {
  dashboardUserName.textContent = currentUser?.name || 'Cyber Trainee';
}

function handleAuthSuccess(user) {
  currentUser = user;
  updateDashboardUserName();
  if (savedResultsPanel) savedResultsPanel.classList.add('hidden');
  createMissionCards();
  updateDashboard();
  showScreen(dashboardScreen);
  showToast(`Welcome ${user.name}`, 'success');
}

function registerUser() {
  const name = authNameInput.value.trim();
  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value.trim();
  if (!name || !email || !password) {
    return showToast('Please fill in name, email, and password.', 'warning');
  }

  fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  })
    .then(response => response.json())
    .then(data => {
      if (!data.success) {
        return showToast(data.error || 'Could not register user.', 'danger');
      }
      handleAuthSuccess(data.user);
    })
    .catch(() => {
      showToast('Registration request failed. Try again.', 'danger');
    });
}

function loginUser() {
  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value.trim();
  if (!email || !password) {
    return showToast('Please enter email and password.', 'warning');
  }

  fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
    .then(response => response.json())
    .then(data => {
      if (!data.success) {
        return showToast(data.error || 'Login failed.', 'danger');
      }
      handleAuthSuccess(data.user);
    })
    .catch(() => {
      showToast('Login request failed. Try again.', 'danger');
    });
}

function continueAsGuest() {
  currentUser = null;
  updateDashboardUserName();
  if (savedResultsPanel) savedResultsPanel.classList.add('hidden');
  createMissionCards();
  updateDashboard();
  showScreen(dashboardScreen);
  showToast('Continuing as Cyber Trainee.', 'success');
}

function displaySavedResults(results) {
  if (!results || results.length === 0) {
    savedResultsList.innerHTML = '<div class="saved-result-empty">No saved results available.</div>';
    return;
  }

  savedResultsList.innerHTML = results.map(result => {
    const badgeList = result.earnedBadges && result.earnedBadges.length > 0
      ? result.earnedBadges.map(b => `<div class="saved-badge">🏆 ${b.name}</div>`).join('')
      : `<div class="saved-badge empty">No badges earned</div>`;
    return `
    <div class="saved-result-card">
      <div class="result-meta">
        <div>
          <strong>${result.userName || result.playerName}</strong>
          <div class="result-subtext">${result.userEmail || 'guest@cybershield.quest'}</div>
        </div>
        <span>${new Date(result.completedAt).toLocaleString()}</span>
      </div>
      <div class="result-stats">
        <span><strong>Final Score:</strong> ${result.totalScore}</span>
        <span><strong>Mission Score:</strong> ${result.missionScore || result.totalScore}</span>
        <span><strong>Health:</strong> ${result.finalHealth}%</span>
        <span><strong>Credits:</strong> ${formatCurrency(result.securityCredits)}</span>
        <span><strong>Loss Avoided:</strong> ${formatCurrency(result.lossAvoided)}</span>
        <span><strong>Loss Caused:</strong> ${formatCurrency(result.lossCaused)}</span>
      </div>
      <div class="result-tags">
        <span class="result-tag">Improvement: ${result.improvement}%</span>
        <span class="result-tag">Badge: ${result.badge}</span>
        ${result.coachData ? `<span class="result-tag">Readiness: ${result.coachData.cyberReadinessLevel}</span>` : ''}
        ${result.coachData ? `<span class="result-tag">Weakest: ${result.coachData.weakestArea}</span>` : ''}
      </div>
      <div class="saved-badge-list">
        ${badgeList}
      </div>
    </div>
  `;
  }).join('');
}

function loadSavedResults() {
  fetch('/api/results')
    .then(response => response.json())
    .then(results => {
      displaySavedResults(results);
      savedResultsPanel.classList.remove('hidden');
      showToast('Saved results loaded.', 'success');
    })
    .catch(() => {
      showToast('Could not load saved results.', 'warning');
    });
}

function showToast(message, type) {
  feedbackToast.textContent = message;
  feedbackToast.className = `feedback-toast show ${type}`;
  setTimeout(() => {
    feedbackToast.className = 'feedback-toast hidden';
  }, 2100);
}

function goBackToDashboard() {
  showScreen(dashboardScreen);
}

function restartOperation() {
  player.health = 100;
  player.score = 0;
  player.completed = 0;
  player.threats = 0;
  player.badge = 'Threat Tracker';
  player.credits = 1000;
  player.lossAvoided = 0;
  player.lossCaused = 0;
  player.timelineStage = 0;
  player.preTestScore = 0;
  player.postTestScore = 0;
  player.earnedBadges = [];
  player.creditTransactions = [];
  preTestScore = 0;
  postTestScore = 0;
  currentMissionIndex = null;
  activeMission = null;
  missionState = {};
  selectedPreTestAnswer = null;
  selectedPostTestAnswer = null;
  resultSaved = false;
  if (savedResultsPanel) {
    savedResultsPanel.classList.add('hidden');
  }
  updateDashboard();
  createMissionCards();
  showScreen(dashboardScreen);
}

enterControl.addEventListener('click', () => {
  createMissionCards();
  startPreTest();
});

preTestSubmit.addEventListener('click', submitPreTest);
postTestSubmit.addEventListener('click', submitPostTest);
pretestSkip.addEventListener('click', skipPreTest);

dashboardBack.addEventListener('click', goBackToDashboard);
caseMap.addEventListener('click', () => showScreen(missionMapScreen));
beginInvestigation.addEventListener('click', beginMission);
resultMap.addEventListener('click', handleResultMap);
resultNext.addEventListener('click', handleResultNext);
restartButton.addEventListener('click', restartOperation);
if (viewSavedResultsButton) viewSavedResultsButton.addEventListener('click', loadSavedResults);

if (authModeLogin) authModeLogin.addEventListener('click', () => setAuthMode('login'));
if (authModeRegister) authModeRegister.addEventListener('click', () => setAuthMode('register'));
if (authSubmit) authSubmit.addEventListener('click', () => {
  if (authMode === 'login') loginUser(); else registerUser();
});
if (authSkip) authSkip.addEventListener('click', continueAsGuest);
setAuthMode(authMode);

// mission footer buttons
if (missionBackBtn) missionBackBtn.addEventListener('click', () => showScreen(missionMapScreen));
if (missionRestartBtn) missionRestartBtn.addEventListener('click', restartMission);
if (missionCompleteBtn) missionCompleteBtn.addEventListener('click', () => {
  const status = checkMissionCompletion();
  if (status.complete) {
    missionCompleteBtn.disabled = true;
    missionCompleteBtn.textContent = 'Processing...';
    completeMission('Investigation finished by operator.');
  } else {
    showToast(status.message || 'Mission not yet complete.', 'warning');
  }
});

updateDashboard();
createMissionCards();
setAuthMode('login');
showScreen(currentUser ? dashboardScreen : loginScreen);
