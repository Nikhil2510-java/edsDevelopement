export default function decorate(block) {
  const slides = [...block.children];

  // Create track
  const track = document.createElement('div');
  track.className = 'carousel-track';

  slides.forEach((slide) => {
    slide.classList.add('carousel-slide');
    track.append(slide);
  });

  // Controls
  const prev = document.createElement('button');
  prev.className = 'carousel-prev';
  prev.innerHTML = '‹';

  const next = document.createElement('button');
  next.className = 'carousel-next';
  next.innerHTML = '›';

  block.textContent = '';
  block.append(prev, track, next);

  let index = 0;

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  prev.addEventListener('click', () => {
    index = index === 0 ? slides.length - 1 : index - 1;
    update();
  });

  next.addEventListener('click', () => {
    index = index === slides.length - 1 ? 0 : index + 1;
    update();
  });
}
