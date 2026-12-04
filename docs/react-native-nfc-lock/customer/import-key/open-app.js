(() => {
  const token = window.location.hash.slice(1);
  // Keep the encrypted share in the fragment. Never send it to the server
  // or redirect automatically; only a deliberate tap opens the installed app.
  if (token.length > 1024 || !/^[A-Za-z0-9_-]+\.\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) {
    return;
  }
  const button = document.getElementById('open-app');
  button.href = 'lockapp.reallocks.com://import-key/' + token;
  button.hidden = false;
})();
