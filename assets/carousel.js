(() => {
  const initializeCarousel = () => {
    const grid = document.querySelector('.nutrition-service-grid');
    if (!grid || grid.dataset.carouselInitialized === 'true') return;

    const section = grid.closest('.nutrition-services');
    if (!section) return;

    const cards = Array.from(grid.children);
    if (cards.length < 2) return;

    grid.dataset.carouselInitialized = 'true';

    const wrapper = document.createElement('div');
    wrapper.className = 'nutrition-service-carousel';
    grid.parentNode.insertBefore(wrapper, grid);
    wrapper.appendChild(grid);

    const controls = document.createElement('div');
    controls.className = 'nutrition-carousel-controls';
    controls.innerHTML = [
      '<button class="nutrition-carousel-button" type="button" data-direction="-1" aria-label="Previous services">&larr;</button>',
      '<div class="nutrition-carousel-dots" role="group" aria-label="Choose a service"></div>',
      '<button class="nutrition-carousel-button" type="button" data-direction="1" aria-label="Next services">&rarr;</button>'
    ].join('');
    wrapper.appendChild(controls);

    const dotsContainer = controls.querySelector('.nutrition-carousel-dots');
    const dots = cards.map((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'nutrition-carousel-dot';
      dot.setAttribute('aria-label', `Go to service ${index + 1}`);
      dot.addEventListener('click', () => scrollToCard(index));
      dotsContainer.appendChild(dot);
      return dot;
    });

    const scrollToCard = (index) => {
      const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
      grid.scrollTo({
        left: cards[nextIndex].offsetLeft - grid.offsetLeft,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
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
        const isActive = index === active;
        dot.classList.toggle('is-active', isActive);
        if (isActive) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      controls.querySelector('[data-direction="-1"]').disabled = grid.scrollLeft <= 2;
      controls.querySelector('[data-direction="1"]').disabled =
        grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
    };

    controls.querySelectorAll('[data-direction]').forEach((button) => {
      button.addEventListener('click', () => {
        scrollToCard(getVisibleIndex() + Number(button.dataset.direction));
      });
    });

    grid.addEventListener('scroll', () => {
      window.requestAnimationFrame(updateControls);
    }, { passive: true });

    window.addEventListener('resize', updateControls);
    updateControls();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCarousel, { once: true });
  } else {
    initializeCarousel();
  }
})();

const landingEnhancements = document.createElement('script');
landingEnhancements.type = 'module';
landingEnhancements.src = '/assets/landing-enhancements.js';
document.body.appendChild(landingEnhancements);
