
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-readmore]");
  if (!link) return;

  e.preventDefault();
  alert("Read more clicked. Hook this up to your blog post route.");
});