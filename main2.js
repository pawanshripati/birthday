// ===============================
// CONFIG
// ===============================
var radius = 240;        // radius of circle
var autoRotate = true;  // auto rotate
var rotateSpeed = -60;  // seconds per 360deg
var imgWidth = 120;
var imgHeight = 170;

// ===============================
// ELEMENTS
// ===============================
var odrag = document.getElementById('drag-container');
var ospin = document.getElementById('spin-container');
var aImg = ospin.getElementsByTagName('img');

// size of spin container
ospin.style.width = imgWidth + "px";
ospin.style.height = imgHeight + "px";

// ground
var ground = document.getElementById('ground');
if (ground) {
  ground.style.width = radius * 3 + "px";
  ground.style.height = radius * 3 + "px";
}

// ===============================
// INIT
// ===============================
setTimeout(init, 1000);

function init(delayTime) {
  for (var i = 0; i < aImg.length; i++) {
    aImg[i].style.transform =
      "rotateY(" + (i * (360 / aImg.length)) + "deg) translateZ(" + radius + "px)";
    aImg[i].style.transition = "transform 1s";
    aImg[i].style.transitionDelay =
      delayTime || (aImg.length - i) / 4 + "s";
  }
}

// ===============================
// ROTATION
// ===============================
var tX = 0, tY = 10;
var desX = 0, desY = 0;

function applyTransform() {
  if (tY > 180) tY = 180;
  if (tY < 0) tY = 0;
  odrag.style.transform =
    "rotateX(" + (-tY) + "deg) rotateY(" + (tX) + "deg)";
}

// auto rotate
if (autoRotate) {
  var animationName = rotateSpeed > 0 ? 'spin' : 'spinRevert';
  ospin.style.animation =
    `${animationName} ${Math.abs(rotateSpeed)}s infinite linear`;
}

// ===============================
// DRAG / TOUCH
// ===============================
document.onpointerdown = function (e) {
  clearInterval(odrag.timer);
  var sX = e.clientX;
  var sY = e.clientY;

  document.onpointermove = function (e) {
    var nX = e.clientX;
    var nY = e.clientY;
    desX = nX - sX;
    desY = nY - sY;
    tX += desX * 0.1;
    tY += desY * 0.1;
    applyTransform();
    sX = nX;
    sY = nY;
  };

  document.onpointerup = function () {
    odrag.timer = setInterval(function () {
      desX *= 0.95;
      desY *= 0.95;
      tX += desX * 0.1;
      tY += desY * 0.1;
      applyTransform();

      if (Math.abs(desX) < 0.5 && Math.abs(desY) < 0.5) {
        clearInterval(odrag.timer);
      }
    }, 17);

    document.onpointermove = null;
    document.onpointerup = null;
  };

  return false;
};

// ===============================
// MOUSE WHEEL ZOOM
// ===============================
document.onmousewheel = function (e) {
  e = e || window.event;
  var d = e.wheelDelta / 20 || -e.detail;
  radius += d;
  if (radius < 120) radius = 120;
  if (radius > 400) radius = 400;
  init(1);
};

// ===============================
// CSS KEYFRAMES
// ===============================
var style = document.createElement("style");
style.innerHTML = `
@keyframes spin {
  from { transform: rotateY(0deg); }
  to   { transform: rotateY(360deg); }
}
@keyframes spinRevert {
  from { transform: rotateY(360deg); }
  to   { transform: rotateY(0deg); }
}
`;
document.head.appendChild(style);
