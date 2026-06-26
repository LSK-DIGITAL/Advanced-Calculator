let calculate = "";

let display = document.querySelector(".js-display");

let history = JSON.parse(localStorage.getItem("saveHistory")) || [];
function showMark1() {
  document.querySelector(".fa-check-1").classList.add("showMark");

  document.querySelector(".fa-check-2").classList.remove("showMark");

  document.querySelector(".fa-check-3").classList.remove("showMark");

  document.querySelector(".fa-check-4").classList.remove("showMark");
}

function showMark2() {
  document.querySelector(".fa-check-2").classList.add("showMark");

  document.querySelector(".fa-check-1").classList.remove("showMark");

  document.querySelector(".fa-check-3").classList.remove("showMark");

  document.querySelector(".fa-check-4").classList.remove("showMark");
}

function showMark3() {
  document.querySelector(".fa-check-3").classList.add("showMark");

  document.querySelector(".fa-check-1").classList.remove("showMark");

  document.querySelector(".fa-check-2").classList.remove("showMark");

  document.querySelector(".fa-check-4").classList.remove("showMark");
}

function showMark4() {
  document.querySelector(".fa-check-4").classList.add("showMark");

  document.querySelector(".fa-check-3").classList.remove("showMark");

  document.querySelector(".fa-check-2").classList.remove("showMark");

  document.querySelector(".fa-check-1").classList.remove("showMark");
}
function hidenav() {
  document.querySelector(".tst").classList.add("remove");
}
function shownav() {
  document.querySelector(".tst").classList.remove("remove");
}
function showResult() {
  display.innerHTML = calculate;
}

function errorCheck() {
  if (!calculate && calculate !== 0) {
    display.innerHTML = "Math Error";
  } else {
    showResult();
  }
}

function infinityCheck() {
  if (calculate === Infinity || calculate === -Infinity) {
    display.innerHTML = "Math Error";
  } else {
    showResult();
  }
}

function btnvibrate(duration) {
  if (navigator.vibrate) {
    navigator.vibrate(duration);
  }
}
