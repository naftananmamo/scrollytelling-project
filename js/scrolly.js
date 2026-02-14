const scroller = scrollama();
const steps = document.querySelectorAll(".step");
const images = document.querySelectorAll(".sticky-image-wrapper img");

function handleStepEnter(response) {
  console.log("Entering step:", response.index); 
  const stepIndex = response.index + 1;

  steps.forEach(step => step.classList.remove('is-active'));
  response.element.classList.add('is-active');

  images.forEach(img => {
    if(img.dataset.imgStep == stepIndex) {
      img.classList.add('active');
    } else {
      img.classList.remove('active');
    }
  });
}

function init() {
  console.log("Scrollama initialized"); 
  scroller.setup({
    step: ".step",
    offset: 0.6,
    debug: false 
  })
  .onStepEnter(handleStepEnter);
}


window.addEventListener("DOMContentLoaded", init);
window.addEventListener("resize", scroller.resize);