let getInput = document.querySelector(".js-search");

function unitNav() {
  if (getInput.value.toUpperCase() === "LENGTH") {
    window.location.href = "lengthconverter.html";
  } else if (getInput.value.toUpperCase() === "CURRENCY") {
    window.location.href = "currency-converter.html";
  } else if (getInput.value.toUpperCase() === "TEMPERATURE") {
    window.location.href = "temperature.html";
  } else if (getInput.value.toUpperCase() === "FREQUENCY") {
    window.location.href = "Frequency.html";
  } else if (getInput.value.toUpperCase() === "VOLUME") {
    window.location.href = "Volume.html";
  } else if (getInput.value.toUpperCase() === "ANGLE") {
    window.location.href = "angle.html";
  } else if (getInput.value.toUpperCase() === "AREA") {
    window.location.href = "Area-converter.html";
  } else if (getInput.value.toUpperCase() === "MASS") {
    window.location.href = "mass.html";
  } else if (getInput.value.toUpperCase() === "ENERGY") {
    window.location.href = "Energy.html";
  } else if (getInput.value.toUpperCase() === "PRESSURE") {
    window.location.href = "pressure.html";
  } else if (getInput.value.toUpperCase() === "TIME") {
    window.location.href = "time.html";
  } else if (getInput.value.toUpperCase() === "DATA") {
    window.location.href = "data.html";
  } else {
    document.querySelector(".js-invalidInput").classList.add("js-showInvalid");
    function closepopup() {
      document
        .querySelector(".js-invalidInput")
        .classList.remove("js-showInvalid");
    }
    setTimeout(closepopup, 2000);
  }
}
