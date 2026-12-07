var spoilerWarning = document.getElementById("spoilerWarning");

spoilerWarning.style.display = "block";

window.onclick = function(event) {
  if (event.target == spoilerWarning) {
    spoilerWarning.style.display = "none";
  }
}