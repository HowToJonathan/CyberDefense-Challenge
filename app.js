let user = { name: "", xp: 0 };
let currentLesson = 0;
let currentQuestion = 0;
let currentPhishScore = 0;
let shuffledQuestions = [];

const lessons = [
  {
    title: "Lesson 1: Password Security",
    text: "Use long, unique passwords for each account. Include numbers, symbols, and uppercase letters."
  },
  {
    title: "Lesson 2: Phishing",
    text: "Phishing tricks you into giving up personal info. Always double-check URLs before clicking!"
  },
  {
    title: "Lesson 3: Privacy",
    text: "Be careful with what you share online. Once it’s posted, it’s hard to take back."
  },
  {
    title: "Lesson 4: Malware",
    text: "Avoid downloading random files or apps. Keep antivirus software up to date."
  },
  {
    title: "Lesson 5: Social Engineering",
    text: "Hackers often manipulate people emotionally to gain access — always verify who you're talking to."
  }
];

// 💡 Expanded Question Bank
const quizQuestions = [
  // Password Security
  {
    question: "Which of the following is the most secure password?",
    answers: ["Password123", "qwerty!", "T&9z!4Lp#2K"],
    correct: 2
  },
  {
    question: "How often should you change important passwords?",
    answers: ["Every month", "Only when there’s a breach or risk", "Never"],
    correct: 1
  },
  {
    question: "What is multi-factor authentication (MFA)?",
    answers: ["Logging in from multiple devices", "Using two or more ways to prove your identity", "Changing your password often"],
    correct: 1
  },
  // Phishing
  {
    question: "You get a text from an unknown number with a link to claim a prize. What should you do?",
    answers: ["Click to see what it is", "Ignore or delete it", "Reply asking for more info"],
    correct: 1
  },
  {
    question: "What’s a red flag for a phishing email?",
    answers: ["Personalized greeting", "Generic 'Dear Customer' and urgency", "Proper grammar and official logo"],
    correct: 1
  },
  // Privacy
  {
    question: "Which info should you *never* share online?",
    answers: ["Favorite color", "Home address", "First name"],
    correct: 1
  },
  {
    question: "What’s a good practice to protect your social media privacy?",
    answers: ["Make accounts public", "Review privacy settings regularly", "Post personal data often"],
    correct: 1
  },
  // Malware
  {
    question: "You download a ‘free game’ from an unknown website. What’s the risk?",
    answers: ["It could contain malware", "It will always be safe", "It speeds up your computer"],
    correct: 0
  },
  {
    question: "Which tool helps detect and remove malware?",
    answers: ["Antivirus software", "Email filters", "VPN"],
    correct: 0
  },
  // Social Engineering
  {
    question: "Someone claiming to be IT support asks for your password. What should you do?",
    answers: ["Give it to them immediately", "Verify their identity first", "Ignore them but share it with coworkers"],
    correct: 1
  },
  {
    question: "Social engineering attacks often rely on:",
    answers: ["Technical exploits", "Human trust and emotions", "Hardware failures"],
    correct: 1
  },
  // Digital Ethics
  {
    question: "If you find someone’s login info online, what’s the ethical thing to do?",
    answers: ["Use it to see what’s inside", "Report it privately to them or the site", "Share it with friends"],
    correct: 1
  },
  {
    question: "Cyberbullying is best handled by:",
    answers: ["Responding with anger", "Reporting and blocking the bully", "Ignoring it forever"],
    correct: 1
  },
  {
    question: "When downloading media, what’s the safest choice?",
    answers: ["Official sources or stores", "Random free sites", "Torrent links"],
    correct: 0
  },
  {
    question: "If your computer acts strange after installing software, what might be happening?",
    answers: ["Malware infection", "Better performance", "Low battery"],
    correct: 0
  }
];

function startGame() {
  const name = document.getElementById("username").value.trim();
  if (!name) return alert("Please enter your name!");
  user.name = name;
  document.getElementById("login-screen").classList.add("hidden");

  // Shuffle questions for randomness
  shuffledQuestions = [...quizQuestions].sort(() => Math.random() - 0.5);

  startLesson();
}

function startLesson() {
  document.getElementById("lesson-section").classList.remove("hidden");
  showLesson();
}

function showLesson() {
  const l = lessons[currentLesson];
  document.getElementById("lesson-title").innerText = l.title;
  document.getElementById("lesson-text").innerText = l.text;
  document.getElementById("progress-bar").style.width = `${(currentLesson / lessons.length) * 100}%`;
}

function nextLesson() {
  currentLesson++;
  if (currentLesson < lessons.length) {
    showLesson();
  } else {
    document.getElementById("lesson-section").classList.add("hidden");
    startQuiz();
  }
}

function startQuiz() {
  document.getElementById("quiz-section").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = shuffledQuestions[currentQuestion];
  document.getElementById("question").innerText = q.question;
  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";
  q.answers.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.innerText = ans;
    btn.onclick = () => checkAnswer(i);
    answersDiv.appendChild(btn);
  });
  document.getElementById("feedback").innerText = "";
  document.getElementById("next-btn").classList.add("hidden");
}

function checkAnswer(choice) {
  const q = shuffledQuestions[currentQuestion];
  if (choice === q.correct) {
    let bonus = currentQuestion > 10 ? 75 : 50; // harder questions = more XP
    user.xp += bonus;
    document.getElementById("feedback").innerText = `✅ Correct! +${bonus} XP`;
  } else {
    document.getElementById("feedback").innerText = "❌ Not quite! Study this topic again.";
  }
  document.getElementById("next-btn").classList.remove("hidden");
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < shuffledQuestions.length) {
    showQuestion();
  } else {
    document.getElementById("quiz-section").classList.add("hidden");
    startPhishGame();
  }
}

// --- Mini Game Section (unchanged from previous version) ---
function startPhishGame() {
  document.getElementById("game-section").classList.remove("hidden");
  const messages = [
    { text: "Your account has been locked! Click here to fix it.", isPhish: true },
    { text: "Your friend shared a photo with you.", isPhish: false },
    { text: "Update your payment info to continue your subscription.", isPhish: true },
    { text: "Weekly newsletter from your favorite website.", isPhish: false }
  ];
  const container = document.getElementById("message-list");
  container.innerHTML = "";
  messages.forEach(msg => {
    const div = document.createElement("div");
    div.className = "message";
    div.innerText = msg.text;
    div.onclick = () => {
      if (msg.isPhish) {
        div.classList.add("phish");
        currentPhishScore += 1;
        user.xp += 25;
      } else {
        div.classList.add("safe");
      }
      div.onclick = null;
    };
    container.appendChild(div);
  });
}

function endGame() {
  document.getElementById("game-section").classList.add("hidden");
  document.getElementById("result-section").classList.remove("hidden");
  document.getElementById("progress-bar").style.width = "100%";
  const totalXP = user.xp + currentPhishScore * 25;

  document.getElementById("result-summary").innerHTML = `
    <strong>${user.name}</strong>, you’ve completed all missions!<br>
    🧠 XP Earned: ${totalXP}<br>
    🏅 Phishing Score: ${currentPhishScore}/2
  `;

  localStorage.setItem("cyberUser", JSON.stringify(user));
}

function restartApp() {
  currentLesson = 0;
  currentQuestion = 0;
  user.xp = 0;
  currentPhishScore = 0;
  document.getElementById("result-section").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
}
