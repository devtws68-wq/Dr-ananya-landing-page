(() => {
  const grid = document.querySelector('.nutrition-service-grid');
  if (!grid) return;

  const section = grid.closest('.nutrition-services');
  if (!section) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'nutrition-service-carousel';
  grid.parentNode.insertBefore(wrapper, grid);
  wrapper.appendChild(grid);

  const controls = document.createElement('div');
  controls.className = 'nutrition-carousel-controls';
  controls.innerHTML = [
    '<button class="nutrition-carousel-button" type="button" data-direction="-1" aria-label="Previous services">&larr;</button>',
    '<div class="nutrition-carousel-dots" aria-label="Choose a service"></div>',
    '<button class="nutrition-carousel-button" type="button" data-direction="1" aria-label="Next services">&rarr;</button>'
  ].join('');
  wrapper.appendChild(controls);

  const cards = Array.from(grid.children);
  const dotsContainer = controls.querySelector('.nutrition-carousel-dots');
  cards.forEach((card, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'nutrition-carousel-dot';
    dot.setAttribute('aria-label', `Go to service ${index + 1}`);
    dot.addEventListener('click', () => scrollToCard(index));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);
  const scrollToCard = (index) => {
    const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
    grid.scrollTo({
      left: cards[nextIndex].offsetLeft - grid.offsetLeft,
      behavior: 'smooth'
    });
  };

  const getVisibleIndex = () => {
    const left = grid.scrollLeft;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const cardDistance = Math.abs(card.offsetLeft - grid.offsetLeft - left);
      if (cardDistance < distance) {
        distance = cardDistance;
        closest = index;
      }
    });
    return closest;
  };

  const updateControls = () => {
    const active = getVisibleIndex();
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === active);
      dot.setAttribute('aria-current', index === active ? 'true' : 'false');
    });
    controls.querySelector('[data-direction="-1"]').disabled = grid.scrollLeft <= 2;
    controls.querySelector('[data-direction="1"]').disabled =
      grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
  };

  controls.querySelectorAll('[data-direction]').forEach((button) => {
    button.addEventListener('click', () => {
      const active = getVisibleIndex();
      const direction = Number(button.dataset.direction);
      scrollToCard(active + direction);
    });
  });

  grid.addEventListener('scroll', () => {
    window.requestAnimationFrame(updateControls);
  }, { passive: true });

  window.addEventListener('resize', updateControls);
  updateControls();
})();
