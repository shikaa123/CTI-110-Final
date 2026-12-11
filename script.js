var spoilerWarning = document.getElementById("spoilerWarning");

// show it when the page loads but only on pages that have it
if (spoilerWarning) {
  spoilerWarning.style.display = "block";
}

// hide spoiler box when you click on it
if (spoilerWarning) {
  spoilerWarning.onclick = function() {
    spoilerWarning.style.display = "none";
  }
}

// hide all six stones and show the one you clicked
function showStone(id) {
  document.getElementById("stones").style.display = "none";
  document.getElementById(id).style.display = "flex";
}

// the first date showing on the timeline
var start = 0;

// show 5 dates at a time and space them out on the line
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

// hide every info box
function hideEvents() {
  var boxes = document.querySelectorAll(".event");
  for (var i = 0; i < boxes.length; i++) {
    boxes[i].style.display = "none";
  }
}

// show the info box for the date you clicked, right above it
function showEvent(i) {
  hideEvents();
  var box = document.getElementById("event" + i);
  box.style.left = document.querySelectorAll(".tick")[i].style.left;
  box.style.display = "block";
}

// slide the dates left or right when you click < or >
function move(step) {
  var ticks = document.querySelectorAll(".tick");
  var next = start + step;
  if (next >= 0 && next <= ticks.length - 5) {
    start = next;
    hideEvents();
    showYears();
  }
}

// set up the dates when the timeline page loads
if (document.querySelector(".timeline")) {
  showYears();
}

// which character is showing
var slide = 0;

// hide the current character, move to the next one, and show it
function changeSlide(step) {
  var slides = document.querySelectorAll(".holo");
  slides[slide].style.display = "none";
  slide = (slide + step + slides.length) % slides.length;
  slides[slide].style.display = "flex";
}

// show the first character when the page loads
if (document.querySelector(".carousel")) {
  changeSlide(0);
}

// show the text box for the marker you clicked
function showPlace(id) {
  document.getElementById(id).style.display = "block";
}

function showPlace(placeName) {
  // Hide all the locations
  const places = document.querySelectorAll('.place');
  places.forEach(place => {
    place.style.display = 'none';
  });

  // Show the location that is selected
  const selectedPlace = document.getElementById(placeName);

  if (selectedPlace) {
    selectedPlace.style.display = 'block';
  }
}
