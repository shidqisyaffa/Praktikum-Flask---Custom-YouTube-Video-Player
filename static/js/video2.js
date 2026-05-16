// Variabel global untuk menyimpan instance player YouTube
var player2;

// Fungsi ini dipanggil dari index.html saat YouTube API siap
function initVideo2() {
    var videoId2 = 'hO76QCeThkw'; 
    
    // Inisialisasi Player
    player2 = new YT.Player('videoPlayer2', {
        videoId: videoId2,
        playerVars: {
            'rel': 0, // Tidak menampilkan rekomendasi video dari channel lain di akhir
            'controls': 1 // 1 untuk menampilkan kontrol bawaan, 0 untuk menyembunyikan
        }
    });
}

$(document).ready(function () {
    // Event listener untuk tombol Play
    $("#playBtn2").on("click", function () {
        if (player2 && typeof player2.playVideo === 'function') {
            player2.playVideo();
        }
    });

    // Event listener untuk tombol Pause
    $("#pauseBtn2").on("click", function () {
        if (player2 && typeof player2.pauseVideo === 'function') {
            player2.pauseVideo();
        }
    });

    // Event listener untuk tombol Fullscreen
    $("#fullScreenBtn2").on("click", function () {
        // Ambil elemen iframe yang di-generate oleh YouTube API
        var iframe = document.getElementById("videoPlayer2");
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
