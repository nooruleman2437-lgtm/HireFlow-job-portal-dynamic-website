
const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        contactMessage.style.color = "red";
        contactMessage.textContent = "Please fill in all fields.";
        return;
    }

    try {

        contactMessage.style.color = "black";
        contactMessage.textContent = "Sending message...";

        const response = await fetch("http://localhost:3000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                subject,
                message
            })
        });

        const data = await response.json();

        if (response.ok) {

            contactMessage.style.color = "green";
            contactMessage.textContent = data.message;

            contactForm.reset();

        } else {

            contactMessage.style.color = "red";
            contactMessage.textContent = data.message;

        }

    } catch (error) {

        console.error("Contact Form Error:", error);

        contactMessage.style.color = "red";
        contactMessage.textContent =
            "Server connection failed. Please try again.";

    }

});
