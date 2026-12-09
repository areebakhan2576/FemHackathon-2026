
let currentLanguage = "en";

const languageToggle = document.getElementById("languageToggle");
const languageText = document.getElementById("languageText");

languageToggle.addEventListener("click", () => {
  if (currentLanguage === "en") {
    currentLanguage = "ur";
    languageText.textContent = "English";
    document.documentElement.lang = "ur";
    document.documentElement.dir = "rtl";
  } else {
    currentLanguage = "en";
    languageText.textContent = "اردو";
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }
});


  const bookingForm = document.getElementById("bookingForm");

  bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    Swal.fire({
      title: "Booking Confirmed!",
      text: "Thank you for choosing Sahulat. Your booking request has been submitted successfully!",
      icon: "success",
      confirmButtonText: "Great!",
      confirmButtonColor: "#16a34a",
      background: "#ffffff",
      color: "#1e3a8a",
      borderRadius: "20px"
    }).then(() => {
      bookingForm.reset();
    });

  });

