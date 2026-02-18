// script.js - УПРОЩЕННАЯ ВЕРСИЯ

document.addEventListener('DOMContentLoaded', () => {

    // --- ТРЕКИ ---
    const tracks = [
        { name: "45 лет", file: "45years.mp3", img: "images/45years.jpg" },
        { name: "Ебашь Альбину", file: "albina.mp3", img: "images/albina.jpg" },
        { name: "Я бью женщин и детей", file: "beat.mp3", img: "images/beat.jpg" },
        { name: "Самый лучший друг", file: "better.mp3", img: "images/better.jpg" },
        { name: "Брат", file: "bro.mp3", img: "images/bro.jpg" },
        { name: "Дешёвые драмы", file: "drami.mp3", img: "images/drami.jpg" },
        { name: "Фанк", file: "fan.mp3", img: "images/fan.jpg" },
        { name: "Все мои друзья", file: "friends.mp3", img: "images/friends.jpg" },
        { name: "Gay Porn", file: "gayporn.mp3", img: "images/gayporn.jpg" },
        { name: "Песня для девочек", file: "girls.mp3", img: "images/girls.jpg" },
        { name: "Так грёг", file: "grie.mp3", img: "images/grie.jpg" },
        { name: "Отель Кооператор", file: "hotel.mp3", img: "images/hotel.jpg" },
        { name: "Кайен", file: "kaen.mp3", img: "images/kaen.jpg" },
        { name: "Космос нас ждёт", file: "kosmos.mp3", img: "images/kosmos.jpg" },
        { name: "Первомай", file: "may.mp3", img: "images/may.jpg" },
        { name: "Он постоянно", file: "odin.mp3", img: "images/odin.jpg" },
        { name: "Взрослые травмы", file: "pain.mp3", img: "images/pain.jpg" },
        { name: "Он постоянно", file: "post.mp3", img: "images/post.jpg" },
        { name: "Русский рок", file: "russian.mp3", img: "images/russian.jpg" },
        { name: "Рустем", file: "rustem.mp3", img: "images/rustem.jpg" },
        { name: "Кладбище самолётов", file: "samoleti.mp3", img: "images/samoleti.jpg" },
        { name: "Sega винтовар", file: "sega.mp3", img: "images/sega.jpg" },
        { name: "Преждевременное семяизвержение", file: "semya.mp3", img: "images/semya.jpg" },
        { name: "Серёжа", file: "sergay.mp3", img: "images/sergay.jpg" },
        { name: "Офисный стиляга", file: "style.mp3", img: "images/style.jpg" },
        { name: "Наше лето", file: "summer.mp3", img: "images/summer.jpg" },
        { name: "Ты не такая", file: "takay.mp3", img: "images/takay.jpg" },
        { name: "Танцы", file: "tancy.mp3", img: "images/tancy.jpg" },
        { name: "Знаешь, Таня", file: "tanya.mp3", img: "images/tanya.jpg" },
        { name: "Улица Сталеваров", file: "ulka.mp3", img: "images/ulka.jpg" },
        { name: "Всё решено", file: "yse.mp3", img: "images/yse.jpg" }
    ];

    // --- ЭЛЕМЕНТЫ ---
    const trackList = document.getElementById('track-list');
    const audio = new Audio();
    
    const playBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    const playBtnTop = document.getElementById('play-pause-btn-top');
    const prevBtnTop = document.getElementById('prev-btn-top');
    const nextBtnTop = document.getElementById('next-btn-top');
    
    const nowPlayingEl = document.getElementById('now-playing');
    
    const progress = document.getElementById('progress');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeSlider = document.getElementById('volume-slider');

    const trackImage = document.getElementById('track-image');
    const imagePlaceholder = document.getElementById('image-placeholder');
    const imageContainer = document.getElementById('track-image-container');
    const imageCaption = document.getElementById('image-caption');

    const themeToggle = document.getElementById('theme-toggle');
    const shuffleBtn = document.getElementById('shuffle-btn');

    // --- СОСТОЯНИЕ ---
    let currentIndex = 0;
    let isPlaying = false;
    let isShuffled = false;
    let shuffledIndices = [];

    // --- ТЕМА ---
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', (e) => {
        const theme = e.target.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });

    // --- ПЕРЕМЕШИВАНИЕ ---
    function shuffleArray(arr) {
        const newArr = [...arr];
        for (let i = newArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        return newArr;
    }

    function toggleShuffle() {
        isShuffled = !isShuffled;
        shuffleBtn.classList.toggle('active', isShuffled);
        
        if (isShuffled) {
            const remaining = tracks.map((_, i) => i).filter(i => i !== currentIndex);
            shuffledIndices = [currentIndex, ...shuffleArray(remaining)];
        }
        
        renderPlaylist();
    }

    function getNextIndex() {
        if (!isShuffled) return currentIndex < tracks.length - 1 ? currentIndex + 1 : 0;
        const pos = shuffledIndices.indexOf(currentIndex);
        return pos < shuffledIndices.length - 1 ? shuffledIndices[pos + 1] : shuffledIndices[0];
    }

    function getPrevIndex() {
        if (!isShuffled) return currentIndex > 0 ? currentIndex - 1 : tracks.length - 1;
        const pos = shuffledIndices.indexOf(currentIndex);
        return pos > 0 ? shuffledIndices[pos - 1] : shuffledIndices[shuffledIndices.length - 1];
    }

    function renderPlaylist() {
        const order = isShuffled ? shuffledIndices : tracks.map((_, i) => i);
        trackList.innerHTML = '';
        
        order.forEach((idx, pos) => {
            const li = document.createElement('li');
            li.textContent = tracks[idx].name;
            if (isShuffled) li.innerHTML += ` <span style="font-size:0.8rem;opacity:0.7">#${pos+1}</span>`;
            li.dataset.index = idx;
            li.addEventListener('click', () => {
                if (currentIndex === idx && audio.src) togglePlay();
                else { loadTrack(idx); playTrack(); }
            });
            trackList.appendChild(li);
        });
        
        updateUI();
    }

    // --- ФОТО ---
    function updateTrackImage(path) {
        if (!path) {
            trackImage.style.display = 'none';
            imagePlaceholder.style.display = 'flex';
            imageCaption.textContent = 'нет обложки';
            return;
        }
        
        const img = new Image();
        img.onload = () => {
            trackImage.src = path;
            trackImage.style.display = 'block';
            imagePlaceholder.style.display = 'none';
            imageCaption.textContent = tracks[currentIndex]?.name + ' — обложка';
        };
        img.onerror = () => {
            trackImage.style.display = 'none';
            imagePlaceholder.style.display = 'flex';
            imageCaption.textContent = 'нет обложки';
        };
        img.src = path;
    }

    // --- ФОРМАТИРОВАНИЕ ---
    function formatTime(s) {
        if (isNaN(s)) return '0:00';
        const mins = Math.floor(s / 60);
        const secs = Math.floor(s % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // --- UI ---
    function updateUI() {
        nowPlayingEl.textContent = tracks[currentIndex]?.name || 'Трек не выбран';
        
        document.querySelectorAll('#track-list li').forEach(li => {
            li.classList.toggle('playing', parseInt(li.dataset.index) === currentIndex);
        });
        
        const symbol = isPlaying ? '⏸' : '▶';
        playBtn.innerHTML = isPlaying ? '⏸ Пауза' : '▶ Плей';
        playBtnTop.textContent = symbol;
        
        imageContainer.classList.toggle('playing', isPlaying);
    }

    // --- ЗАГРУЗКА ТРЕКА ---
    function loadTrack(index) {
        currentIndex = index;
        audio.src = `music/${tracks[index].file}`;
        updateTrackImage(tracks[index].img);
        updateUI();
        
        progress.value = 0;
        currentTimeEl.textContent = '0:00';
        
        audio.addEventListener('loadedmetadata', () => {
            durationEl.textContent = formatTime(audio.duration);
            progress.max = Math.floor(audio.duration);
        }, { once: true });
    }

    // --- УПРАВЛЕНИЕ ---
    function playTrack() {
        audio.play().then(() => {
            isPlaying = true;
            updateUI();
        }).catch(() => {
            nowPlayingEl.textContent = '❌ Ошибка';
        });
    }

    function pauseTrack() {
        audio.pause();
        isPlaying = false;
        updateUI();
    }

    function togglePlay() {
        if (!audio.src) loadTrack(0);
        audio.paused ? playTrack() : pauseTrack();
    }

    // --- СОБЫТИЯ ---
    playBtn.addEventListener('click', togglePlay);
    playBtnTop.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', () => { loadTrack(getPrevIndex()); playTrack(); });
    prevBtnTop.addEventListener('click', () => { loadTrack(getPrevIndex()); playTrack(); });
    nextBtn.addEventListener('click', () => { loadTrack(getNextIndex()); playTrack(); });
    nextBtnTop.addEventListener('click', () => { loadTrack(getNextIndex()); playTrack(); });
    shuffleBtn.addEventListener('click', toggleShuffle);
    
    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            progress.value = Math.floor(audio.currentTime);
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });
    
    audio.addEventListener('ended', () => {
        loadTrack(getNextIndex());
        playTrack();
    });
    
    progress.addEventListener('input', () => {
        if (audio.duration) audio.currentTime = progress.value;
    });
    
    volumeSlider.addEventListener('input', () => {
        audio.volume = volumeSlider.value;
        const icon = document.querySelector('.volume-icon');
        if (audio.volume === 0) icon.textContent = '🔇';
        else if (audio.volume < 0.3) icon.textContent = '🔈';
        else if (audio.volume < 0.7) icon.textContent = '🔉';
        else icon.textContent = '🔊';
    });

    // --- СТАРТ ---
    audio.volume = volumeSlider.value;
    renderPlaylist();
    loadTrack(0);
});