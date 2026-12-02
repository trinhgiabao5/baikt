
let time = 10;
let countdown;

function startCountdown() {
    clearInterval(countdown);

    time = 10;
    document.getElementById("timer").textContent = time;

    countdown = setInterval(function() {
        time--;

        document.getElementById("timer").textContent = time;

        if (time <= 0) {
            clearInterval(countdown);
            alert("Hết giờ!");
        }
    }, 1000);
}
