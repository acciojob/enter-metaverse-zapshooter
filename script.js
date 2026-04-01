//your JS code here. If required.
// Get elements
const statusPara = document.getElementById("status");
const button = document.getElementById("enterBtn");

// Add click event
button.addEventListener("click", function () {
  statusPara.innerHTML = "<h1>Entered Metaverse</h1>";
});