(function () {
  // Create and show the floating icon
  function addFloatingIcon() {
    const img = document.createElement('img');
    img.src = 'https://i.ibb.co/nNMdfXk1/Tamper-protected.png';
    img.alt = 'Protected Monitor';
    // Style it: fixed bottom-right, 96x96 size (2x), visible above page content
    Object.assign(img.style, {
      position: 'fixed',
      bottom: '10px',
      right: '10px',
      width: '96px',
      height: '96px',
      zIndex: 9999,
      cursor: 'default',
      borderRadius: '6px',
      boxShadow: '0 0 8px rgba(0,0,0,0.3)',
      backgroundColor: 'white',
    });
    document.body.appendChild(img);
  }

  // Grab innerHTML of all <protect> tags
  function getProtectedHTML() {
    return Array.from(document.querySelectorAll('protect')).map(el => el.innerHTML);
  }

  // Main logic
  setTimeout(() => {
    addFloatingIcon();

    const initialProtectedContent = getProtectedHTML();

    setInterval(() => {
      const currentContent = getProtectedHTML();
      const hasChanged = currentContent.length !== initialProtectedContent.length ||
                         currentContent.some((html, i) => html !== initialProtectedContent[i]);

      if (hasChanged) {
        console.warn('Protected content changed. Reloading page...');
        location.reload();
      }
    }, 1000);
  }, 1000);
})();
