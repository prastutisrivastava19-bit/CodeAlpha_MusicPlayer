// Songs Playlist

const songs = [
{
title:"Midnight  City",
artist:"Anthony Gonzalez",
src:"music/song1.mp3",
cover:"images/song1.jpeg"
},
{
title:"Summer Breeze",
artist:"Seals and Crofts",
src:"music/song2.mp3",
cover:"images/song2.jpeg"
},
{
title:"Sorry",
artist:"Justin Bieber",
src:"music/song3.mp3",
cover:"images/song3.jpeg"
},
{
title:"Ghost",
artist:"Justin Bieber",
src:"music/song4.mp3",
cover:"images/song4.jpeg"
},
{
title:"Bad",
artist:"Michael Jackson",
src:"music/song5.mp3",
cover:"images/song5.jpeg"
}
];

// Elements

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const songList = document.getElementById("songList");

let currentSong = 0;
let isPlaying = false;

// Load Song

function loadSong(index){

audio.src = songs[index].src;
title.textContent = songs[index].title;
artist.textContent = songs[index].artist;
cover.src = songs[index].cover;

highlightSong();

}

loadSong(currentSong);

// Play

function playSong(){

audio.play();

isPlaying = true;

playBtn.innerHTML =
'<i class="fa-solid fa-pause"></i>';

}

// Pause

function pauseSong(){

audio.pause();

isPlaying = false;

playBtn.innerHTML =
'<i class="fa-solid fa-play"></i>';

}

// Play Button

playBtn.addEventListener("click",()=>{

if(isPlaying){

pauseSong();

}else{

playSong();

}

});

// Next

nextBtn.addEventListener("click",()=>{

currentSong++;

if(currentSong>=songs.length){

currentSong=0;

}

loadSong(currentSong);

playSong();

});

// Previous

prevBtn.addEventListener("click",()=>{

currentSong--;

if(currentSong<0){

currentSong=songs.length-1;

}

loadSong(currentSong);

playSong();

});

// Progress

audio.addEventListener("timeupdate",()=>{

progress.value =
(audio.currentTime/audio.duration)*100 || 0;

currentTime.textContent =
formatTime(audio.currentTime);

duration.textContent =
formatTime(audio.duration);

});

progress.addEventListener("input",()=>{

audio.currentTime =
(progress.value/100)*audio.duration;

});

// Volume

volume.addEventListener("input",()=>{

audio.volume = volume.value/100;

});

// Time Format

function formatTime(time){

if(isNaN(time)) return "0:00";

let min = Math.floor(time/60);

let sec = Math.floor(time%60);

if(sec<10){

sec="0"+sec;

}

return min+":"+sec;

}

// =========================
// Create Playlist
// =========================

function createPlaylist() {

    songList.innerHTML = "";

    songs.forEach((song, index) => {

        const div = document.createElement("div");
        div.classList.add("song");

        div.innerHTML = `
            <div class="song-left">
                <img src="${song.cover}">
                <div>
                    <h3>${song.title}</h3>
                    <p>${song.artist}</p>
                </div>
            </div>

            <span>▶</span>
        `;

        div.addEventListener("click", () => {

            currentSong = index;

            loadSong(currentSong);

            playSong();

        });

        songList.appendChild(div);

    });

}

createPlaylist();


// =========================
// Highlight Current Song
// =========================

function highlightSong() {

    const allSongs = document.querySelectorAll(".song");

    allSongs.forEach((song, index) => {

        if(index === currentSong){

            song.classList.add("active");

        }

        else{

            song.classList.remove("active");

        }

    });

}


// =========================
// Auto Play Next Song
// =========================

audio.addEventListener("ended", () => {

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

});


// =========================
// Shuffle
// =========================

const shuffleBtn = document.getElementById("shuffle");

shuffleBtn.addEventListener("click", () => {

    currentSong = Math.floor(Math.random() * songs.length);

    loadSong(currentSong);

    playSong();

});


// =========================
// Repeat
// =========================

const repeatBtn = document.getElementById("repeat");

let repeat = false;

repeatBtn.addEventListener("click", () => {

    repeat = !repeat;

    if(repeat){

        repeatBtn.style.color = "#1DB954";

    }

    else{

        repeatBtn.style.color = "white";

    }

});

audio.addEventListener("ended", () => {

    if(repeat){

        audio.currentTime = 0;

        playSong();

    }

    else{

        currentSong++;

        if(currentSong >= songs.length){

            currentSong = 0;

        }

        loadSong(currentSong);

        playSong();

    }

});


// =========================
// Keyboard Shortcuts
// =========================

document.addEventListener("keydown", (e) => {

    if(e.code === "Space"){

        e.preventDefault();

        if(isPlaying){

            pauseSong();

        }

        else{

            playSong();

        }

    }

    if(e.code === "ArrowRight"){

        nextBtn.click();

    }

    if(e.code === "ArrowLeft"){

        prevBtn.click();

    }

});


// =========================
// Initial Volume
// =========================

audio.volume = 0.5;


// =========================
// Load First Song
// =========================

loadSong(currentSong);

createPlaylist();

function loadSongByIndex(index){

    currentSong = index;

    loadSong(currentSong);

    playSong();

}