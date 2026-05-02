let play=document.getElementById('player');
let audio=new Audio('1.mp3');
let progress=document.getElementById('progress');
let forward=document.getElementById('forward');
let backward=document.getElementById('backward');
let banner=document.getElementById('banner');
let text=document.getElementById('text');
let loopPlaylist=true;
let songs=[
    {songname:"Finding her 💗", path:"1.mp3", cover:"1.jpg"},
     {songname:"Aaj ki raat 🦋", path:"2.mp3", cover:"2.jpg"},
      {songname:"tumko chaunga 👺", path:"3.mp3", cover:"3.jpg"},
       {songname:"Agar tum sath ho 💕", path:"4.mp3", cover:"4.jpg"},
       {songname:"Solid Body", path:"5.webm", cover:"5.jpg"},
       {songname:"Love Dose", path:"6.m4a", cover:"6.jpg"}
]
play.addEventListener("click",
    function(e){
        if(play.classList.contains('fa-play'))
            {
         audio.play();
        play.classList.remove('fa-play');
        play.classList.add('fa-pause');
        }
        else{
            audio.pause();  
            play.classList.remove('fa-pause');
        play.classList.add('fa-play');
        }
    }
    )
audio.addEventListener("timeupdate",
    function(){
      value=parseInt((audio.currentTime/audio.duration)*100);
      progress.value=value;
    }
)    
progress.addEventListener("change",function(){
    audio.currentTime=progress.value*audio.duration/100;
}
)

let index=0;
forward.addEventListener("click",
    function()
    {
        index++;
        if(index>=songs.length){
            index=0;
        }
        
        audio.src=songs[index].path;
        audio.play();
        console.log(songs[index].path);
        banner.src=songs[index].cover;
          play.classList.remove('fa-play');
        play.classList.add('fa-pause');
        text.innerHTML=songs[index].songname;
    }
)

backward.addEventListener("click",
    function()
    {
        index--;
        if(index<0){
            index=songs.length-1;
        }
        
        audio.src=songs[index].path;
        audio.play();
        console.log(songs[index].path);
        banner.src=songs[index].cover;
          play.classList.remove('fa-play');
        play.classList.add('fa-pause');
        text.innerHTML=songs[index].songname;
    }
)
function loadSong(i){
    const s = songs[i];
    audio.src = s.path;
    text.textContent = s.songname;
    banner.src = s.cover;
  }
audio.addEventListener('ended',
    function nextSong(){
    index++;
    if(index >= songs.length){
      if(loopPlaylist){
        index = 0;
      } else {
        index = songs.length - 1;
        audio.pause();
      play.classList.remove('fa-play');
        return;
      }
    }
    loadSong(index);
    audio.play();
     play.classList.add('fa-pause');
  }

)
