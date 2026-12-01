// script.js

// 1. Данные (Массив твоих треков)
const tracks = [
    { title: "Первый трек", artist: "Исполнитель 1", src: "track1.mp3", img: "cover1.jpg" },
    { title: "Второй трек", artist: "Исполнитель 2", src: "track2.mp3", img: "cover2.jpg" },
    { title: "Третий трек", artist: "Исполнитель 3", src: "track3.mp3", img: "cover3.jpg" }
];

// 2. Переменные состояния
let currentTrackIndex = 0;
let isPlaying = false;
let isShuffled = false;

// 3. Получаем элементы DOM
const viewList = document.getElementById('viewList');
const viewPlayer = document.getElementById('viewPlayer');
const trackListEl = document.getElementById('trackList');
const audio = document.getElementById('audioPlayer');

const playerCover = document.getElementById('playerCover');
const playerTitle = document.getElementById('playerTitle');
const playerArtist = document.getElementById('playerArtist');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');

const btnPlay = document.getElementById('btnPlay');
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');
const btnShuffle = document.getElementById('btnShuffle');
const btnBack = document.getElementById('btnBack');

// 4. Функции

// Рендер списка треков при загрузке
function renderTrackList() {
    trackListEl.innerHTML = ''; // Очищаем
    tracks.forEach((track, index) => {
        const li = document.createElement('li');
        li.className = 'track-item';
        li.innerHTML = `<span>${track.title}</span> <span>${track.artist}</span>`;
        
        // Клик по треку
        li.addEventListener('click', () => {
            currentTrackIndex = index;
            loadTrack(currentTrackIndex);
            showPlayerView();
            playAudio();
        });
        
        trackListEl.appendChild(li);
    });
}

// Загрузка данных трека в плеер
function loadTrack(index) {
    const track = tracks[index];
    audio.src = track.src;
    playerCover.src = track.img;
    playerTitle.textContent = track.title;
    playerArtist.textContent = track.artist;
    
    // Подсвечиваем активный трек в списке
    document.querySelectorAll('.track-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });
}

// Переключение экранов
function showPlayerView() {
    viewList.classList.add('hidden');
    viewPlayer.classList.remove('hidden');
}

function showListView() {
    viewPlayer.classList.add('hidden');
    viewList.classList.remove('hidden');
    pauseAudio(); // Ставим на паузу, когда уходим в список
}

// Управление аудио
function playAudio() {
    audio.play();
    isPlaying = true;
    btnPlay.textContent = '⏸';
}

function pauseAudio() {
    audio.pause();
    isPlaying = false;
    btnPlay.textContent = '▶';
}

function togglePlay() {
    if (isPlaying) {
        pauseAudio();
    } else {
        playAudio();
    }
}

function nextTrack() {
    if (isShuffled) {
        currentTrackIndex = Math.floor(Math.random() * tracks.length);
    } else {
        currentTrackIndex = (currentTrackIndex + 1) % tracks.length; // Циклический переход
    }
    loadTrack(currentTrackIndex);
    playAudio();
}

function prevTrack() {
    if (isShuffled) {
        currentTrackIndex = Math.floor(Math.random() * tracks.length);
    } else {
        currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    }
    loadTrack(currentTrackIndex);
    playAudio();
}

function toggleShuffle() {
    isShuffled = !isShuffled;
    btnShuffle.style.color = isShuffled ? '#1db954' : '#fff'; // Меняем цвет, если включено
}

// Форматирование времени (секунды в мм:сс)
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// 5. Обработчики событий (Слушатели)

// Когда аудио готово (загрузилось), узнаем его длительность
audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
    progressBar.max = audio.duration;
});

// Обновление прогресс-бара во время игры
audio.addEventListener('timeupdate', () => {
    currentTimeEl.textContent = formatTime(audio.currentTime);
    progressBar.value = audio.currentTime;
    
    // Автопереход на следующий трек в конце
    if (audio.ended) {
        nextTrack();
    }
});

// Перемотка кликом по прогресс-бару
progressBar.addEventListener('input', () => {
    audio.currentTime = progressBar.value;
});

// Кнопки
btnPlay.addEventListener('click', togglePlay);
btnNext.addEventListener('click', nextTrack);
btnPrev.addEventListener('click', prevTrack);
btnShuffle.addEventListener('click', toggleShuffle);
btnBack.addEventListener('click', showListView);

// 6. Инициализация
renderTrackList();