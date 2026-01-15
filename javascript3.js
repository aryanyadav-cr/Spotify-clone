 console.log("Spotify Clone Loaded");

        // --- Song Data ---
        const songs = [
            {
                title: 'Thodi Si Daaru',
                artist: 'AP Dhillon, Shreya Ghoshal',
                src: "song1.mp3"
            },
            {
                title: 'Pardesiya - From"param sundari"',
                artist: 'Sachin-Jigar,sonu nigam',
                src: 'song2.mp3'
            },
            {
                title: 'Success',
                artist: 'AudioCoffee',
                src: 'song3.mp3'
            }
        ];
        let currentSongIndex = 0;

       
        const audioPlayer = document.getElementById("audioPlayer");
        const playPauseBtn = document.getElementById("play-pause-btn");
        const playPauseIcon = document.getElementById("play-pause-icon");
        const prevBtn = document.getElementById("prev-btn");
        const nextBtn = document.getElementById("next-btn");
        const progress = document.getElementById("progress");
        const volumeControl = document.getElementById("volume");
        const songTitle = document.getElementById('songTitle');
        const songArtist = document.getElementById('songArtist');
        const songCards = document.querySelectorAll('.song');
        const cardPlayButtons = document.querySelectorAll('.card-play-btn');
        const current = document.getElementById("current-time");
        const duration = document.getElementById("duration");

        
        // --- State ---
        let isPlaying = false;

        // --- Functions ---
        function updateCardIcons() {
            songCards.forEach((card, index) => {
                const icon = card.querySelector('.card-play-btn i');
                if (index === currentSongIndex && isPlaying) {
                    card.classList.add('playing');
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                } else {
                    card.classList.remove('playing');
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                }
            });
        }

        function loadSong(song) {
            songTitle.textContent = song.title;
            songArtist.textContent = song.artist;
            audioPlayer.src = song.src;
        }

        function playSong() {
            isPlaying = true;
            audioPlayer.play();
            playPauseIcon.classList.remove("fa-play");
            playPauseIcon.classList.add("fa-pause");
            updateCardIcons();
        }

        function pauseSong() {
            isPlaying = false;
            audioPlayer.pause();
            playPauseIcon.classList.remove("fa-pause");
            playPauseIcon.classList.add("fa-play");
            updateCardIcons();
        }
        
        function togglePlayPause() {
            if (isPlaying) {
                pauseSong();
            } else {
                playSong();
            }
        }

        function prevSong() {
            if (!songs || songs.length === 0) return;
            currentSongIndex--;
            if (currentSongIndex < 0) {
                currentSongIndex = songs.length - 1;
            }
            loadSong(songs[currentSongIndex]);
            playSong();
        }

        function nextSong() {
            if (!songs || songs.length === 0) return;
            currentSongIndex++;
            if (currentSongIndex > songs.length - 1) {
                currentSongIndex = 0;
            }
            loadSong(songs[currentSongIndex]);
            playSong();
        }

        // --- Event Listeners ---
        
        playPauseBtn.addEventListener('click', togglePlayPause);
        prevBtn.addEventListener('click', prevSong);
        nextBtn.addEventListener('click', nextSong);

        audioPlayer.addEventListener("timeupdate", () => {
            if (audioPlayer.duration) {
                progress.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            }
        });

        progress.addEventListener("input", () => {
            if (audioPlayer.duration) {
                audioPlayer.currentTime = (progress.value / 100) * audioPlayer.duration;
            }
        });

        volumeControl.addEventListener("input", () => {
            audioPlayer.volume = volumeControl.value;
        });
        
        audioPlayer.addEventListener('ended', nextSong);

        songCards.forEach(card => {
            const playButton = card.querySelector('.card-play-btn');
            playButton.addEventListener('click', (event) => {
                event.stopPropagation(); // Prevents clicks from bubbling up to the card

                const songIndex = parseInt(card.getAttribute('data-index'));

                if (currentSongIndex === songIndex) {
                    // It's the same song, so just toggle play/pause
                    togglePlayPause();
                } else {
                    // It's a new song
                    currentSongIndex = songIndex;
                    loadSong(songs[currentSongIndex]);
                    playSong(); // Start playing the new song immediately
                }
            });
        });

        audioPlayer.addEventListener('loadedmetadata', () => {
           duration.textContent = formatTime(audioPlayer.duration);
        });
        audioPlayer.addEventListener('timeupdate',()=>{
            current.textContent = formatTime(audioPlayer.currentTime);
        });
        function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}
        // --- Initial Load ---
        loadSong(songs[currentSongIndex]);