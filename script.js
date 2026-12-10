var spoilerWarning = document.getElementById("spoilerWarning");

if (spoilerWarning) {
  spoilerWarning.style.display = "block";
}

if (spoilerWarning) {
  spoilerWarning.onclick = function() {
    spoilerWarning.style.display = "none";
  }
}

function showStone(id) {
  document.getElementById("stones").style.display = "none";
  document.getElementById(id).style.display = "flex";
}

var start = 0;

function showYears() {
  var ticks = document.querySelectorAll(".tick");
  for (var i = 0; i < ticks.length; i++) {
    if (i >= start && i < start + 5) {
      ticks[i].style.display = "block";
      ticks[i].style.left = (10 + (i - start) * 20) + "%";
    } else {
      ticks[i].style.display = "none";
    }
  }
}

function hideEvents() {
  var boxes = document.querySelectorAll(".event");
  for (var i = 0; i < boxes.length; i++) {
    boxes[i].style.display = "none";
  }
}

function showEvent(i) {
  hideEvents();
  var box = document.getElementById("event" + i);
  box.style.left = document.querySelectorAll(".tick")[i].style.left;
  box.style.display = "block";
}

function move(step) {
  var ticks = document.querySelectorAll(".tick");
  var next = start + step;
  if (next >= 0 && next <= ticks.length - 5) {
    start = next;
    hideEvents();
    showYears();
  }
}

if (document.querySelector(".timeline")) {
  showYears();
}

var slide = 0;

function changeSlide(step) {
  var slides = document.querySelectorAll(".holo");
  slides[slide].style.display = "none";
  slide = (slide + step + slides.length) % slides.length;
  slides[slide].style.display = "flex";
}

if (document.querySelector(".carousel")) {
  changeSlide(0);
}
