// Theme Toggle
document.getElementById("themeToggle").addEventListener("click", function () {
  document.body.classList.toggle("light-mode");
});

// Read More
const readMoreBtn = document.getElementById("readMoreBtn");
const moreAbout = document.getElementById("moreAbout");

readMoreBtn.addEventListener("click", function () {
  if (moreAbout.style.display === "none") {
    moreAbout.style.display = "inline";
    readMoreBtn.textContent = "Read Less";
  } else {
    moreAbout.style.display = "none";
    readMoreBtn.textContent = "Read More";
  }
});

// Modal open/close
const modal = document.getElementById("messageModal");

document.getElementById("openMessage").onclick = () => {
  modal.style.display = "flex";
};

document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// Formspree Submission + Edit/Delete
const form = document.getElementById("messageForm");
const submittedData = document.getElementById("submittedData");
const displayContent = document.getElementById("displayContent");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = msgName.value.trim();
  const email = msgEmail.value.trim();
  const text = msgText.value.trim();

  if (!validate(name, email, text)) return;

  const formData = new FormData(form);

  await fetch("https://formspree.io/f/xzdaeaag", {
    method: "POST",
    body: formData,
    headers: { Accept: "application/json" }
  });

  const content = `
    <strong>Name:</strong> ${name}<br>
    <strong>Email:</strong> ${email}<br>
    <strong>Message:</strong> ${text}
  `;

  localStorage.setItem("portfolioMessage", content);

  displayContent.innerHTML = content;
  form.style.display = "none";
  submittedData.style.display = "block";
});

// Edit
editBtn.onclick = () => {
  form.style.display = "block";
  submittedData.style.display = "none";
};

// Delete
deleteBtn.onclick = () => {
  localStorage.removeItem("portfolioMessage");
  form.reset();
  form.style.display = "block";
  submittedData.style.display = "none";
};

// Load saved message
window.onload = () => {
  const saved = localStorage.getItem("portfolioMessage");
  if (saved) {
    displayContent.innerHTML = saved;
    form.style.display = "none";
    submittedData.style.display = "block";
  }
};

function validate(name, email, text) {
  let valid = true;

  msgNameError.textContent = "";
  msgEmailError.textContent = "";
  msgTextError.textContent = "";

  if (!name) {
    msgNameError.textContent = "Name required";
    valid = false;
  }

  if (!email) {
    msgEmailError.textContent = "Email required";
    valid = false;
  } else if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
    msgEmailError.textContent = "Invalid email";
    valid = false;
  }

  if (!text) {
    msgTextError.textContent = "Message required";
    valid = false;
  }

  return valid;
}
document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent page reload
    const statusText = document.getElementById('formStatus');
    statusText.innerText = "Sending...";
    statusText.style.color = "white";

    const formData = {
        name: document.getElementById('senderName').value,
        email: document.getElementById('senderEmail').value,
        message: document.getElementById('senderMessage').value
    };

    try {
        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok) {
            statusText.innerText = "✅ Message sent successfully!";
            statusText.style.color = "#10b981"; // Green
            document.getElementById('contactForm').reset();
        } else {
            // Displays the validation error from the backend
            statusText.innerText = `❌ Error: ${result.error}`;
            statusText.style.color = "#ef4444"; // Red
        }
    } catch (error) {
        statusText.innerText = "❌ Network error. Please try again later.";
        statusText.style.color = "#ef4444";
    }
});