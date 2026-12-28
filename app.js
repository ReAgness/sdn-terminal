let currentUserLogin = localStorage.getItem("sdn_user_login");
let currentUser = null;

const loginScreen = document.getElementById("login-screen");
const mainScreen = document.getElementById("main-screen");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

document.addEventListener("DOMContentLoaded", () => {
  initPixelProgress();

  // Если сессия уже сохранена — сразу пускаем в терминал
  if (currentUserLogin && CHARACTERS[currentUserLogin]) {
    enterMainTerminal(currentUserLogin);
  }

  setupNavigation();
  setupGiftModal();
  setupMailSystem();
});

// Создаём 16 пиксельных делений для прогресс-бара
function initPixelProgress() {
  const container = document.getElementById("pixel-progress");
  container.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const block = document.createElement("div");
    block.className = "pixel-block";
    container.appendChild(block);
  }
}

// Обработка формы входа (Логин + Пароль)
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const loginInput = document.getElementById("access-login").value.trim().toUpperCase();
  const passInput = document.getElementById("access-code").value.trim().toUpperCase();

  const char = CHARACTERS[loginInput];

  if (char && char.password.toUpperCase() === passInput) {
    loginError.textContent = "";
    localStorage.setItem("sdn_user_login", loginInput);
    runBootSequence(loginInput, char);
  } else {
    loginError.textContent = "[ОШИБКА 403]: НЕВЕРНЫЙ ПОЗЫВНОЙ ИЛИ КЛЮЧ ДОСТУПА.";
  }
});

// Пошаговая анимация проверки доступов перед входом
function runBootSequence(loginKey, char) {
  document.getElementById("auth-form-container").classList.add("hidden");
  const bootBox = document.getElementById("boot-sequence");
  const bootLog = document.getElementById("boot-log");
  const percentLabel = document.getElementById("progress-percent");
  const blocks = document.querySelectorAll(".pixel-block");

  bootBox.classList.remove("hidden");
  bootLog.innerHTML = "";

  const steps = [
    { text: `> Установка защищённого канала с узлом SDN... <span class="log-ok">[OK]</span>`, progress: 25, delay: 300 },
    { text: `> Идентификация оператора: <span class="log-warn">${char.name}</span>... <span class="log-ok">[ПОДТВЕРЖДЕНО]</span>`, progress: 50, delay: 850 },
    { text: `> Проверка уровня допуска: <span class="log-warn">${char.clearance || "AGENT"}</span>... <span class="log-ok">[ДОСТУП РАЗРЕШЁН]</span>`, progress: 75, delay: 1450 },
    { text: `> Распаковка входящих пакетов и почтового буфера... <span class="log-ok">[ГОТОВО]</span>`, progress: 100, delay: 2050 }
  ];

  steps.forEach((step) => {
    setTimeout(() => {
      const line = document.createElement("div");
      line.className = "log-line";
      line.innerHTML = step.text;
      bootLog.appendChild(line);

      percentLabel.textContent = `${step.progress}%`;
      const filledCount = Math.round((step.progress / 100) * blocks.length);
      blocks.forEach((b, idx) => {
        if (idx < filledCount) b.classList.add("filled");
      });
    }, step.delay);
  });

  // Переход в основной интерфейс после завершения шкалы
  setTimeout(() => {
    enterMainTerminal(loginKey);
  }, 2650);
}

// Выход из профиля
document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("sdn_user_login");
  location.reload();
});

// Заполнение данных основного окна
function enterMainTerminal(loginKey) {
  currentUserLogin = loginKey;
  currentUser = CHARACTERS[loginKey];

  loginScreen.classList.remove("active");
  mainScreen.classList.add("active");

  document.getElementById("current-user-name").textContent = currentUser.name;
  document.getElementById("current-user-role").textContent = currentUser.role;
  document.getElementById("letter-to").textContent = `${currentUser.name} (${currentUser.role})`;
  document.getElementById("official-text").textContent = currentUser.officialText;
  document.getElementById("attachment-filename").textContent = `PACKAGE_${loginKey}.dat`;

  const recipientSelect = document.getElementById("mail-recipient");
  recipientSelect.innerHTML = `<option value="Всем агентам SDN">Всем агентам SDN</option>`;
  Object.values(CHARACTERS).forEach(char => {
    if (char.name !== currentUser.name) {
      const opt = document.createElement("option");
      opt.value = char.name;
      opt.textContent = char.name;
      recipientSelect.appendChild(opt);
    }
  });

  loadMessages();
}

