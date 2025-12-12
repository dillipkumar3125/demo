document.addEventListener("DOMContentLoaded", function () {
  const loginOverlay = document.getElementById("login-overlay");
  const pageContent = document.getElementById("page-content");
  const loginForm = document.getElementById("login-form-segment");
  const guestButton = document.getElementById("guest-btn-segment");

  if (loginOverlay && pageContent && loginForm && guestButton) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      console.log("Login form submitted.");

      revealPageContent();
    });

    // Listener for the "Continue as Guest" button
    guestButton.addEventListener("click", () => {
      console.log("Continuing as guest.");
      revealPageContent();
    });

    function revealPageContent() {
      loginOverlay.classList.add("fade-out");

      setTimeout(() => {
        loginOverlay.style.display = "none";
        pageContent.classList.remove("content-hidden");
        pageContent.style.display = "block";
      }, 400);
    }
  } else {
    console.error(
      "Login script could not find one or more required elements. Check the IDs."
    );
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const surveyForm = document.getElementById("surveyForm");
  const successMessage = document.getElementById("successMessage");
  const fileInput = document.getElementById("photo");
  const fileNameSpan = document.getElementById("fileName");

  const inputsToValidate = surveyForm.querySelectorAll(
    "input[required], select[required], textarea[required]"
  );

  const validateField = (field) => {
    if (field.type !== "radio") {
      if (field.checkValidity()) {
        field.classList.add("is-valid");
      } else {
        field.classList.remove("is-valid");
      }
    }
  };

  inputsToValidate.forEach((field) => {
    const eventType =
      field.type === "select-one" ||
      field.type === "date" ||
      field.type === "radio"
        ? "change"
        : "input";
    field.addEventListener(eventType, () => validateField(field));
  });

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      fileNameSpan.textContent =
        this.files.length > 0 ? this.files[0].name : "No file selected";
    });
  }

  if (surveyForm) {
    surveyForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let isFormFullyValid = true;
      inputsToValidate.forEach((field) => {
        validateField(field);
        if (!field.checkValidity()) {
          isFormFullyValid = false;
        }
      });

      if (isFormFullyValid) {
        surveyForm.style.display = "none";
        document.querySelector(".survey-header").style.display = "none";
        successMessage.classList.remove("hidden");
      } else {
        alert("Jo Jo required hai Pehle Wo Bharle Bhai!.");
      }
    });
  }
});
