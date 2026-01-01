const image = document.getElementById("tilt-image");

image.addEventListener("mousemove", (e) => {
  const rect = image.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = (y - centerY) / 20;
  const rotateY = (x - centerX) / 20;

  image.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
});

image.addEventListener("mouseleave", () => {
  image.style.transform = "rotateX(0deg) rotateY(0deg)";
});
