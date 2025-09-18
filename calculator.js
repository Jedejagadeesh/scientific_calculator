function mawa() {
  let display = document.getElementById("jaa");
  display.innerHTML = "";
  resizeDisplay();
}

function jagga(n) {
  let display = document.getElementById("jaa");
  display.innerHTML += n;
  resizeDisplay();
}

function hlo() {
  let display = document.getElementById("jaa");
  try {
    display.innerHTML = eval(display.innerHTML);
  } catch {
    display.innerHTML = "Error";
  }
  resizeDisplay();
}

function heey() {
  let display = document.getElementById("jaa");
  display.innerHTML = display.innerHTML.slice(0, -1);
  resizeDisplay();
}

/* ✅ auto resize display text */
function resizeDisplay() {
  let display = document.getElementById("jaa");
  if (display.innerHTML.length > 12) {
    display.style.fontSize = "20px";
  } else {
    display.style.fontSize = "29px";
  }
}
