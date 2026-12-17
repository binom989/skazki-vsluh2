/* =========================================================
   1. ДАННЫЕ СКАЗОК
   Добавляйте новые объекты в этот массив.
   id должен быть уникальным.
   coverUrl — ссылка на обложку.
   audioUrl — прямая ссылка на аудиофайл MP3/OGG.
   ========================================================= */
const tales = [
  {
    id: 1,
    title: "Теремок",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Теремок.png",
    audioUrl: "/audio/teremok.mp3"
  },
  {
    id: 2,
    title: "Колобок",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/колобок.png",
    audioUrl: "audio/kolobok.mp3"
  },
  {
    id: 3,
    title: "Курочка Ряба",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/курочка ряба.png",
    audioUrl: "/audio/Курочка ряба.m4a"
  },
  {
    id: 4,
    title: "Маша и медведь",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/masha-i-medved.png",
    audioUrl: "/audio/Машенька и медведь.m4a"
  },
  {
    id: 5,
    title: "Заюшкина избушка",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Заюшкина избушка.png",
    audioUrl: "/audio/Заюшкина избушка.m4a"
  },
  {
    id: 6,
    title: "Сказка о рыбаке и рыбке",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/rybak-i-rybka.png",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    id: 7,
    title: "Гуси-лебеди",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Гуси-лебеди.png",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 8,
    title: "Кот в сапогах",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Кот в сапогах.png",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 9,
    title: "Месяц и зайчиик",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Месяц и зайчик.png",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }, 
  {
    id: 10,
    title: "Весёлый старичок",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/веселый-старичок.png",
    audioUrl: "/audio/Весёлый старичок.mp3"
  },
  {
    id: 11,
    title: "Принцесса на горошине",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Принцесса на горошине.png",
    audioUrl: "/audio/princzessa-na-goroshine.mp3"
  },
  {
    id: 12,
    title: "Стойкий оловянный солдатик",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Стойкий оловянный солдатик.png",
    audioUrl: "/audio/stojkij-olovyannyj-soldatik.mp3"
  },
  {
    id: 13,
    title: "По щучьему велению",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/по щучему велению.png",
    audioUrl: "/audio/po-shhuchemu-veleniyu.mp3"
  },
  {
    id: 14,
    title: "Скрюченая песня",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/skryuchennaya-pesnya.png",
    audioUrl: "/audio/skryuchennaya-pesnya.mp3"
  },
  {
    id: 15,
    title: "Овощи",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/Овощи.png",
    audioUrl: "/audio/ovoshhi.mp3"
  },
  {
    id: 16,
    title: "Золушка",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/золушка.png",
    audioUrl: "/audio/Золушка.mp3"
  },
  {
    id: 17,
    title: "Кот петух и лиса",
    duration: "читает дедушка Ваня",
    coverUrl: "/ris/кот петух и лиса.png",
    audioUrl: "/audio/кот петух и лиса.mp3"
  },
  {
    id: 18,
    title: "Лиса",
    duration: "Читает Бабушка Лена",
    coverUrl: "/ris/лиса.png",
    audioUrl: "/audio/лиса.mp3"
  }

];

/* =========================================================
   2. Получение элементов страницы
   ========================================================= */
const talesGrid = document.getElementById("talesGrid");
const emptyMessage = document.getElementById("emptyMessage");

const audio = document.getElementById("audioElement");
const player = document.getElementById("audioPlayer");
const playerCover = document.getElementById("playerCover");
const playerTitle = document.getElementById("playerTitle");
const playerStatus = document.getElementById("playerStatus");
const playerPlayPause = document.getElementById("playerPlayPause");
const playerPlayIcon = document.getElementById("playerPlayIcon");
const playerClose = document.getElementById("playerClose");
const progressSlider = document.getElementById("progressSlider");
const volumeSlider = document.getElementById("volumeSlider");
const currentTimeLabel = document.getElementById("currentTime");
const totalTimeLabel = document.getElementById("totalTime");

/* =========================================================
   3. Состояние плеера
   currentTale — выбранная сказка.
   isPlayerClosed — пользователь вручную скрыл панель.
   playRequestId — защита от гонки при быстрых переключениях.
   ========================================================= */
let currentTale = null;
let isPlayerClosed = false;
let playRequestId = 0;

/* =========================================================
   4. Вспомогательные функции
   ========================================================= */

/**
 * Переводит секунды в формат минуты:секунды.
 * Например: 83 -> 1:23.
 */
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

/**
 * Находит карточку по id и обновляет её кнопку и подсветку.
 * Состояние карточек всегда определяется одним audio-элементом.
 */
function updateCardsState() {
  const isPlaying = !audio.paused && !audio.ended;

  document.querySelectorAll(".tale-card").forEach((card) => {
    const cardId = Number(card.dataset.taleId);
    const isCurrent = currentTale && cardId === currentTale.id;
    const button = card.querySelector(".listen-button");
    const icon = card.querySelector(".button-icon");
    const label = card.querySelector(".button-label");

    card.classList.toggle("is-active", Boolean(isCurrent));
    card.classList.toggle("is-playing", Boolean(isCurrent && isPlaying));

    if (isCurrent && isPlaying) {
      icon.textContent = "Ⅱ";
      label.textContent = "Пауза";
      button.setAttribute("aria-label", `Поставить на паузу: ${currentTale.title}`);
    } else {
      icon.textContent = "▶";
      label.textContent = "Слушать";
      button.setAttribute("aria-label", `Слушать: ${card.querySelector(".tale-title").textContent}`);
    }
  });
}

/**
 * Синхронизирует центральную кнопку и статус нижнего плеера.
 */
function updatePlayerState() {
  const isPlaying = !audio.paused && !audio.ended;

  playerPlayIcon.textContent = isPlaying ? "Ⅱ" : "▶";
  playerPlayPause.setAttribute(
    "aria-label",
    isPlaying ? "Поставить на паузу" : "Продолжить воспроизведение"
  );
  playerPlayPause.title = isPlaying ? "Пауза" : "Воспроизвести";
  playerStatus.textContent = isPlaying ? "Сказка звучит…" : "На паузе";

  updateCardsState();
}

/**
 * Показывает нижнюю панель и заполняет её информацией о сказке.
 */
function showPlayer(tale) {
  playerCover.src = tale.coverUrl;
  playerCover.alt = `Обложка сказки «${tale.title}»`;
  playerTitle.textContent = tale.title;
  player.classList.add("is-visible");
  player.setAttribute("aria-hidden", "false");
  playerPlayPause.disabled = false;
  isPlayerClosed = false;
}

/* =========================================================
   5. Создание карточек каталога из массива tales
   ========================================================= */
function renderTales() {
  talesGrid.innerHTML = "";

  if (tales.length === 0) {
    emptyMessage.hidden = false;
    return;
  }

  emptyMessage.hidden = true;

  tales.forEach((tale) => {
    const card = document.createElement("article");
    card.className = "tale-card";
    card.dataset.taleId = String(tale.id);

    // Обложка сделана кнопкой: по ней также можно запускать сказку.
    const coverButton = document.createElement("button");
    coverButton.className = "tale-cover-button";
    coverButton.type = "button";
    coverButton.setAttribute("aria-label", `Слушать сказку «${tale.title}»`);

    const cover = document.createElement("img");
    cover.className = "tale-cover";
    cover.src = tale.coverUrl;
    cover.alt = `Обложка сказки «${tale.title}»`;
    cover.loading = "lazy";
    cover.onerror = () => {
      // Если внешняя картинка недоступна, показываем нейтральную заглушку.
      cover.src = "https://placehold.co/800x600/eeebff/625ba4?text=Сказка";
    };

    coverButton.appendChild(cover);
    coverButton.addEventListener("click", () => handleTaleClick(tale));

    const content = document.createElement("div");
    content.className = "tale-content";

    const title = document.createElement("h3");
    title.className = "tale-title";
    title.textContent = tale.title;

    const duration = document.createElement("div");
    duration.className = "tale-duration";
    duration.innerHTML = '<span aria-hidden="true">◷</span>';

    const durationText = document.createElement("span");
    durationText.textContent = tale.duration || "Аудиосказка";
    duration.appendChild(durationText);

    const listenButton = document.createElement("button");
    listenButton.className = "listen-button";
    listenButton.type = "button";
    listenButton.innerHTML = `
      <span class="button-icon" aria-hidden="true">▶</span>
      <span class="button-label">Слушать</span>
    `;
    listenButton.addEventListener("click", () => handleTaleClick(tale));

    content.append(title, duration, listenButton);
    card.append(coverButton, content);
    talesGrid.appendChild(card);
  });

  updateCardsState();
}

/* =========================================================
   6. Запуск и пауза сказок
   ========================================================= */

/**
 * Обрабатывает нажатие на обложку или кнопку карточки.
 * Повторное нажатие на текущую сказку переключает Play/Pause.
 * Выбор другой сказки всегда начинает новый трек с начала.
 */
async function handleTaleClick(tale) {
  if (!tale || !tale.audioUrl) {
    playerStatus.textContent = "Для этой сказки пока нет аудио";
    return;
  }

  // Та же сказка: переключаем паузу и воспроизведение.
  if (currentTale && currentTale.id === tale.id) {
    if (audio.paused) {
      await resumeAudio();
    } else {
      audio.pause();
    }
    return;
  }

  // Увеличиваем номер запроса: старый play() не должен перебить новый.
  const requestId = ++playRequestId;

  // Сначала останавливаем прежний трек, затем назначаем новый.
  audio.pause();
  currentTale = tale;
  showPlayer(tale);

  progressSlider.value = 0;
  progressSlider.disabled = true;
  currentTimeLabel.textContent = "0:00";
  totalTimeLabel.textContent = "0:00";
  playerStatus.textContent = "Загрузка аудио…";
  updateCardsState();

  // Установка src и load() сбрасывают предыдущий аудиопоток.
  audio.src = tale.audioUrl;
  audio.load();

  try {
    // play() возвращает Promise; он может быть отклонён браузером.
    await audio.play();

    // Если за время ожидания пользователь выбрал другой трек,
    // не обновляем интерфейс устаревшим запросом.
    if (requestId !== playRequestId) {
      return;
    }

    updatePlayerState();
  } catch (error) {
    if (requestId !== playRequestId) {
      return;
    }

    console.error("Не удалось запустить аудио:", error);
    playerStatus.textContent = "Не удалось загрузить аудио";
    updatePlayerState();
  }
}

/**
 * Возобновляет текущую сказку после паузы.
 */
async function resumeAudio() {
  if (!currentTale) return;

  try {
    await audio.play();
    updatePlayerState();
  } catch (error) {
    console.error("Не удалось продолжить воспроизведение:", error);
    playerStatus.textContent = "Нажмите ещё раз для запуска";
  }
}

/* =========================================================
   7. События единого audio-элемента
   Они синхронизируют карточки и нижний плеер.
   ========================================================= */
audio.addEventListener("play", updatePlayerState);
audio.addEventListener("pause", updatePlayerState);

audio.addEventListener("loadedmetadata", () => {
  totalTimeLabel.textContent = formatTime(audio.duration);
  progressSlider.disabled = false;
});

audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

  const progress = (audio.currentTime / audio.duration) * 100;
  progressSlider.value = String(progress);
  currentTimeLabel.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("ended", () => {
  progressSlider.value = "0";
  currentTimeLabel.textContent = "0:00";
  playerStatus.textContent = "Сказка закончилась";
  updatePlayerState();
});

audio.addEventListener("error", () => {
  // Ошибка может возникнуть при недоступной ссылке или сетевом сбое.
  if (!currentTale) return;

  playerStatus.textContent = "Ошибка загрузки. Проверьте ссылку на MP3";
  console.error("Ошибка аудио:", audio.error);
  updatePlayerState();
});

/* =========================================================
   8. Управление нижним плеером
   ========================================================= */

// Центральная кнопка Play/Pause.
playerPlayPause.addEventListener("click", async () => {
  if (!currentTale) return;

  if (audio.paused) {
    await resumeAudio();
  } else {
    audio.pause();
  }
});

// Перемотка по полосе прогресса.
progressSlider.addEventListener("input", () => {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

  const newTime = (Number(progressSlider.value) / 100) * audio.duration;
  audio.currentTime = newTime;
  currentTimeLabel.textContent = formatTime(newTime);
});

// Изменение громкости.
volumeSlider.addEventListener("input", () => {
  audio.volume = Number(volumeSlider.value);
});

// Начальная громкость — 80%.
audio.volume = Number(volumeSlider.value);

// Закрытие панели не останавливает аудио.
// Следующий выбор сказки снова покажет плеер.
playerClose.addEventListener("click", () => {
  player.classList.remove("is-visible");
  player.setAttribute("aria-hidden", "true");
  isPlayerClosed = true;
});


/* =========================================================
   10. Светлая и тёмная тема
   Выбор сохраняется в localStorage и восстанавливается
   при следующем открытии сайта. Если хранилище недоступно
   (например, в отдельных режимах браузера), сайт продолжит работать.
   ========================================================= */
const themeToggle = document.getElementById("themeToggle");
const themeToggleIcon = document.getElementById("themeToggleIcon");
const themeToggleLabel = document.getElementById("themeToggleLabel");
const THEME_STORAGE_KEY = "fairyTalesTheme";

/** Применяет тему и обновляет подпись и доступное имя кнопки. */
function applyTheme(theme) {
  const isDark = theme === "dark";

  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggleIcon.textContent = isDark ? "☀️" : "🌙";
  themeToggleLabel.textContent = isDark ? "Светлая тема" : "Тёмная тема";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Включить светлую тему" : "Включить тёмную тему"
  );
  themeToggle.setAttribute("title", isDark ? "Включить светлую тему" : "Включить тёмную тему");
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

/** Загружает сохранённую тему; по умолчанию включена светлая. */
function initializeTheme() {
  let savedTheme = "light";

  try {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === "light" || storedTheme === "dark") {
      savedTheme = storedTheme;
    }
  } catch (error) {
    // Недоступность localStorage не должна мешать работе каталога.
    console.warn("Не удалось прочитать сохранённую тему:", error);
  }

  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (error) {
    // Тема переключится и без сохранения, но не запомнится после перезагрузки.
    console.warn("Не удалось сохранить тему:", error);
  }
});

initializeTheme();

/* =========================================================
   9. Инициализация каталога
   ========================================================= */
renderTales();


// Временная заглушка кнопки связи с дедушкой. Позже здесь можно подключить звонок.
const callGrandpaButton = document.getElementById("callGrandpaButton");
if (callGrandpaButton) {
  callGrandpaButton.addEventListener("click", () => {
    alert("Совсем скоро здесь можно будет позвонить дедушке! 💛");
  });
}
