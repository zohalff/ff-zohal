// ... earlier code ...

// Service worker registration (relative path)
if ('serviceWorker' in navigator) {
  try {
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  } catch(e){}
}