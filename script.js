var spoilerWarning = document.getElementById("spoilerWarning");

spoilerWarning.style.display = "block";

window.onclick = function(event) {
  if (event.target == spoilerWarning) {
    spoilerWarning.style.display = "none";
  }
}

function showStone(id) {
  document.getElementById("stones").style.display = "none";
  document.getElementById(id).style.display = "flex";
}
