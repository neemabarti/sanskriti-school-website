const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const admissionForm = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");

admissionForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const studentClass = document.getElementById("class").value.trim();

  if (name === "" || mobile === "" || studentClass === "") {
    formMessage.textContent = "Please fill in all the fields.";
    formMessage.style.color = "red";
    return;
  }

  if (!/^[0-9]{10}$/.test(mobile)) {
    formMessage.textContent = "Please enter a valid 10-digit mobile number.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = "Thank you! Our admission team will contact you soon.";
  formMessage.style.color = "green";

  admissionForm.reset();
});