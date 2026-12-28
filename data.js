// Вставь сюда свою ссылку из Google Apps Script (оканчивается на /exec)
const GOOGLE_SCRIPT_URL = "";

const CHARACTERS = {
  // 1. РОБЕРТ РОБЕРТСОН
  "ROBERT": {
    password: "MECHA-01",
    name: "Роберт Робертсон",
    role: "ДИСПЕТЧЕР // Z-TEAM",
    clearance: "LEVEL-4 [DISPATCHER]",
    officialText: `Внимание, диспетчер Роберт Робертсон.

По итогам закрытия годового цикла отдел логистики SDN зафиксировал невостребованный пакет, привязанный к вашему терминалу. 

Содержимое прошло стандартную проверку безопасности. Рекомендуем открыть вложение до начала следующей смены Z-Team.`,
    gift: {
      accentColor: "#38bdf8", // Холодный голубой (Меха-мен)
      tag: "ЛИЧНЫЙ ПАКЕТ // ДИСПЕТЧЕР",
      title: "С Новым годом, Роберт!",
      image1: "img/robert_1.jpg",
      image2: "img/robert_2.jpg",
      message: `Пусть в новом году Z-Team меньше взрывает всё вокруг, кофе в кружке никогда не остывает, а смены проходят без лишнего головняка. С праздником!`,
      trackName: "Robert Robertson — Theme",
      audioSrc: "audio/robert.mp3"
    }
  },

  // 2. ФЛАМБЭ
  "FLAMBAE": {
    password: "FLAME-02",
    name: "Фламбэ",
    role: "ОПЕРАТИВНИК // Z-TEAM",
    clearance: "LEVEL-2 [PYRO-UNIT]",
    officialText: `Уведомление системы SDN для оперативника: Фламбэ.

В буфере входящих сообщений обнаружен огнеупорный спецконтейнер с пометкой «Новогодний цикл». 

Системный фильтр подтвердил отсутствие взрывчатых веществ. Можете распаковать вложение.`,
    gift: {
      accentColor: "#f97316", // Огненно-оранжевый
      tag: "СПЕЦГРУЗ // ОГНЕУПОРНЫЙ",
      title: "С Новым годом, Фламбэ!",
      image1: "img/flambae_1.jpg",
      image2: "img/flambae_2.jpg",
      message: `Пусть в новом году всё горит только так, как нужно тебе, а поводов вспыхнуть не по делу будет поменьше. Зажигай!`,
      trackName: "Flambae — Theme",
      audioSrc: "audio/flambae.mp3"
    }
  },

  // 3. СОНАР 1
  "SONAR-1": {
    password: "ECHO-03",
    name: "Сонар (1)",
    role: "ОПЕРАТИВНИК // Z-TEAM",
    clearance: "LEVEL-2 [RECON-ALPHA]",
    officialText: `Системное уведомление SDN // Адресат: Сонар (Узел 1).

На частоте вашего терминала зафиксирован входящий пакет данных без обратного идентификатора. Проверка целостности завершена успешно.`,
    gift: {
      accentColor: "#a855f7", // Фиолетовый
      tag: "АКУСТИЧЕСКИЙ ПАКЕТ // УЗЕЛ 1",
      title: "С Новым годом, Сонар!",
      image1: "img/sonar1_1.jpg",
      image2: "img/sonar1_2.jpg",
      message: `Пусть в новом году любой шум вокруг складывается в идеальную мелодию, а удача всегда держится на твоей волне!`,
      trackName: "Sonar 1 — Theme",
      audioSrc: "audio/sonar1.mp3"
    }
  },

  // 4. СОНАР 2
  "SONAR-2": {
    password: "WAVE-04",
    name: "Сонар (2)",
    role: "ОПЕРАТИВНИК // Z-TEAM",
    clearance: "LEVEL-2 [RECON-BETA]",
    officialText: `Системное уведомление SDN // Адресат: Сонар (Узел 2).

В резервном буфере связи обнаружено зашифрованное отправление с пометкой «Новогодний цикл». Доступ к распаковке открыт.`,
    gift: {
      accentColor: "#6366f1", // Индиго / глубокий синий
      tag: "АКУСТИЧЕСКИЙ ПАКЕТ // УЗЕЛ 2",
      title: "С Новым годом, Сонар!",
      image1: "img/sonar2_1.jpg",
      image2: "img/sonar2_2.jpg",
      message: `Пусть новый год принесёт только чёткие сигналы, крутые сюжетные повороты и отличное настроение на каждой смене!`,
      trackName: "Sonar 2 — Theme",
      audioSrc: "audio/sonar2.mp3"
    }
  },

  // 5. КУП
  "COUPE": {
    password: "BLADE-05",
    name: "Куп",
    role: "ОПЕРАТИВНИК // Z-TEAM",
    clearance: "LEVEL-2 [STRIKE-UNIT]",
    officialText: `Уведомление отдела логистики SDN для агента: Куп.

На ваш личный ящик поступила посылка без обратного адреса. Протоколы безопасности SDN нарушений не выявили.`,
    gift: {
      accentColor: "#e2e8f0", // Холодная сталь / серебро
      tag: "ЛИЧНЫЙ ПАКЕТ // STRIKE-UNIT",
      title: "С Новым годом, Куп!",
      image1: "img/coupe_1.jpg",
      image2: "img/coupe_2.jpg",
      message: `Точности во всех начинаниях, минимум лишней суеты и побольше поводов улыбнуться в новом году. С праздником!`,
      trackName: "Coupe — Theme",
      audioSrc: "audio/coupe.mp3"
    }
  },

  // 6. МАЛЛЕВОЛА
  "MALEVOLA": {
    password: "PORTAL-06",
    name: "Маллевола",
    role: "ОПЕРАТИВНИК // Z-TEAM",
    clearance: "LEVEL-2 [ANOMALY-UNIT]",
    officialText: `Внимание, оперативник Маллевола.

Служба распределения SDN зафиксировала пространственную аномалию в ячейке входящих посылок — внутри обнаружен личный груз на ваше имя.`,
    gift: {
      accentColor: "#ef4444", // Алый / багровый
      tag: "АНОМАЛЬНЫЙ ГРУЗ // ЛИЧНЫЙ",
      title: "С Новым годом, Маллевола!",
      image1: "img/malevola_1.jpg",
      image2: "img/malevola_2.jpg",
      message: `Пусть все порталы в новом году открываются только в нужные места, а драйв и харизма не иссякают ни на секунду!`,
      trackName: "Malevola — Theme",
      audioSrc: "audio/malevola.mp3"
    }
  },

  // 7. ЗЛОЙ РОБЕРТ РОБЕРТСОН (АДМИН / ТЫ)
  "EVIL-ROBERT": {
    password: "SHROUD-07",
    name: "Злой Роберт Робертсон",
    role: "ТЕХ. КООРДИНАТОР // OVERRIDE",
    clearance: "LEVEL-5 [ROOT_ACCESS]",
    officialText: `СИСТЕМНОЕ ПЕРЕХВАЧЕННОЕ СООБЩЕНИЕ // АДРЕСАТ: Злой Роберт Робертсон.

Обнаружен несанкционированный пакет данных, обошедший стандартные протоколы фильтрации SDN. Статус: приоритетный груз.`,
    gift: {
      accentColor: "#dc2626", // Тёмно-красный акцент
      tag: "ROOT_PACKAGE // OVERRIDE",
      title: "С Новым годом, босс!",
      image1: "img/evil_robert_1.jpg",
      image2: "img/evil_robert_2.jpg",
      message: `Пусть все планы реализуются без сбоев, а этот терминал принесёт кучу крутых эмоций всей команде. С Новым годом!`,
      trackName: "Evil Robert — Theme",
      audioSrc: "audio/evil_robert.mp3"
    }
  },

  // 8. ЧЕЙЗ
  "CHASE": {
    password: "TRACK-08",
    name: "Чейз",
    role: "КООРДИНАТОР // SDN HQ",
    clearance: "LEVEL-4 [SUPERVISOR]",
    officialText: `Уведомление системы SDN для сотрудника: Чейз.

В архиве входящей корреспонденции обнаружено закрытое отправление с пометкой «Новогодний цикл». Рекомендуется ознакомиться.`,
    gift: {
      accentColor: "#eab308", // Янтарно-жёлтый
      tag: "АРХИВНЫЙ ПАКЕТ // HQ",
      title: "С Новым годом, Чейз!",
      image1: "img/chase_1.jpg",
      image2: "img/chase_2.jpg",
      message: `Терпения, железных нервов в работе с этой командой и по-настоящему тёплого, спокойного нового года!`,
      trackName: "Chase — Theme",
      audioSrc: "audio/chase.mp3"
    }
  }
};
