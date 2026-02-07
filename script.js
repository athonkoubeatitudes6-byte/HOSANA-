function sendWhatsApp() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const phoneNumber = "2290150712675"; // ton numéro WhatsApp

    const text = `
Bonjour, je vous contacte depuis votre site.

Nom : ${name}
Email : ${email}
Message : ${message}
    `;

    const url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
}
