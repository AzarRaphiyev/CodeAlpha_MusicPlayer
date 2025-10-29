// elementləri seçirik
const playBtn = document.querySelector(".play-button");
const prevBtn = document.querySelector(".prev-button");
const nextBtn = document.querySelector(".next-button");
const songName = document.querySelector(".song-name");
const artistName = document.querySelector(".artist-name");
const disk = document.querySelector(".disk");
const seekBar = document.querySelector(".seek-bar");
const currentTimeEl = document.querySelector(".current-time");
const durationEl = document.querySelector(".song-duration");

let currentSong = 0;

const songs = [
  {
    name: "Dreams in Blue",
    artist: "Noah Reed",
    src: "./music/dreams_in_blue.mp3",
    cover: "./images/music1.jpg",
  },
  {
    name: "Lost in Sky",
    artist: "Ava Collins",
    src: "./music/lost_in_sky.mp3",
    cover: "./images/music2.jpg",
  },
  {
    name: "Neon Heartbeat",
    artist: "Ethan Miles",
    src: "./music/neon_heartbeat.mp3",
    cover: "./images/music3.jpg",
  },
  {
    name: "Midnight City",
    artist: "Luna Grey",
    src: "./music/midnight_city.mp3",
    cover: "./images/music4.jpg",
  },
  {
    name: "Echoes of Light",
    artist: "Mason Hill",
    src: "./music/echoes_of_light.mp3",
    cover: "./images/music5.jpg",
  },
];

const audio = new Audio(songs[currentSong].src);

function setSong(index) {
  currentSong = index;
  audio.src = songs[index].src;
  songName.textContent = songs[index].name;
  artistName.textContent = songs[index].artist;
  disk.style.backgroundImage = `url(${songs[index].cover})`;
  seekBar.value = 0;
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";
}

let isPlaying = false;

playBtn.addEventListener("click", () => {
  if (!isPlaying) {
    audio.play();
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  isPlaying = true;
  playBtn.querySelector("img").src = "./images/pause.png";
  disk.classList.add("playing"); // diski fırlat
});

audio.addEventListener("pause", () => {
  isPlaying = false;
  playBtn.querySelector("img").src = "./images/play-button.png";
  disk.classList.remove("playing"); // fırlanmanı dayandır
});

// vaxt yeniləməsi
audio.addEventListener("timeupdate", () => {
  const { currentTime, duration } = audio;
  seekBar.value = (currentTime / duration) * 100 || 0;

  // vaxt formatlama
  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = isNaN(duration) ? "0:00" : formatTime(duration);
});

// seek bar üzərində manual dəyişiklik
seekBar.addEventListener("input", () => {
  audio.currentTime = (seekBar.value / 100) * audio.duration;
});

// növbəti və əvvəlki düymələr
nextBtn.addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  setSong(currentSong);
  audio.play();
});

prevBtn.addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  setSong(currentSong);
  audio.play();
});

// vaxt formatı (m:s)
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// səhifə açılarkən ilk mahnını göstər
setSong(currentSong);
