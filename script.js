// Set the date we're counting down to
const countDownDate = new Date("Feb 2, 2026 00:00:00").getTime();

// Update the count down every 1 second
const x = setInterval(function () {

    // Get today's date and time
    const now = new Date().getTime();

    // Find the distance between now and the count down date
    const distance = countDownDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Output the result in the elements with id="days", "hours", "minutes", "seconds"
    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;

    // If the count down is over, write some text 
    if (distance < 0) {
        clearInterval(x);
        document.getElementById("timer").innerHTML = "<h3 style='color: var(--accent-color); font-size: 2rem;'>WE HAVE ARRIVED</h3>";
    }
}, 1000);

// Simple form submission handling
document.getElementById('subscribe-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email-input').value;
    const btn = document.getElementById('submit-btn');

    if (email) {
        btn.innerHTML = "Subscribed!";
        btn.style.background = "#fff";
        document.getElementById('email-input').value = "";

        setTimeout(() => {
            btn.innerHTML = "Notify Me";
            btn.style.background = "var(--accent-color)";
        }, 3000);
    }
});
