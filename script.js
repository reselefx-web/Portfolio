const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Update the email address below when your contact email is available.
const emailAddress = "";
const emailLink = document.getElementById("emailLink");
if (emailAddress) {
  emailLink.href = `mailto:${emailAddress}`;
} else {
  emailLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Add your email address in script.js to activate this contact link.");
  });
}
