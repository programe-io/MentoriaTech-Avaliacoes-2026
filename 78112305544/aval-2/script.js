const style = document.createElement('style');
style.textContent = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { min-height: 100vh; background: #f9fafb; color: #111827; font-family: system-ui, sans-serif; padding-bottom: 4rem; transition: background 0.2s, color 0.2s; }
  body.dark { background: #0f172a; color: #f8fafc; }
  header { position: sticky; top: 0; z-index: 10; background: #fff; border-bottom: 1px solid #e5e7eb; }
  body.dark header, body.dark .card, body.dark .bottom-nav { background: #1e293b; border-color: #334155; }
  .container { max-width: 64rem; margin: 0 auto; padding: 0 1rem; }
  .header-inner { height: 4rem; display: flex; align-items: center; justify-content: space-between; }
  .logo { font-size: 1.5rem; font-weight: 700; }
  .btn { background: none; border: none; cursor: pointer; color: inherit; font-size: 1.5rem; }
  .main-grid { display: flex; gap: 2rem; padding-top: 1.5rem; }
  .feed { width: 100%; display: flex; flex-direction: column; gap: 1.5rem; }
  .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 0.5rem; overflow: hidden; }
  .stories { padding: 1rem; display: flex; gap: 1rem; overflow-x: auto; }
  .story { display: flex; flex-direction: column; align-items: center; gap: 0.25rem; flex-shrink: 0; font-size: 0.75rem; }
  .ring { padding: 2px; border-radius: 9999px; background: linear-gradient(45deg, #facc15, #ef4444, #9333ea); }
  .avatar { width: 4rem; height: 4rem; border-radius: 9999px; object-fit: cover; border: 2px solid #fff; display: block; }
  .post-header, .post-footer { padding: 0.75rem 1rem; display: flex; align-items: center; justify-content: space-between; }
  .post-img { width: 100%; height: 24rem; object-fit: cover; display: block; cursor: pointer; }
  .actions { display: flex; gap: 1rem; }
  .liked { color: #ef4444; }
  aside { display: none; width: 33.333%; }
  .sticky-box { position: sticky; top: 6rem; }
  .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; height: 3.5rem; background: #fff; border-top: 1px solid #e5e7eb; display: flex; justify-content: space-around; align-items: center; }
  @media (min-width: 768px) {
    body { padding-bottom: 0; }
    .feed { width: 66.666%; }
    aside { display: block; }
    .bottom-nav { display: none; }
  }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
  const likeBtn = document.querySelector('[data-like]');
  const likeCount = document.querySelector('[data-likes]');
  const postImg = document.querySelector('.post-img');
  const themeBtn = document.querySelector('[data-theme]');
  let likes = 1240;
  let isLiked = false;

  const toggleLike = () => {
    isLiked = !isLiked;
    likes += isLiked ? 1 : -1;
    if (likeBtn) likeBtn.classList.toggle('liked', isLiked);
    if (likeCount) likeCount.textContent = `${likes.toLocaleString('pt-BR')} curtidas`;
  };

  if (likeBtn) likeBtn.addEventListener('click', toggleLike);
  if (postImg) postImg.addEventListener('dblclick', () => !isLiked && toggleLike());
  if (themeBtn) themeBtn.addEventListener('click', () => document.body.classList.toggle('dark'));
});
