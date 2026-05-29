//  Scroll: navbar shadow + back-to-top (upward arrow) visibility
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 50);
  document
    .getElementById("topBtn")
    .classList.toggle("show", window.scrollY > 400);
});

// hamburger
const hamburger = document.getElementById("hamburger");
const navlinks = document.getElementById("navlinks");
const joinBtn = document.getElementById("joinBtn");

hamburger.addEventListener("click", () => {
  navlinks.classList.toggle("active");
  joinBtn.classList.toggle("active");
});

//  Join Us nav button scroll
document.getElementById("joinBtn").addEventListener("click", () => {
  document.getElementById("join").scrollIntoView({ behavior: "smooth" });
});

//  Open modal from both buttons
document.getElementById("openModal").addEventListener("click", () => {
  document.getElementById("overlay").classList.add("active");
});
document.getElementById("openModal2").addEventListener("click", () => {
  document.getElementById("overlay").classList.add("active");
});

//  Close modal
document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("overlay").classList.remove("active");
});

//  Modal Form
document.getElementById("submitBtn").addEventListener("click", () => {
  const name = document.getElementById("mName").value.trim();
  const email = document.getElementById("mEmail").value.trim();
  const msg = document.getElementById("mMsg");

  if (!name || !email) {
    msg.style.color = "#e05555";
    msg.textContent = "Please fill both fields.";
  } else {
    msg.style.color = "#4caf50";
    msg.textContent = `Thank you ${name}! We will contact you soon.`;
    // Hide popup after 2 seconds
    setTimeout(
      () => document.getElementById("overlay").classList.remove("active"),
      2000,
    );
  }
});

//  Contact Form
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const msg = document.getElementById("formMsg");

  if (!name) {
    msg.style.color = "#e05555";
    msg.textContent = "Please fill all fields.";
  } else {
    msg.style.color = "#4caf50";
    msg.textContent = `Message sent! Thank you, ${name}.`;
    document.getElementById("contactForm").reset();
  }
});

//  Back to top click
document.getElementById("topBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
