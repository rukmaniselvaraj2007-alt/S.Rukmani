// Auto update year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form (simple demo)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you, " + document.getElementById("name").value + "! Your message has been received.");
  this.reset();
});