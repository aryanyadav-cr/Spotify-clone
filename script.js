console.log("Spotify Clone Loaded");

        // --- Song Data ---
        const songs = [
            {
                title: 'Forest Lullaby',
                artist: 'Lesfm',
                src: 'https://cdn.pixabay.com/audio/2022/02/07/audio_c6b1399341.mp3'
            },
            {
                title: 'Just Fly',
                artist: 'LiQWYD',
                src: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf039.mp3'
            },
            {
                title: 'Success',
                artist: 'AudioCoffee',
                src: 'https://cdn.pixabay.com/audio/2022/11/22/audio_1e07198a9c.mp3'
            }
        ];
        let currentSongIndex = 0;

        // --- Get DOM Elements ---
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
            currentSongIndex--;
            if (currentSongIndex < 0) {
                currentSongIndex = songs.length - 1;
            }
            loadSong(songs[currentSongIndex]);
            playSong();
        }

        function nextSong() {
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

        // Listen for clicks on the play buttons within the song cards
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


        // --- Initial Load ---
        loadSong(songs[currentSongIndex]);