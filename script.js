// ================= AUDIO =================

const audio = new Audio();


// ================= SONGS =================

const songs = [

    {
        title: "Breakup-beat.mp3",
        artist: "Melodify",
        file: "music/Breakup-beat.mp3",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
                background: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2"
    },

    {
        title: "emotional-vibe.mp3",
        artist: "Melodify",
        file: "music/emotional-vibe.mp3",
        cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        background: "https://images.unsplash.com/photo-1519608487953-e999c86e7455"
    },


    {
        title: "love-vibe.mp3",
        artist: "Melodify",
        file: "music/love-vibe.mp3",
        cover: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e" ,
        background: "https://images.unsplash.com/photo-1518199266791-5375a83190b7"
    },

    {
        title: "romantic-chill.mp3",
        artist: "Melodify",
        file: "music/romantic-chill.mp3",
        cover: "https://images.unsplash.com/photo-1500534623283-312aade485b7" ,
        background:"https://images.unsplash.com/photo-1500534623283-312aade485b7"
    },
    
        {
        title: "Melody",
        artist: "Melodify",
        file: "music/melody.mp3",
        cover: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b",
        background: "https://images.unsplash.com/photo-1500534623283-312aade485b7"
    }
    

];


// ================= ELEMENTS =================

const cover = document.getElementById("cover");

const title = document.getElementById("title");

const artist = document.getElementById("artist");

const playButton = document.getElementById("play");

const previousButton =
    document.getElementById("previous");

const nextButton =
    document.getElementById("next");

const progress =
    document.getElementById("progress");

const currentTime =
    document.getElementById("current-time");

const duration =
    document.getElementById("duration");

const volume =
    document.getElementById("volume");

const playlist =
    document.getElementById("playlist");


// ================= CURRENT SONG =================

let currentSong = 0;


// ================= LOAD SONG =================

function loadSong(index) {

    const song = songs[index];

    title.innerText = song.title;

    artist.innerText = song.artist;

    cover.src = song.cover;

    audio.src = song.file;

    // Change background according to song
    document.body.style.backgroundImage = `url("${song.background}")`;

    displayPlaylist();
}


// ================= PLAY SONG =================

function playSong() {

    audio.play();

    playButton.innerText = "⏸";

}


// ================= PAUSE SONG =================

function pauseSong() {

    audio.pause();

    playButton.innerText = "▶";

}


// ================= PLAY / PAUSE =================

playButton.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// ================= NEXT SONG =================

nextButton.addEventListener("click", () => {

    currentSong++;

    if (currentSong >= songs.length) {

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

});


// ================= PREVIOUS SONG =================

previousButton.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {

        currentSong = songs.length - 1;

    }

    loadSong(currentSong);

    playSong();

});


// ================= PROGRESS UPDATE =================

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) {
        return;
    }

    const percentage =
        (audio.currentTime / audio.duration) * 100;

    progress.value = percentage;

    currentTime.innerText =
        formatTime(audio.currentTime);

    duration.innerText =
        formatTime(audio.duration);

});


// ================= PROGRESS SEEK =================

progress.addEventListener("input", () => {

    if (!audio.duration) {
        return;
    }

    audio.currentTime =
        (progress.value / 100) * audio.duration;

});


// ================= FORMAT TIME =================

function formatTime(seconds) {

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return (
        minutes +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );

}


// ================= VOLUME =================

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});


// ================= AUTO NEXT =================

audio.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

});


// ================= PLAYLIST =================

function displayPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const item =
            document.createElement("div");

        item.classList.add("playlist-item");


        if (index === currentSong) {

            item.classList.add("active");

        }


        item.innerHTML = `

            <img
                src="${song.cover}"
                alt="${song.title}"
            >

            <div class="playlist-item-info">

                <h4>
                    ${song.title}
                </h4>

                <p>
                    ${song.artist}
                </p>

            </div>

        `;


        item.addEventListener("click", () => {

            currentSong = index;

            loadSong(currentSong);

            playSong();

        });


        playlist.appendChild(item);

    });

}


// ================= INITIAL LOAD =================

loadSong(currentSong);

audio.volume = 1;