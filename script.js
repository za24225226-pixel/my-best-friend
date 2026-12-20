const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const loginScreen = $("#loginScreen");
const mainContent = $("#mainContent");
const passwordInput = $("#passwordInput");
const enterButton = $("#enterButton");
const loginError = $("#loginError");

const correctPassword = "عم عيالي";
let isEntering = false;

const messages = {
  messageOne: `عارف يا صاحبي، مش كل يوم الواحد بيقابل حد يقدر يقول عليه صاحبه بجد.

في ناس بتعدي في حياتنا وخلاص، وفي ناس بتسيب أثر حلو عمره ما بيروح.

وأنت من الناس اللي وجودها بيفرق، واللي الواحد بيبقى مطمن إنه عنده حد يقدر يعتمد عليه.

يمكن مش بقول الكلام ده كتير، بس ده مش معناه إني مش مقدّر وجودك في حياتي.`,

  messageTwo: `الجدعنة مش إنك تقول كلام حلو وخلاص، الجدعنة إنك تكون موجود وقت اللزوم.

إنك تلاقي حد يسمعك من غير ما يحكم عليك، ويقف جنبك من غير ما يستنى منك مقابل.

وأجمل حاجة في الصحوبية إنك تلاقي شخص تقدر تكون على طبيعتك معاه، من غير تمثيل ولا تكلف.

ودي حاجة مش سهلة تلاقيها في أي حد.`,

  messageThree: `عايزك تعرف إن مهما الأيام اتغيرت، ومهما الدنيا شغلت كل واحد فينا، التقدير اللي جوايا ليك مش بيتغير.

خليك دايمًا زي ما أنت، بجدعنتك وضحكتك وروحك الحلوة.

ومتنساش إنك تستاهل كل خير، وإن في ناس بتتمنى تشوفك ناجح ومبسوط ومرتاح.

وأنا من الناس دي يا صاحبي.`,

  messageFinal: `بص يا عم عيالي...

أنا مش عامل الموقع ده لمجرد إني أكتبلك شوية كلام وخلاص.

أنا عاملُه عشان يبقى عندك حاجة تفتكر بيها إن في حد مقدّر وجودك، ومبسوط إنك جزء من حياته.

يمكن الكلام مش هيقدر يوصف كل حاجة، بس أتمنى تكون فهمت قصدي.

ربنا يديم الضحكة في وشك، ويكتبلك الخير في كل خطوة، ويبعد عنك أي حاجة تضايقك.

وخليك فاكر دايمًا...

الصحوبية الحقيقية مش بعدد السنين، الصحوبية بالمواقف وبالناس اللي بتفضل موجودة.

وأنت صاحب غالي يا صاحبي. 💙`
};

/* كتابة الرسائل تدريجيًا */

const typedMessages = new Set();

function typeText(element, text) {
  if (!element || element.dataset.done === "true") return;

  element.dataset.done = "true";

  let index = 0;
  const speed = 28;

  function write() {
    if (!element.isConnected) return;

    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(write, speed);
    }
  }

  write();
}

function startTyping(element) {
  if (!element) return;

  const key = element.dataset.message;

  if (typedMessages.has(key)) return;

  typedMessages.add(key);
  typeText(element, messages[key] || "");
}

/* دخول الموقع */

function enterWebsite() {
  if (isEntering) return;

  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword !== correctPassword) {
    loginError.textContent = "كلمة السر مش مظبوطة، جرّب تاني 💙";
    passwordInput.value = "";
    passwordInput.focus();
    return;
  }

  isEntering = true;
  loginError.textContent = "";
  enterButton.disabled = true;

  loginScreen.classList.add("leaving");

  setTimeout(() => {
    loginScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

    setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((section) => {
        if (isElementVisible(section)) {
          revealSection(section);
        }
      });
    }, 100);
  }, 850);
}

enterButton.addEventListener("click", enterWebsite);

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    enterWebsite();
  }
});

/* زر النزول للرسائل */

$("#startButton").addEventListener("click", () => {
  const firstSection = document.querySelector(".message-section");

  if (firstSection) {
    firstSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});

/* ظهور الأقسام عند التمرير */

function isElementVisible(element) {
  const rect = element.getBoundingClientRect();

  return (
    rect.top < window.innerHeight * 0.85 &&
    rect.bottom > 0
  );
}

function revealSection(section) {
  section.classList.add("visible");

  const typingElement = section.querySelector(".typing-text");

  if (typingElement) {
    startTyping(typingElement);
  }
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealSection(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  document.querySelectorAll(".reveal").forEach((section) => {
    observer.observe(section);
  });
} else {
  document.querySelectorAll(".reveal").forEach(revealSection);
}

/* الجواب السري */

const secretButton = $("#secretButton");
const secretLetter = $("#secretLetter");

secretButton.addEventListener("click", () => {
  if (secretButton.classList.contains("opened")) return;

  secretButton.classList.add("opened");
  secretButton.disabled = true;

  const label = secretButton.querySelector(".envelope-label");
  const hint = secretButton.querySelector(".envelope-hint");

  label.textContent = "الجواب اتفتح 💙";
  hint.textContent = "دي رسالة مخصوصة ليك";

  setTimeout(() => {
    secretLetter.classList.remove("hidden");

    setTimeout(() => {
      secretLetter.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      const finalText = secretLetter.querySelector(".typing-text");
      startTyping(finalText);
    }, 450);
  }, 750);
});

/* مشغل الموسيقى */

const music = $("#backgroundMusic");
const musicButton = $("#musicButton");
const musicPlayer = $("#musicPlayer");

musicButton.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();

      musicButton.textContent = "Ⅱ";
      musicButton.setAttribute("aria-label", "إيقاف الموسيقى");
      musicPlayer.classList.add("playing");
    } else {
      music.pause();

      musicButton.textContent = "▶";
      musicButton.setAttribute("aria-label", "تشغيل الموسيقى");
      musicPlayer.classList.remove("playing");
    }
  } catch (error) {
    alert(
      "مش قادر أشغل الأغنية. اتأكد إن ملف music.mp3 موجود جنب ملفات الموقع."
    );
  }
});

music.addEventListener("ended", () => {
  musicButton.textContent = "▶";
  musicButton.setAttribute("aria-label", "تشغيل الموسيقى");
  musicPlayer.classList.remove("playing");
});

/* نجوم الخلفية */

const starsContainer = $("#stars");

for (let i = 0; i < 75; i++) {
  const star = document.createElement("span");

  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 5 + "s";
  star.style.animationDuration =
    (2 + Math.random() * 4) + "s";

  if (Math.random() > 0.8) {
    star.style.width = "4px";
    star.style.height = "4px";
  }

  starsContainer.appendChild(star);
}

/* التأكد من تحميل الصورة */

$("#friendPhoto").addEventListener("error", () => {
  $("#friendPhoto").alt =
    "تعذر تحميل الصورة - تأكد من وجود friend.webp";
});