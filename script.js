
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.querySelector(".booking-form");
    const appointmentDate = document.getElementById("appointment-date");
    const serviceCheckboxes = document.querySelectorAll(
        'input[name="Services"]'
    );

    if (!bookingForm) return;

    // Prevent customers from selecting past dates
    if (appointmentDate) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        appointmentDate.min = localDate;
    }

    // Create an area for confirmation and error messages
    const statusMessage = document.createElement("div");
    statusMessage.className = "booking-status";
    statusMessage.setAttribute("role", "status");
    statusMessage.setAttribute("aria-live", "polite");

    bookingForm.parentNode.insertBefore(statusMessage, bookingForm);

    // Handle booking submission
    bookingForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const selectedServices = Array.from(serviceCheckboxes)
            .some(checkbox => checkbox.checked);

        if (!selectedServices) {
            statusMessage.textContent =
                "Please select at least one service.";
            statusMessage.className = "booking-status error";
            return;
        }

        const submitButton = bookingForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";
        statusMessage.textContent = "";

        try {
            const response = await fetch(bookingForm.action, {
                method: "POST",
                body: new FormData(bookingForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
    const errorDetails = await response.text();
    console.error("Formspree Error:", response.status, errorDetails);

    throw new Error(
        `Formspree error ${response.status}: ${errorDetails}`
    );
}

            bookingForm.reset();
            bookingForm.style.display = "none";

            statusMessage.className = "booking-status success";
            statusMessage.innerHTML = `
                <h3>Thank You for Choosing Opulence!</h3>
                <p>Your booking request has been submitted successfully.</p>
                <p>Our team will contact you to confirm your appointment.</p>
                <p>We look forward to welcoming you!</p>
            `;

        } catch (error) {
            statusMessage.textContent =
                "Something went wrong. Please try again or contact us on WhatsApp.";
            statusMessage.className = "booking-status error";

            submitButton.disabled = false;
            submitButton.textContent = "Submit Booking Request";
        }
    });

});
