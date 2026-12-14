const images2 = [
  'SculptureImages/MetSculp2A.png',
  'SculptureImages/MetSculp2B.png',
  'SculptureImages/MetSculp2F.png',
  'SculptureImages/MetSculp2S.png',
];

const firstImage2 = 0;
const lastImage2 = images2.length - 1;
let currentImage2 = 0;

// Gallery 2 - Next
const nextBtn2 = document.getElementById('next2');

nextBtn2.addEventListener('click', () => {
  const imageTag = document.getElementById('MetSculp2');
  currentImage2++;
  if (currentImage2 > lastImage2) {
    currentImage2 = 0;
  }
  imageTag.src = images2[currentImage2];
  document.getElementById('info2').innerHTML =
    (currentImage2 + 1) + '/4';
});

// Gallery 2 - Previous
const preBtn2 = document.getElementById('prev2');

preBtn2.addEventListener('click', () => {
  const imageTag = document.getElementById('MetSculp2');

  currentImage2--;

  if (currentImage2 < firstImage2) {
    currentImage2 = lastImage2;
  }

  imageTag.src = images2[currentImage2];

  document.getElementById('info2').innerHTML =
    (currentImage2 + 1) + '/4';
});


// GALLERY 1

const images = [
  'SculptureImages/MetSculp1A.jpg',
  'SculptureImages/MetSculp1B.jpg',
  'SculptureImages/MetSculp1F.jpg',
  'SculptureImages/MetSculp1S.jpg',
];

const firstImage1 = 0;
const lastImage1 = images.length - 1;
let currentImage = 0;

// Gallery 1 - Next
const nextBtn = document.getElementById('next1');

nextBtn.addEventListener('click', () => {
  const imageTag = document.getElementById('MetSculp1');
  currentImage++;
  if (currentImage > lastImage1) {
    currentImage = firstImage1;
  }
  imageTag.src = images[currentImage];
  document.getElementById('info1').innerHTML =
    (currentImage + 1) + '/4';
});

// Gallery 1 - Previous
const preBtn = document.getElementById('prev1');

preBtn.addEventListener('click', () => {
  const imageTag = document.getElementById('MetSculp');
  currentImage--;
  if (currentImage < firstImage1) {
    currentImage = lastImage1;
  }
  imageTag.src = images[currentImage];
  document.getElementById('info1').innerHTML =
    (currentImage + 1) + '/4';
});