let currentUserKey = localStorage.getItem("sdn_user_key");
let currentUser = null;

// Элементы интерфейса
const loginScreen = document.getElementById("login-screen");
const mainScreen = document.getElementById("main-screen");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

// Инициализация при загрузке страницы
document.addEventListener("DOMContentLoaded", () => {
  if (currentUserKey && CHARACTERS[currentUserKey]) {
    loginUser(currentUserKey);
  }
  setupNavigation();
  setupGiftModal();
  setupMailSystem();
});

// Обработка входа
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const code = document.getElementById("access-code").value.trim().toUpperCase();
  
  if (CHARACTERS[code]) {
    localStorage.setItem("sdn_user_key", code);
    loginError.textContent = "";
    loginUser(code);
  } else {
    loginError.textContent = "ОШИБКА ДОСТУПА: Неверный ключ идентификации.";
  }
});

// Выход из профиля
document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("sdn_user_key");
  location.reload();
});

// Заполнение данных профиля и письма SDN
function loginUser(key) {
  currentUserKey = key;
  currentUser = CHARACTERS[key];

  loginScreen.classList.remove("active");
  mainScreen.classList.add("active");

  document.getElementById("current-user-name").textContent = currentUser.name;
  document.getElementById("current-user-role").textContent = currentUser.role;
  document.getElementById("letter-to").textContent = `${currentUser.name} (${currentUser.role})`;
  document.getElementById("official-text").textContent = currentUser.officialText;
  document.getElementById("attachment-filename").textContent = `PACKAGE_${key}.dat`;

  // Заполняем список адресатов в "Почте агентов"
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

// Переключение вкладок слева
function setupNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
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

// Логика красивой открытки и аудиоплеера
function setupGiftModal() {
  const modal = document.getElementById("gift-modal");
  const container = document.getElementById("gift-card-container");
  const audio = document.getElementById("gift-audio");
  const playBtn = document.getElementById("play-pause-btn");

  document.getElementById("open-gift-btn").addEventListener("click", () => {
    const gift = currentUser.gift;
    
    // Красим открытку в цвет персонажа
    container.style.setProperty("--gift-accent", gift.accentColor);
    
    document.getElementById("gift-tag").textContent = gift.tag;
    document.getElementById("gift-title").textContent = gift.title;
    document.getElementById("gift-img-1").src = gift.image1;
    document.getElementById("gift-img-2").src = gift.image2;
    document.getElementById("gift-message").textContent = gift.message;
    document.getElementById("gift-track-name").textContent = gift.trackName;
    
    audio.src = gift.audioSrc;
    modal.classList.remove("hidden");

    // Пробуем запустить трек автоматически при открытии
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

// Логика почты агентов (пока демо + подготовка под Google Таблицу)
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
      // Отправка в Google Таблицу
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(newMail)
      });
    } else {
      // Временное локальное сохранение до подключения таблицы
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
    // Тестовые письма для проверки дизайна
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
