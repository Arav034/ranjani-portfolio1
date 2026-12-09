document.getElementById('yr').textContent = new Date().getFullYear();

// Load a project video only if its file exists in the videos folder
document.querySelectorAll('.frame video').forEach(v => {
  const src = v.dataset.src;
  fetch(src, { method: 'HEAD' })
    .then(r => { if (r.ok) { v.src = src; v.parentElement.classList.add('has-video'); } })
    .catch(() => {});
});
