* { box-sizing: border-box; }
:root { --border: #dbdbdb; --muted: #8e8e8e; --blue: #0095f6; }
body { margin: 0; color: #262626; background: #fafafa; font-family: Roboto, Arial, sans-serif; font-size: 14px; }
button, input { font: inherit; }
button { cursor: pointer; }
.sidebar { position: fixed; inset: 0 auto 0 0; width: 245px; padding: 28px 12px 20px 24px; background: #fff; border-right: 1px solid var(--border); display: flex; flex-direction: column; z-index: 5; }
.brand { font-family: "Grand Hotel", cursive; font-size: 37px; color: #111; text-decoration: none; margin: 4px 0 35px 12px; }
.sidebar nav { display: grid; gap: 9px; }
.nav-item { display: flex; align-items: center; gap: 16px; min-height: 48px; padding: 8px 12px; border-radius: 8px; color: #262626; text-decoration: none; font-size: 16px; }
.nav-item:hover { background: #f5f5f5; }
.nav-item span { width: 25px; font-size: 27px; text-align: center; line-height: 1; }
.nav-item.active { font-weight: 700; }
.profile-link img { width: 25px; height: 25px; border-radius: 50%; }
.more { margin-top: auto; }
.main-content { margin-left: 245px; display: flex; justify-content: center; gap: 64px; padding: 32px 24px 60px; }
.feed-column { width: min(100%, 470px); }
.stories { display: flex; gap: 17px; overflow-x: auto; padding: 12px 12px 18px; background: #fff; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 24px; scrollbar-width: none; }
.stories::-webkit-scrollbar { display: none; }
.story { flex: 0 0 58px; text-align: center; min-width: 58px; }
.story-ring { width: 58px; height: 58px; padding: 3px; border-radius: 50%; background: linear-gradient(35deg,#ffd776,#f13b5b,#a12bd5); }
.story-ring img { width: 100%; height: 100%; border: 2px solid white; border-radius: 50%; object-fit: cover; }
.story span { display: block; margin-top: 5px; font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.post { background: #fff; border: 1px solid var(--border); border-radius: 4px; margin-bottom: 24px; overflow: hidden; }
.post-header { height: 60px; padding: 10px 12px; display: flex; align-items: center; gap: 10px; }
.avatar { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; }
.user-info { display: flex; flex-direction: column; gap: 3px; flex: 1; }
.user-info strong { font-size: 13px; }
.user-info small { color: #737373; font-size: 11px; }
.dots { border: 0; background: none; font-weight: bold; letter-spacing: 2px; font-size: 16px; }
.post-image { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block; background: #eee; }
.post-actions { display: flex; align-items: center; justify-content: space-between; padding: 7px 12px 0; }
.icon-button { border: 0; background: transparent; color: #262626; font-size: 27px; padding: 2px 5px; }
.icon-button:hover { color: #777; }
.like-button.liked { color: #ed4956; }
.like-button.liked, .like-button { transition: transform .15s; }
.like-button.liked { transform: scale(1.08); }
.save-button.saved { color: var(--blue); }
.post-details { padding: 4px 13px 12px; }
.likes-count { display: block; margin: 3px 0 8px; }
.post-details p { margin: 0 0 7px; line-height: 1.5; }
.view-comments { border: 0; padding: 0; background: none; color: var(--muted); margin-bottom: 8px; }
.comments-list p { margin: 4px 0; font-size: 13px; }
.comment-form { display: flex; align-items: center; border-top: 1px solid #efefef; padding-top: 10px; }
.comment-form input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; }
.comment-form button, .suggestion button, .my-profile button { border: 0; background: transparent; color: var(--blue); font-weight: 700; }
.suggestions { width: 290px; padding-top: 20px; }
.my-profile, .suggestion { display: flex; align-items: center; gap: 11px; margin-bottom: 18px; }
.my-profile img, .suggestion img { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; }
.my-profile div, .suggestion div { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 0; }
.my-profile small, .suggestion small { color: var(--muted); font-size: 11px; }
.suggestion-title { display: flex; justify-content: space-between; color: var(--muted); margin: 25px 0 17px; }
.suggestion-title a { color: #262626; font-size: 12px; font-weight: 700; text-decoration: none; }
.suggestion img { width: 34px; height: 34px; }
.suggestion strong { font-size: 12px; }
.suggestion button { font-size: 12px; }
.footer-note { color: #c7c7c7; font-size: 11px; line-height: 1.6; margin-top: 28px; }
.mobile-nav { display: none; }
dialog { width: min(90%, 420px); border: 1px solid var(--border); border-radius: 14px; padding: 25px; box-shadow: 0 10px 40px #0002; }
dialog::backdrop { background: #0008; }
dialog h2 { text-align: center; font-size: 18px; margin: 0 0 22px; }
.dialog-close { display: flex; justify-content: flex-end; }
.dialog-close button { border: 0; background: none; font-size: 28px; }
#create-form { display: grid; gap: 12px; }
#create-form input { width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: 8px; }
.publish-new { border: 0; border-radius: 8px; padding: 11px; background: var(--blue); color: white; font-weight: 700; }
@media (max-width: 1100px) { .sidebar { width: 75px; padding: 25px 10px; } .brand { font-size: 0; margin: 8px 0 35px; } .brand::after { content: "◎"; font-family: Arial; font-size: 32px; } .nav-item { justify-content: center; padding: 8px; font-size: 0; } .nav-item span { font-size: 27px; } .nav-item img { width: 27px; height: 27px; } .main-content { margin-left: 75px; } }
@media (max-width: 850px) { .suggestions { display: none; } .main-content { padding-top: 18px; } }
@media (max-width: 600px) { body { background: #fff; } .sidebar { display: none; } .main-content { margin: 0; padding: 0 0 65px; } .feed-column { width: 100%; } .stories { border: 0; border-bottom: 1px solid var(--border); border-radius: 0; margin: 0; padding: 12px 10px 14px; } .post { border: 0; border-bottom: 1px solid var(--border); margin-bottom: 8px; } .post-image { aspect-ratio: 1 / 1; } .mobile-nav { position: fixed; z-index: 10; bottom: 0; left: 0; right: 0; height: 54px; display: flex; align-items: center; justify-content: space-around; background: #fff; border-top: 1px solid var(--border); } .mobile-nav a { color: #111; text-decoration: none; font-size: 27px; } .mobile-nav img { width: 25px; height: 25px; border-radius: 50%; vertical-align: middle; } }
