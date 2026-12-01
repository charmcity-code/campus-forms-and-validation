// ===== Section 1: contact form validation =====

const contactForm = document.querySelector("#contactForm");
const nameField = document.querySelector("#name");
const emailField = document.querySelector("#email");
const phoneField = document.querySelector("#phone");
const messageField = document.querySelector("#message");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const phoneError = document.querySelector("#phoneError");
const messageError = document.querySelector("#messageError");
const formStatus = document.querySelector("#formStatus");

contactForm.addEventListener("submit", function (event) {
  // Stop the page from reloading so our JavaScript can check the form first
  event.preventDefault();
  formStatus.textContent = "";

  // Remembers the first field with a problem so we can move the cursor there
  let firstInvalid = null;

  // Name: empty check
  // trim() removes spaces, so a name made only of spaces counts as empty
  if (nameField.value.trim() === "") {
    // Show the error on the page (not in an alert)
    nameError.textContent = "Enter your name.";
    // Tells screen readers this field is wrong (our CSS also turns it red)
    nameField.setAttribute("aria-invalid", "true");
    firstInvalid = nameField;
  } else {
    // The field is fine, so clear any old error
    nameError.textContent = "";
    nameField.setAttribute("aria-invalid", "false");
  }

  // Email: empty check, then format check
  if (emailField.value.trim() === "") {
    emailError.textContent = "Enter your email address.";
    emailField.setAttribute("aria-invalid", "true");
    if (firstInvalid === null) {
      firstInvalid = emailField;
    }
  } else if (!emailField.value.includes("@")) {
    // Not empty, but still not an email: no @ sign
    emailError.textContent = "Enter an email like name@example.com.";
    emailField.setAttribute("aria-invalid", "true");
    if (firstInvalid === null) {
      firstInvalid = emailField;
    }
  } else {
    emailError.textContent = "";
    emailField.setAttribute("aria-invalid", "false");
  }

  // Phone: empty check
  if (phoneField.value.trim() === "") {
    phoneError.textContent = "Enter your phone number.";
    phoneField.setAttribute("aria-invalid", "true");
    if (firstInvalid === null) {
      firstInvalid = phoneField;
    }
  } else {
    phoneError.textContent = "";
    phoneField.setAttribute("aria-invalid", "false");
  }

  // Message: empty check
  if (messageField.value.trim() === "") {
    messageError.textContent = "Enter a message.";
    messageField.setAttribute("aria-invalid", "true");
    if (firstInvalid === null) {
      firstInvalid = messageField;
    }
  } else {
    messageError.textContent = "";
    messageField.setAttribute("aria-invalid", "false");
  }

  // If any field had a problem, put the cursor in the first one
  if (firstInvalid !== null) {
    firstInvalid.focus();
  } else {
    formStatus.textContent = "Thanks! Demo only: nothing was sent.";
  }
});

// Clear each error as soon as the visitor starts fixing that field
// The 'input' event fires on every keystroke, paste or delete
nameField.addEventListener("input", function () {
  nameError.textContent = "";
  nameField.setAttribute("aria-invalid", "false");
});

emailField.addEventListener("input", function () {
  emailError.textContent = "";
  emailField.setAttribute("aria-invalid", "false");
});

phoneField.addEventListener("input", function () {
  phoneError.textContent = "";
  phoneField.setAttribute("aria-invalid", "false");
});

messageField.addEventListener("input", function () {
  messageError.textContent = "";
  messageField.setAttribute("aria-invalid", "false");
});

// ===== Section 2 (bonus): fetch data from a free API =====

const dogButton = document.querySelector("#dogButton");
const dogStatus = document.querySelector("#dogStatus");
const dogImage = document.querySelector("#dogImage");

const dogUrl = "https://dog.ceo/api/breeds/image/random";

dogButton.addEventListener("click", function () {
  // Tell the visitor we are waiting, because the answer takes a moment
  dogStatus.textContent = "Loading...";

  // Ask the API for a random dog
  fetch(dogUrl)
    .then(function (response) {
      // response.ok is false when the server answers with an error
      if (!response.ok) {
        throw new Error("Bad response");
      }
      // Turn the answer into an object we can read
      return response.json();
    })
    .then(function (data) {
      // The photo link is in the "message" part of the answer
      dogImage.src = data.message;
      dogImage.hidden = false;
      dogStatus.textContent = "";
    })
    // If anything above fails (no Wi-Fi, bad answer), show a friendly message
    .catch(function () {
      dogImage.hidden = true;
      dogStatus.textContent = "Sorry, no dog could load. Try again later.";
    });
});
