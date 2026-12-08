
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuToggle.textContent = nav.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];

dateInput.min = localToday;

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const service = document.getElementById("service").value;
    const date = dateInput.value;

    const formattedDate = new Date(date + "T12:00:00").toLocaleDateString("en-ZA");

    const message = `Hi! I'd like to request an appointment at The Fade Club.

Name: ${name}
Service: ${service}
Preferred date: ${formattedDate}

Please let me know your availability.`;

    const phone = "27000000000";

    document.getElementById("formMessage").textContent =
        "Opening WhatsApp to send your appointment request...";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
});
