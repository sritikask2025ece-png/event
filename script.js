
const eventDate = new Date("June 20, 2025 00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = eventDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
        `${days}d ${hours}h ${mins}m ${secs}s`;
}, 1000);



function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value;
    const age = parseInt(document.getElementById("age").value);

    if (name.length < 3) {
        alert("Name must be at least 3 characters.");
        return false;
    }

    if (age < 10) {
        alert("Minimum age is 10.");
        return false;
    }

    window.location.href = "confirm.html";
    return false;


}

