const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Item added successfully!");
  });
});
function sendMessage() {
  let first = document.getElementById("firstName").value;
  let last = document.getElementById("lastName").value;
  let msg = document.getElementById("message").value;

  if (first === "" || last === "" || msg === "") {
    alert("Please fill all fields");
  } else {
    alert("Message sent successfully!");
  }
}
window.addEventListener("scroll", () => {
  let nav = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    nav.style.backgroundColor = "#fff";
    nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  } else {
    nav.style.backgroundColor = "transparent";
    nav.style.boxShadow = "none";
  }
});