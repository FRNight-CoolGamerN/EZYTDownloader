const API_BASE = "https://loader.to/api/button"; // Change to your hosted API if needed

const downloadBtn = document.getElementById("downloadBtn");
const modalBg = document.getElementById("modal-bg");
const mp3Btn = document.getElementById("mp3-btn");
const mp4Btn = document.getElementById("mp4-btn");
const closeBtn = document.getElementById("close-btn");
const videoInfoDiv = document.getElementById("videoInfo");

downloadBtn.addEventListener("click", () => {
    const url = document.getElementById('ytLink').value.trim();
    if (!url.includes("youtube.com") && !url.includes("youtu.be")) {
        alert("⚠️ Please enter a valid YouTube link.");
        return;
    }
    showModal(url);
    fetchVideoInfo(url);
});

closeBtn.addEventListener("click", () => {
    modalBg.style.display = "none";
});

function showModal(url) {
    modalBg.style.display = "flex";
    mp3Btn.onclick = () => window.open(`${API_BASE}/?url=${encodeURIComponent(url)}&f=mp3`, "_blank");
    mp4Btn.onclick = () => window.open(`${API_BASE}/?url=${encodeURIComponent(url)}&f=mp4`, "_blank");
}

function fetchVideoInfo(url) {
    fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`)
        .then(res => res.json())
        .then(data => {
            videoInfoDiv.innerHTML = `
                <div>Title: ${data.title}</div>
                <div>Author: ${data.author_name}</div>
                <img src="${data.thumbnail_url}" alt="Thumbnail" style="margin-top:10px; max-width:200px; border-radius:5px;">
            `;
        }).catch(err => {
            videoInfoDiv.innerHTML = "<div>Could not fetch video info.</div>";
            console.log(err);
        });
}
