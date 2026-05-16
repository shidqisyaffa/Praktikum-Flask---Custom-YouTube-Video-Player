// Variabel global untuk menyimpan instance player YouTube
var player1;

// Fungsi ini dipanggil dari index.html saat YouTube API siap
function initVideo1() {
    var videoId1 = '1WxooiESNoQ'; 
    
    // Inisialisasi Player
    player1 = new YT.Player('videoPlayer1', {
        videoId: videoId1,
        playerVars: {
            'rel': 0, // Tidak menampilkan rekomendasi video dari channel lain di akhir
            'controls': 1 // 1 untuk menampilkan kontrol bawaan, 0 untuk menyembunyikan
        }
    });
}

$(document).ready(function () {
    // Event listener untuk tombol Play
    $("#playBtn1").on("click", function () {
        if (player1 && typeof player1.playVideo === 'function') {
            player1.playVideo();
        }
    });

    // Event listener untuk tombol Pause
    $("#pauseBtn1").on("click", function () {
        if (player1 && typeof player1.pauseVideo === 'function') {
            player1.pauseVideo();
        }
    });

    // Event listener untuk tombol Fullscreen
    $("#fullScreenBtn1").on("click", function () {
        // Ambil elemen iframe yang di-generate oleh YouTube API
        var iframe = document.getElementById("videoPlayer1");
        if (!iframe) return;

        if (iframe.requestFullscreen) {
            iframe.requestFullscreen();
        } else if (iframe.mozRequestFullScreen) { /* Firefox */
            iframe.mozRequestFullScreen();
        } else if (iframe.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
            iframe.webkitRequestFullscreen();
        } else if (iframe.msRequestFullscreen) { /* IE/Edge */
            iframe.msRequestFullscreen();
        }
    });
});
