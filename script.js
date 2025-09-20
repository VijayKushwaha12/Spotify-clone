console.log("Welcome to spotify");
let songIndex = 0;
let audioElement = new Audio('CJ-WHOOPTY.mp3');
let masterplay = document.getElementById('masterplay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItem = Array.from(document.getElementsByClassName('songItem'));
let currentTimeEl = document.getElementById('currentTime');
let totalDurationEl = document.getElementById('totalDuration')

let song = [
    { songName: "CJ-WHOOPTY", filePath: "CJ-WHOOPTY.mp3", coverPath: "cover_img.png" },
    { songName: "52 Gaj Ka Daman", filePath: "52 Gaj Ka Daman.mp3", coverPath: "cover_img.png" },
    { songName: "Bewafa_Tera_Masoom_Chehra", filePath: "Bewafa_Tera_Masoom_Chehra .mp3", coverPath: "cover_img.png" },
    { songName: "Aawara_Shaam_Hai", filePath: "Aawara_Shaam_Hai.mp3", coverPath: "cover_img.png" },
    { songName: "Lut Gaye", filePath: "Lut Gaye.mp3", coverPath: "cover_img.png" },
]

songItem.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = song[i].coverPath;
    element.getElementsByClassName('songName')[0].innerText = song[i].songName;
});

// audioElement.play();

//Handel play/pause click

// Master Play/Pause toggle
masterplay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        // Play the song
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;

        // Change current song icon in list
        makeAllPlays();
        let currentSongIcon = document.getElementById(songIndex);
        if (currentSongIcon) {
            currentSongIcon.classList.remove('fa-circle-play');
            currentSongIcon.classList.add('fa-circle-pause');
        }
    } else {
        // Pause the song
        audioElement.pause();
        masterplay.classList.remove('fa-circle-pause');
        masterplay.classList.add('fa-circle-play');
        gif.style.opacity = 0;

        // Change current song icon in list
        let currentSongIcon = document.getElementById(songIndex);
        if (currentSongIcon) {
            currentSongIcon.classList.remove('fa-circle-pause');
            currentSongIcon.classList.add('fa-circle-play');
        }
    }
});


audioElement.addEventListener('timeupdate', () => {

    // Update SeekBar
    progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;

});

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
})

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemplay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');

    })
}


Array.from(document.getElementsByClassName('songItemplay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        let clickedIndex = parseInt(e.target.id);

        // If the same song is clicked
        if (songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();
            e.target.classList.remove('fa-circle-pause');
            e.target.classList.add('fa-circle-play');
            masterplay.classList.remove('fa-circle-pause');
            masterplay.classList.add('fa-circle-play');
            gif.style.opacity = 0;
        } 
        else {
            makeAllPlays();
            songIndex = clickedIndex;
            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-circle-pause');
            audioElement.src = song[songIndex].filePath;
            masterSongName.innerText = song[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();
            gif.style.opacity = 1;
            masterplay.classList.remove('fa-circle-play');
            masterplay.classList.add('fa-circle-pause');
        }
    });
});



// document.getElementById('next').addEventListener('click', () => {
//     songIndex = (songIndex + 1) % song.length; 
//     audioElement.src = song[songIndex].filePath;
//      masterSongName.innerText = song[songIndex].songName;
//     audioElement.currentTime = 0;
//     audioElement.play();
//     gif.style.opacity = 1;
//     masterplay.classList.remove('fa-circle-play');
//     masterplay.classList.add('fa-circle-pause');
// });

// document.getElementById('previous').addEventListener('click', () => {
//     songIndex = (songIndex - 1 + song.length) % song.length; 
//     audioElement.src = song[songIndex].filePath;
//     masterSongName.innerText = song[songIndex].songName;
//     audioElement.currentTime = 0;
//     audioElement.play();
//     gif.style.opacity = 1;
//     masterplay.classList.remove('fa-circle-play');
//     masterplay.classList.add('fa-circle-pause');
// });

// Next Button
document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % song.length; 
    audioElement.src = song[songIndex].filePath;
    masterSongName.innerText = song[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    gif.style.opacity = 1;

    // Update icons
    makeAllPlays();
    document.getElementById(songIndex).classList.remove('fa-circle-play');
    document.getElementById(songIndex).classList.add('fa-circle-pause');
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
});

// Previous Button
document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + song.length) % song.length; 
    audioElement.src = song[songIndex].filePath;
    masterSongName.innerText = song[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    gif.style.opacity = 1;

    // Update icons
    makeAllPlays();
    document.getElementById(songIndex).classList.remove('fa-circle-play');
    document.getElementById(songIndex).classList.add('fa-circle-pause');
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
});



// Format time as mm:ss
function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    if (secs < 10) secs = `0${secs}`;
    return `${minutes}:${secs}`;
}

// Update duration when song metadata loads
audioElement.addEventListener('loadedmetadata', () => {
    totalDurationEl.innerText = formatTime(audioElement.duration);
});

// Update current time and progress bar
audioElement.addEventListener('timeupdate', () => {
    // Update SeekBar
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;

    // Update current time display
    currentTimeEl.innerText = formatTime(audioElement.currentTime);
});
