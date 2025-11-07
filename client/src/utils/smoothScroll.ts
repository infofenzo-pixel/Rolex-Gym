export const enableSmoothScroll = () => {
  // Add smooth scroll behavior to all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    const href = anchor.getAttribute('href');
    
    // Skip if href is just '#' or undefined
    if (!href || href === '#') return;

    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        // Calculate the target position with a small offset from top
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
        
        // Smooth scroll to target
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
};
