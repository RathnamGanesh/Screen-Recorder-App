let video = document.querySelector("video");
let recordBtnCont = document.querySelector(".record-btn-cont");
let recordBtn = document.querySelector(".record-btn");
let recordFlag = false;
let captureBtnCont =  document.querySelector(".capture-btn-cont");
let captureBtn = document.querySelector(".capture-btn");

let recorder // store undefined

let constrains = {
    audio: true,
    video: true,
}

let chunks = [] // to store media data as chunks means as a small parts


navigator.mediaDevices.getUserMedia(constrains)
.then((stream) => {
    video.srcObject = stream;

    recorder = new MediaRecorder(stream);
    recorder.addEventListener("start", (e) => {
        chunks =[];
        startTimer();
    })

    recorder.addEventListener("dataavailable",(e) =>{
        chunks.push(e.data);
    })

    recorder.addEventListener("stop", (e) => {
        // convert the media chunks dasta into videos
        stopTimer();
        let blob = new Blob (chunks ,{type : "video/mp4"});
        let videoURL = URL.createObjectURL(blob);
        let a = document.createElement('a');
        a.href = videoURL
        a.download = "stream.mp4"
        a.click();
    })

    recordBtnCont.addEventListener("click", (e) => {
        if (!recorder) return;
        recordFlag = !recordFlag;
        if(recordFlag){
            recorder.start()
            recordBtn.classList.add("scale-record")
        }
        else{
            recorder.stop();
            recordBtn.classList.remove("scale-record");
        }
    })

  });

captureBtnCont.addEventListener("click", (e) =>{
    captureBtnCont.classList.add("scale-capture");
    let canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    let tool = canvas.getContext("2d");
    tool.drawImage(video, 0,0, canvas.width, canvas.height);
    if (transparentColor !== "transparent") {
        tool.fillStyle = transparentColor;
        tool.fillRect(0,0, canvas.width, canvas.height)
    }

     let imageURL = canvas.toDataURL("image/jpeg");
    // remove animation
    let a = document.createElement("a");
    a.href = imageURL;
    a.download = "Image.jpg";
    a.click();

    setTimeout(() => {
        captureBtnCont.classList.remove("scale-capture");
    },500)

})

// Appling filters
let transparentColor = "transparent";
let filter = document.querySelector(".filter-layer")

let allFilters = document.querySelectorAll(".filter");
allFilters.forEach((filterElement) => {
    filterElement.addEventListener("click", (e) => {
        //get style

        transparentColor = getComputedStyle(filterElement).getPropertyValue("background-color")

        filter.style.backgroundColor = transparentColor;
    })
    
});






  let counter = 0 // Represents total seconds

  let timer = document.querySelector(".timer");
  let timerID;

  function startTimer() {
    timer.style.display = "block";

    function displayTimer() {
        /* 
        How to calculate the time is that ?
        1) Intilize a varaible that actually store no.of seconds
        2) wher ever this function display Timer is called then we need 
        to incerment the counter varaiable, as each call of this function
        is considered as 1 sec in regular time Why? 
        Because we need to get the actual times when this thing needs counted.
        * How to count Hours ,Minutes, Seconds?
        counter = 3725 // example 
        we know 1 hr = 3600 secondss,
        to count 1 hr using counter value , we use (/ division operator) btw counter and 3600 
        sec divison operator is used to perform floor divison 3725/ 3600 => no of minutes in 
        seconds so we need to convert back inot minures , 1 minute = 60 sec
        */

        let totalSeconds = counter;
        let hours = Number.parseInt(totalSeconds / 3600);
        totalSeconds = totalSeconds % 3600
        let minutes = Number.parseInt(totalSeconds/ 60);
        totalSeconds = totalSeconds % 60;
        let seconds = totalSeconds;
        
        hours = (hours < 10)? `0${hours}` :hours;
        minutes = (minutes < 10) ? `0${minutes}` : minutes;
        seconds = (seconds < 10) ? `0${seconds}` : seconds;
        timer.innerText = `${hours}:${minutes}:${seconds}`
        counter++;
    }
    timerID = setInterval(displayTimer, 1000);
  }

  
  function stopTimer() {
    clearInterval(timerID); 
    timer.innerText = "00:00:00";
    timer.style.display ="none";
  }

  // video is actually capture a chunks , but what these chunks will have?

  // A) Each chunk will be having a  frame, image is actually a frame;

  // To include the capture in js

  // How to implement capture button belwo the recorder