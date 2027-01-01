// Switches on the service worker, then tells it which files to keep for offline use.
if ('serviceWorker' in navigator) {
  addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('sw.js');
      const ready = await navigator.serviceWorker.ready;
      const used = performance.getEntriesByType('resource').map(item => item.name).filter(url => url.startsWith(location.origin));
      ready.active.postMessage({ type: 'save', urls: [location.href.split('#')[0], ...new Set(used)] });
    } catch (error) { console.warn('Offline mode is not on:', error); }
  });
}