// Переключение вкладок
function setupNavigation() {
  const navBtns = document.querySelectorAll(".retro-nav-btn");
  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      navBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
      document.getElementById(`tab-${target}`).classList.add("active");
    });
  });
}

// Модальное окно открытки и плеер
function setupGiftModal() {
  const modal = document.getElementById("gift-modal");
  const container = document.getElementById("gift-card-container");
  const audio = document.getElementById("gift-audio");
  const playBtn = document.getElementById("play-pause-btn");

  document.getElementById("open-gift-btn").addEventListener("click", () => {
    const gift = currentUser.gift;
    container.style.setProperty("--gift-accent", gift.accentColor);
    
    document.getElementById("gift-tag").textContent = gift.tag;
    document.getElementById("gift-title").textContent = gift.title;
    document.getElementById("gift-img-1").src = gift.image1;
    document.getElementById("gift-img-2").src = gift.image2;
    document.getElementById("gift-message").textContent = gift.message;
    document.getElementById("gift-track-name").textContent = gift.trackName;
    
    audio.src = gift.audioSrc;
    modal.classList.remove("hidden");

    audio.play().then(() => {
      playBtn.textContent = "❚❚";
    }).catch(() => {
      playBtn.textContent = "▶";
    });
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    audio.pause();
    playBtn.textContent = "▶";
  };

  document.getElementById("close-gift-btn").addEventListener("click", closeModal);
  document.getElementById("close-modal-bg").addEventListener("click", closeModal);

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      playBtn.textContent = "❚❚";
    } else {
      audio.pause();
      playBtn.textContent = "▶";
    }
  });
}

// Почта агентов
function setupMailSystem() {
  const composeBox = document.getElementById("compose-box");
  document.getElementById("toggle-compose-btn").addEventListener("click", () => {
    composeBox.classList.toggle("hidden");
  });
  document.getElementById("cancel-compose-btn").addEventListener("click", () => {
    composeBox.classList.add("hidden");
  });

  document.getElementById("compose-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("send-mail-btn");
    btn.disabled = true;
    btn.textContent = "ОТПРАВКА...";

    const newMail = {
      date: new Date().toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }),
      sender: currentUser.name,
      recipient: document.getElementById("mail-recipient").value,
      subject: document.getElementById("mail-subject").value,
      text: document.getElementById("mail-text").value
    };

    if (GOOGLE_SCRIPT_URL) {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(newMail)
      });
    } else {
      const localMails = JSON.parse(localStorage.getItem("sdn_demo_mails") || "[]");
      localMails.unshift(newMail);
      localStorage.setItem("sdn_demo_mails", JSON.stringify(localMails));
    }

    document.getElementById("compose-form").reset();
    composeBox.classList.add("hidden");
    btn.disabled = false;
    btn.textContent = "ОТПРАВКА В ЭФИР";
    loadMessages();
  });
}

async function loadMessages() {
  const list = document.getElementById("messages-list");
  list.innerHTML = `<div class="loading-text">Загрузка сообщений...</div>`;

  let messages = [];

  if (GOOGLE_SCRIPT_URL) {
    try {
      const res = await fetch(GOOGLE_SCRIPT_URL);
      messages = await res.json();
    } catch (err) {
      list.innerHTML = `<div class="error-msg">Ошибка связи с сервером SDN.</div>`;
      return;
    }
  } else {
    messages = JSON.parse(localStorage.getItem("sdn_demo_mails") || "[]");
    if (messages.length === 0) {
      messages = [{
        date: "31.12 23:50",
        sender: "Диспетчерский центр",
        recipient: "Всем агентам SDN",
        subject: "Канал связи открыт",
        text: "Здесь агенты могут оставлять новогодние поздравления друг другу. Нажмите «+ Написать письмо», чтобы отправить первое сообщение!"
      }];
    }
  }

  list.innerHTML = "";
  messages.forEach(msg => {
    const item = document.createElement("div");
    item.className = "agent-msg";
    item.innerHTML = `
      <div class="agent-msg-header">
        <span><span class="agent-msg-sender">${msg.sender}</span> → ${msg.recipient}</span>
        <span>${msg.date}</span>
      </div>
      <div class="agent-msg-subject">${msg.subject}</div>
      <div class="agent-msg-text">${msg.text}</div>
    `;
    list.appendChild(item);
  });
}
