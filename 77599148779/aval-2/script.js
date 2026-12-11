<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RubroFeed JS • Arquitetura Reativa em JavaScript Puro</title>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

  <style>
    /* ==========================================================================
       1. TOKENS & RESET CSS
       ========================================================================== */
    :root {
      --fla-red: #C3281E;
      --fla-red-dark: #9B1C14;
      --fla-red-soft: rgba(195, 40, 30, 0.09);
      --fla-red-border: rgba(195, 40, 30, 0.28);
      --fla-black: #111111;
      --fla-surface-dark: #1A1A1D;

      --bg-page: #F2F4F7;
      --bg-card: #FFFFFF;
      --bg-subtle: #F8FAFC;
      --bg-input: #F1F5F9;

      --text-primary: #111827;
      --text-secondary: #4B5563;
      --text-muted: #6B7280;

      --border-color: #E5E7EB;
      --shadow-sm: 0 1px 3px rgba(17, 17, 17, 0.06);
      --shadow-md: 0 10px 25px rgba(17, 17, 17, 0.08);
      --shadow-red: 0 6px 18px rgba(195, 40, 30, 0.24);

      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-full: 9999px;
      --transition: 0.2s cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-page);
      color: var(--text-primary);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      min-height: 100vh;
    }

    button, input, textarea, select {
      font-family: inherit;
      font-size: inherit;
      color: inherit;
      border: none;
      background: none;
    }

    button {
      cursor: pointer;
    }

    /* ==========================================================================
       2. CABEÇALHO & CONTROLES DE NAVEGAÇÃO
       ========================================================================== */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border-color);
    }

    .topbar__inner {
      max-width: 1080px;
      margin: 0 auto;
      padding: 0.75rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      text-decoration: none;
      color: var(--fla-black);
    }

    .brand__badge {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, var(--fla-red) 0%, var(--fla-black) 100%);
      color: #FFFFFF;
      font-weight: 800;
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: var(--shadow-sm);
    }

    .brand__title {
      font-weight: 800;
      font-size: 1.15rem;
      letter-spacing: -0.03em;
    }

    .brand__title span {
      color: var(--fla-red);
    }

    .search-box {
      flex: 1;
      max-width: 320px;
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-box__input {
      width: 100%;
      background-color: var(--bg-input);
      border: 1px solid transparent;
      border-radius: var(--radius-full);
      padding: 0.5rem 2.25rem 0.5rem 1rem;
      font-size: 0.875rem;
      outline: none;
      transition: all var(--transition);
    }

    .search-box__input:focus {
      background-color: var(--bg-card);
      border-color: var(--fla-red);
      box-shadow: 0 0 0 3px var(--fla-red-soft);
    }

    .search-box__clear {
      position: absolute;
      right: 10px;
      width: 22px;
      height: 22px;
      border-radius: var(--radius-full);
      background-color: #CBD5E1;
      color: #FFFFFF;
      font-size: 0.72rem;
      font-weight: 700;
      display: none;
      align-items: center;
      justify-content: center;
    }

    .search-box__clear.is-visible {
      display: flex;
    }

    .topbar__actions {
      display: flex;
      align-items: center;
      gap: 0.65rem;
    }

    .btn-reset-store {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-secondary);
      padding: 0.45rem 0.85rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--border-color);
      background-color: var(--bg-card);
      transition: all var(--transition);
    }

    .btn-reset-store:hover {
      border-color: var(--fla-red);
      color: var(--fla-red);
    }

    /* ==========================================================================
       3. GRID PRINCIPAL
       ========================================================================== */
    .main-grid {
      max-width: 1080px;
      margin: 0 auto;
      padding: 1.5rem 1.25rem 3.5rem;
      display: grid;
      grid-template-columns: minmax(0, 1.85fr) minmax(280px, 1fr);
      gap: 1.75rem;
      align-items: start;
    }

    .feed-stream {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    /* ==========================================================================
       4. COMPOSITOR DE PUBLICAÇÕES REATIVO
       ========================================================================== */
    .composer {
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 1.25rem;
      box-shadow: var(--shadow-sm);
    }

    .composer__top {
      display: flex;
      gap: 0.9rem;
    }

    .user-avatar {
      width: 42px;
      height: 42px;
      border-radius: var(--radius-full);
      background: linear-gradient(135deg, var(--fla-black) 0%, #374151 100%);
      color: #FFFFFF;
      font-weight: 700;
      font-size: 0.84rem;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      border: 2px solid var(--fla-red);
    }

    .composer__fields {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .composer__textarea {
      width: 100%;
      min-height: 72px;
      resize: vertical;
      font-size: 0.96rem;
      line-height: 1.55;
      outline: none;
      color: var(--text-primary);
    }

    .composer__textarea::placeholder {
      color: var(--text-muted);
    }

    /* Preview dinâmico de hashtags detectadas */
    .hashtag-preview {
      display: none;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem;
      padding: 0.45rem 0.65rem;
      background-color: var(--bg-subtle);
      border-radius: var(--radius-sm);
      border: 1px dashed var(--fla-red-border);
    }

    .hashtag-preview.has-tags {
      display: flex;
    }

    .hashtag-preview__label {
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--text-muted);
    }

    .hashtag-pill {
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--fla-red);
      background-color: var(--fla-red-soft);
      padding: 2px 8px;
      border-radius: var(--radius-full);
    }

    /* Seletor opcional de placar/mídia no compositor */
    .attachment-builder {
      display: none;
      background-color: var(--fla-surface-dark);
      color: #FFFFFF;
      padding: 0.85rem 1rem;
      border-radius: var(--radius-md);
      border-left: 4px solid var(--fla-red);
      gap: 0.75rem;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
    }

    .attachment-builder.is-open {
      display: flex;
    }

    .attachment-builder__group {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .attachment-builder__label {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #FCA5A5;
    }

    .score-input {
      background-color: rgba(255, 255, 255, 0.12);
      color: #FFFFFF;
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: var(--radius-sm);
      padding: 0.3rem 0.55rem;
      font-size: 0.82rem;
      font-weight: 700;
      outline: none;
    }

    .score-input--num {
      width: 48px;
      text-align: center;
    }

    .score-input--team {
      width: 115px;
    }

    .composer__toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border-color);
    }

    .composer__tools {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      flex-wrap: wrap;
    }

    .tool-chip {
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.38rem 0.75rem;
      border-radius: var(--radius-full);
      background-color: var(--bg-input);
      color: var(--text-secondary);
      transition: all var(--transition);
    }

    .tool-chip:hover {
      background-color: var(--fla-red-soft);
      color: var(--fla-red);
    }

    .tool-chip.is-active {
      background-color: var(--fla-black);
      color: #FFFFFF;
    }

    .composer__submit-area {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .char-counter {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
    }

    .char-counter.is-warning {
      color: #D97706;
    }

    .char-counter.is-danger {
      color: var(--fla-red);
    }

    .btn-primary {
      background-color: var(--fla-red);
      color: #FFFFFF;
      font-size: 0.875rem;
      font-weight: 700;
      padding: 0.55rem 1.35rem;
      border-radius: var(--radius-full);
      box-shadow: var(--shadow-red);
      transition: all var(--transition);
    }

    .btn-primary:hover:not(:disabled) {
      background-color: var(--fla-red-dark);
      transform: translateY(-1px);
    }

    .btn-primary:disabled {
      opacity: 0.45;
      cursor: not-allowed;
      box-shadow: none;
    }

    /* ==========================================================================
       5. BARRA DE FILTROS E ORDENAÇÃO DO FEED
       ========================================================================== */
    .feed-controls {
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 0.65rem 0.9rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-wrap: wrap;
      box-shadow: var(--shadow-sm);
    }

    .filter-tabs {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      flex-wrap: wrap;
    }

    .filter-tab {
      padding: 0.42rem 0.95rem;
      border-radius: var(--radius-full);
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      transition: all var(--transition);
    }

    .filter-tab:hover {
      background-color: var(--bg-input);
      color: var(--fla-black);
    }

    .filter-tab.is-active {
      background-color: var(--fla-black);
      color: #FFFFFF;
    }

    .filter-tab__count {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: var(--radius-full);
      background-color: rgba(255, 255, 255, 0.18);
    }

    .filter-tab:not(.is-active) .filter-tab__count {
      background-color: var(--bg-input);
      color: var(--text-primary);
    }

    .sort-control {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .sort-select {
      background-color: var(--bg-input);
      color: var(--text-primary);
      font-weight: 600;
      font-size: 0.8rem;
      padding: 0.38rem 0.75rem;
      border-radius: var(--radius-full);
      outline: none;
      cursor: pointer;
    }

    /* ==========================================================================
       6. CARDS DE PUBLICAÇÃO & BANNER / PLACAR DO FLAMENGO
       ========================================================================== */
    @keyframes cardEnter {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .post-card {
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 1.35rem;
      box-shadow: var(--shadow-sm);
      animation: cardEnter 0.28s ease forwards;
      transition: box-shadow var(--transition);
    }

    .post-card:hover {
      box-shadow: var(--shadow-md);
    }

    .post-card--official {
      border: 1.5px solid var(--fla-red-border);
      background: linear-gradient(180deg, rgba(195, 40, 30, 0.04) 0%, #FFFFFF 32%);
    }

    .official-pin {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background-color: var(--fla-black);
      color: #FFFFFF;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 0.28rem 0.75rem;
      border-radius: var(--radius-full);
      margin-bottom: 0.9rem;
    }

    .official-pin__dot {
      width: 7px;
      height: 7px;
      border-radius: var(--radius-full);
      background-color: var(--fla-red);
    }

    .post-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .post-author {
      display: flex;
      align-items: center;
      gap: 0.8rem;
    }

    /* Escudo Rubro-Negro em CSS */
    .crest-flamengo {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-full);
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
      border: 2px solid var(--fla-red);
      background: repeating-linear-gradient(
        180deg,
        var(--fla-black) 0px,
        var(--fla-black) 7px,
        var(--fla-red) 7px,
        var(--fla-red) 14px
      );
      box-shadow: 0 3px 10px rgba(195, 40, 30, 0.25);
    }

    .crest-flamengo__box {
      position: absolute;
      top: 0;
      left: 0;
      width: 54%;
      height: 54%;
      background-color: var(--fla-red);
      border-bottom-right-radius: 6px;
      color: #FFFFFF;
      font-size: 0.62rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .avatar-circle {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-full);
      background-color: var(--fla-surface-dark);
      color: #FFFFFF;
      font-size: 0.84rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .author-meta__top {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }

    .author-meta__name {
      font-weight: 700;
      font-size: 0.98rem;
      color: var(--text-primary);
    }

    .verified-icon {
      width: 17px;
      height: 17px;
      border-radius: var(--radius-full);
      background-color: var(--fla-red);
      color: #FFFFFF;
      font-size: 0.65rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .author-meta__sub {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .post-header__tools {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .icon-btn {
      width: 34px;
      height: 34px;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      transition: all var(--transition);
    }

    .icon-btn:hover {
      background-color: var(--bg-input);
      color: var(--fla-black);
    }

    .icon-btn.is-saved {
      background-color: var(--fla-red-soft);
      color: var(--fla-red);
    }

    .icon-btn--delete:hover {
      background-color: #FEE2E2;
      color: #DC2626;
    }

    .post-body {
      margin-top: 0.95rem;
      font-size: 0.95rem;
      line-height: 1.62;
      color: var(--text-primary);
      white-space: pre-line;
      word-break: break-word;
    }

    .inline-hashtag {
      color: var(--fla-red);
      font-weight: 600;
      cursor: pointer;
    }

    .inline-hashtag:hover {
      text-decoration: underline;
    }

    /* Card de Placar & Banner do Maracanã */
    .match-banner {
      margin-top: 1rem;
      border-radius: var(--radius-md);
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 0%, rgba(195, 40, 30, 0.42), transparent 65%),
        linear-gradient(155deg, #0D0D0F 0%, #260806 55%, #6E130D 100%);
      color: #FFFFFF;
      padding: 1.25rem;
      border: 1px solid rgba(195, 40, 30, 0.35);
      position: relative;
    }

    .match-banner::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: linear-gradient(90deg, var(--fla-red) 50%, var(--fla-black) 50%);
    }

    .match-banner__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #FCA5A5;
      margin-bottom: 0.9rem;
    }

    .match-banner__live-pill {
      background-color: var(--fla-red);
      color: #FFFFFF;
      padding: 2px 8px;
      border-radius: var(--radius-full);
      font-size: 0.68rem;
    }

    .scoreboard-row {
      display: flex;
      align-items: center;
      justify-content: space-around;
      gap: 0.75rem;
      background-color: rgba(17, 17, 17, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: var(--radius-md);
      padding: 0.9rem 0.75rem;
    }

    .team-block {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.3rem;
      min-width: 90px;
    }

    .team-block__badge {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .team-block__badge--fla {
      background: repeating-linear-gradient(180deg, #111 0 6px, #C3281E 6px 12px);
      border: 2px solid #FFFFFF;
      color: #FFFFFF;
    }

    .team-block__badge--opp {
      background-color: #334155;
      color: #F8FAFC;
      border: 2px solid rgba(255, 255, 255, 0.35);
    }

    .team-block__name {
      font-size: 0.85rem;
      font-weight: 700;
    }

    .score-digits {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      font-size: 1.85rem;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
    }

    .score-digits__sep {
      font-size: 1rem;
      color: #9CA3AF;
    }

    .match-banner__footer {
      margin-top: 0.85rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
      font-size: 0.78rem;
      color: #E5E7EB;
    }

    .btn-cheer {
      background-color: rgba(255, 255, 255, 0.14);
      color: #FFFFFF;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.35rem 0.8rem;
      border-radius: var(--radius-full);
      border: 1px solid rgba(255, 255, 255, 0.25);
      transition: all var(--transition);
    }

    .btn-cheer:hover {
      background-color: var(--fla-red);
      border-color: var(--fla-red);
    }

    /* Barra de Ações do Post */
    .post-footer {
      margin-top: 1.1rem;
      padding-top: 0.8rem;
      border-top: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .action-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.45rem 0.85rem;
      border-radius: var(--radius-full);
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--text-secondary);
      transition: all var(--transition);
    }

    .action-pill:hover {
      background-color: var(--bg-input);
      color: var(--fla-black);
    }

    .action-pill.is-liked {
      background-color: var(--fla-red-soft);
      color: var(--fla-red);
    }

    /* Gaveta de Comentários */
    .comments-drawer {
      margin-top: 0.9rem;
      padding-top: 0.9rem;
      border-top: 1px solid var(--border-color);
      display: none;
      flex-direction: column;
      gap: 0.75rem;
    }

    .comments-drawer.is-open {
      display: flex;
    }

    .comments-list {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .comment-card {
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 0.65rem 0.85rem;
    }

    .comment-card__meta {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      margin-bottom: 0.2rem;
    }

    .comment-card__author {
      font-size: 0.8rem;
      font-weight: 700;
    }

    .comment-card__handle {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .comment-card__text {
      font-size: 0.85rem;
      color: var(--text-secondary);
      word-break: break-word;
    }

    .comment-form {
      display: flex;
      gap: 0.5rem;
    }

    .comment-form__input {
      flex: 1;
      background-color: var(--bg-input);
      border: 1px solid transparent;
      border-radius: var(--radius-full);
      padding: 0.5rem 0.95rem;
      font-size: 0.85rem;
      outline: none;
      transition: all var(--transition);
    }

    .comment-form__input:focus {
      background-color: var(--bg-card);
      border-color: var(--fla-red);
    }

    .comment-form__btn {
      background-color: var(--fla-black);
      color: #FFFFFF;
      font-size: 0.8rem;
      font-weight: 700;
      padding: 0.5rem 1rem;
      border-radius: var(--radius-full);
      transition: background-color var(--transition);
    }

    .comment-form__btn:hover {
      background-color: var(--fla-red);
    }

    /* ==========================================================================
       7. SIDEBAR & WIDGETS REATIVOS
       ========================================================================== */
    .sidebar {
      position: sticky;
      top: 84px;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .widget {
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 1.25rem;
      box-shadow: var(--shadow-sm);
    }

    .widget__title {
      font-size: 0.95rem;
      font-weight: 800;
      margin-bottom: 0.9rem;
      color: var(--fla-black);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
      text-align: center;
    }

    .stat-box {
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 0.65rem 0.4rem;
    }

    .stat-box__val {
      display: block;
      font-size: 1.05rem;
      font-weight: 800;
      color: var(--fla-red);
    }

    .stat-box__lbl {
      font-size: 0.7rem;
      font-weight: 600;
      color: var(--text-muted);
    }

    .trending-tags {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .trend-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.6rem 0.8rem;
      border-radius: var(--radius-md);
      background-color: var(--bg-subtle);
      border: 1px solid transparent;
      text-align: left;
      transition: all var(--transition);
    }

    .trend-btn:hover {
      border-color: var(--fla-red-border);
      background-color: var(--fla-red-soft);
    }

    .trend-btn__tag {
      font-size: 0.86rem;
      font-weight: 700;
      color: var(--fla-red);
    }

    .trend-btn__count {
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--text-muted);
    }

    /* Estado Vazio & Toast */
    .empty-box {
      display: none;
      background-color: var(--bg-card);
      border: 1px dashed var(--border-color);
      border-radius: var(--radius-lg);
      padding: 2.5rem 1.5rem;
      text-align: center;
    }

    .empty-box.is-visible {
      display: block;
    }

    .empty-box__title {
      font-weight: 700;
      font-size: 1rem;
      margin-bottom: 0.35rem;
    }

    .empty-box__text {
      font-size: 0.86rem;
      color: var(--text-muted);
    }

    .toast-banner {
      position: fixed;
      bottom: 22px;
      right: 22px;
      z-index: 200;
      background-color: var(--fla-black);
      color: #FFFFFF;
      padding: 0.75rem 1.15rem;
      border-radius: var(--radius-md);
      font-size: 0.84rem;
      font-weight: 600;
      border-left: 4px solid var(--fla-red);
      box-shadow: var(--shadow-md);
      opacity: 0;
      transform: translateY(14px);
      pointer-events: none;
      transition: all var(--transition);
    }

    .toast-banner.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* ==========================================================================
       8. RESPONSIVIDADE
       ========================================================================== */
    @media (max-width: 860px) {
      .main-grid {
        grid-template-columns: 1fr;
      }

      .sidebar {
        position: static;
      }
    }

    @media (max-width: 560px) {
      .search-box {
        order: 3;
        max-width: 100%;
        flex-basis: 100%;
      }

      .post-card {
        padding: 1.05rem;
      }

      .action-pill__label {
        display: none;
      }
    }
  </style>
</head>
<body>

  <!-- Cabeçalho -->
  <header class="topbar">
    <div class="topbar__inner">
      <a href="#" class="brand" id="brand-home">
        <div class="brand__badge">JS</div>
        <span class="brand__title">Rubro<span>Feed</span></span>
      </a>

      <div class="search-box">
        <input
          type="search"
          id="search-input"
          class="search-box__input"
          placeholder="Buscar posts, @arroba ou #hashtag..."
          aria-label="Buscar publicações"
        />
        <button type="button" id="search-clear" class="search-box__clear" title="Limpar busca">✕</button>
      </div>

      <div class="topbar__actions">
        <button type="button" id="reset-storage-btn" class="btn-reset-store" title="Restaurar dados iniciais">
          Restaurar Feed
        </button>
      </div>
    </div>
  </header>

  <!-- Grid Principal -->
  <main class="main-grid">
    <section class="feed-stream" aria-label="Linha do tempo">

      <!-- Compositor Reativo -->
      <article class="composer">
        <div class="composer__top">
          <div class="user-avatar" aria-hidden="true">VC</div>
          <form class="composer__fields" id="composer-form">
            <textarea
              id="composer-textarea"
              class="composer__textarea"
              placeholder="O que a Nação está comentando agora? Use #hashtags..."
              maxlength="280"
            ></textarea>

            <!-- Preview em tempo real das hashtags detectadas via Regex -->
            <div class="hashtag-preview" id="hashtag-preview">
              <span class="hashtag-preview__label">Tags detectadas:</span>
              <div id="hashtag-preview-list"></div>
            </div>

            <!-- Construtor opcional de placar -->
            <div class="attachment-builder" id="attachment-builder">
              <div class="attachment-builder__group">
                <span class="attachment-builder__label">Placar:</span>
                <input type="text" id="score-home-name" class="score-input score-input--team" value="Flamengo" maxlength="16" aria-label="Time mandante" />
                <input type="number" id="score-home-goals" class="score-input score-input--num" value="3" min="0" max="99" aria-label="Gols mandante" />
                <span>×</span>
                <input type="number" id="score-away-goals" class="score-input score-input--num" value="0" min="0" max="99" aria-label="Gols visitante" />
                <input type="text" id="score-away-name" class="score-input score-input--team" value="Adversário" maxlength="16" aria-label="Time visitante" />
              </div>
              <input type="text" id="score-stadium" class="score-input" value="Maracanã • Público: 64.890" maxlength="36" aria-label="Estádio e público" />
            </div>

            <div class="composer__toolbar">
              <div class="composer__tools">
                <button type="button" class="tool-chip" data-insert="#CRF">+ #CRF</button>
                <button type="button" class="tool-chip" data-insert="#VamosFlamengo">+ #VamosFlamengo</button>
                <button type="button" class="tool-chip" id="toggle-score-btn">⚽ Anexar Placar</button>
              </div>

              <div class="composer__submit-area">
                <span class="char-counter" id="char-counter">280</span>
                <button type="submit" class="btn-primary" id="publish-btn" disabled>Publicar</button>
              </div>
            </div>
          </form>
        </div>
      </article>

      <!-- Barra de Abas e Ordenação -->
      <nav class="feed-controls" aria-label="Filtros e ordenação">
        <div class="filter-tabs" id="filter-tabs">
          <button type="button" class="filter-tab is-active" data-filter="all">
            Todos <span class="filter-tab__count" id="count-all">0</span>
          </button>
          <button type="button" class="filter-tab" data-filter="official">
            Oficial CRF <span class="filter-tab__count" id="count-official">0</span>
          </button>
          <button type="button" class="filter-tab" data-filter="saved">
            Salvos <span class="filter-tab__count" id="count-saved">0</span>
          </button>
        </div>

        <div class="sort-control">
          <label for="sort-select">Ordenar:</label>
          <select id="sort-select" class="sort-select">
            <option value="recent">Mais recentes</option>
            <option value="popular">Mais curtidos</option>
            <option value="discussed">Mais comentados</option>
          </select>
        </div>
      </nav>

      <!-- Contêiner onde o DOMEngine monta os nós com DocumentFragment -->
      <div id="feed-container" class="feed-stream"></div>

      <!-- Estado Vazio -->
      <div id="empty-state" class="empty-box">
        <h2 class="empty-box__title">Nenhuma publicação encontrada</h2>
        <p class="empty-box__text">Tente limpar o filtro de busca ou alterne entre as abas acima.</p>
      </div>
    </section>

    <!-- Barra Lateral -->
    <aside class="sidebar" aria-label="Estatísticas e tendências">
      <div class="widget">
        <h2 class="widget__title">Métricas da Nação (Reativo)</h2>
        <div class="stats-grid">
          <div class="stat-box">
            <span class="stat-box__val" id="stat-posts">0</span>
            <span class="stat-box__lbl">Posts</span>
          </div>
          <div class="stat-box">
            <span class="stat-box__val" id="stat-likes">0</span>
            <span class="stat-box__lbl">Curtidas</span>
          </div>
          <div class="stat-box">
            <span class="stat-box__val" id="stat-comments">0</span>
            <span class="stat-box__lbl">Comentários</span>
          </div>
        </div>
      </div>

      <div class="widget">
        <h2 class="widget__title">Assuntos em Alta</h2>
        <div class="trending-tags" id="trending-container"></div>
      </div>
    </aside>
  </main>

  <div id="toast" class="toast-banner" role="status" aria-live="polite"></div>

  <script>
    /**
     * ==========================================================================
     * MÓDULO 1: DADOS INICIAIS & UTILITÁRIOS PUROS (ES6+)
     * ==========================================================================
     */
    const STORAGE_KEY = 'rubrofeed_js_state_v1';

    const INITIAL_POSTS = [
      {
        id: 'post-flamengo-official',
        pinned: true,
        isOfficial: true,
        authorName: 'Flamengo',
        handle: '@Flamengo',
        initials: 'CRF',
        createdAt: Date.now() - 1000 * 60 * 14,
        content: 'FIM DE JOGO NO TEMPLO SAGRADO! 🔴⚫\nCom atuação dominante e o canto ensurdecedor de mais de 65 mil rubro-negros no Maracanã, o Mengão vence com autoridade e segue firme na liderança! Isso aqui é Flamengo!\n\n#CRF #VamosFlamengo #Maracanã #NaçãoRubroNegra',
        matchCard: {
          competition: 'Campeonato Brasileiro • Rodada 34',
          status: 'ENCERRADO',
          homeTeam: 'Flamengo',
          homeAbbr: 'FLA',
          homeGoals: 3,
          awayTeam: 'Adversário',
          awayAbbr: 'ADV',
          awayGoals: 0,
          venue: 'Maracanã • Público: 65.814 presentes',
          cheers: 1420
        },
        likes: 62480,
        liked: false,
        saved: false,
        commentsOpen: false,
        comments: [
          {
            id: 'c-1',
            author: 'Lucas Andrade',
            handle: '@lucas_crf',
            text: 'Que exibição de gala no Maracanã! O time pressionou os 90 minutos!'
          },
          {
            id: 'c-2',
            author: 'Mariana Souza',
            handle: '@marirubronegra',
            text: 'Atmosfera arrepiante nas arquibancadas! Isso aqui é Flamengo! 🔴⚫'
          }
        ]
      },
      {
        id: 'post-torcedor-1',
        pinned: false,
        isOfficial: false,
        authorName: 'Gabriel Martins',
        handle: '@gmartins_fla',
        initials: 'GM',
        createdAt: Date.now() - 1000 * 60 * 52,
        content: 'Saindo agora do Setor Norte do Maracanã! A festa da Nação antes da bola rolar com o mosaico rubro-negro foi histórica. Não existe nada igual no futebol mundial! 🏟️🔥 #Maracanã #NaçãoRubroNegra',
        matchCard: null,
        likes: 514,
        liked: false,
        saved: false,
        commentsOpen: false,
        comments: [
          {
            id: 'c-3',
            author: 'Pedro Lima',
            handle: '@pedrolima_rj',
            text: 'Setor Norte nunca falha! Que noite!'
          }
        ]
      },
      {
        id: 'post-torcedor-2',
        pinned: false,
        isOfficial: false,
        authorName: 'Análise Rubro-Negra',
        handle: '@analisecrf',
        initials: 'AR',
        createdAt: Date.now() - 1000 * 60 * 135,
        content: '📊 Números da vitória do Mengão:\n• 66% de posse de bola\n• 21 finalizações (10 no alvo)\n• 92% de acerto nos passes no terço final\n\nIntensidade e controle absoluto do início ao fim. #CRF #VamosFlamengo',
        matchCard: null,
        likes: 1890,
        liked: false,
        saved: false,
        commentsOpen: false,
        comments: []
      }
    ];

    const Utils = {
      formatCompactNumber(num) {
        if (num >= 1000) {
          return `${(num / 1000).toFixed(1).replace('.', ',')} mil`;
        }
        return String(num);
      },

      formatRelativeTime(timestamp) {
        const diffMinutes = Math.max(1, Math.floor((Date.now() - timestamp) / 60000));
        if (diffMinutes < 60) return `${diffMinutes} min`;
        const diffHours = Math.floor(diffMinutes / 60);
        if (diffHours < 24) return `${diffHours} h`;
        return `${Math.floor(diffHours / 24)} d`;
      },

      extractHashtags(text) {
        const matches = text.match(/#[a-zA-Z0-9_À-ÿ]+/g) || [];
        return [...new Set(matches)];
      },

      cloneInitialPosts() {
        return JSON.parse(JSON.stringify(INITIAL_POSTS));
      }
    };

    /**
     * ==========================================================================
     * MÓDULO 2: GERENCIADOR DE ESTADO REATIVO (OBSERVER PATTERN) + LOCALSTORAGE
     * ==========================================================================
     */
    class FeedStore {
      constructor() {
        this.listeners = new Set();
        this.state = this.loadFromStorage();
      }

      loadFromStorage() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.posts) && parsed.posts.length > 0) {
              return {
                posts: parsed.posts,
                filter: parsed.filter || 'all',
                sortBy: parsed.sortBy || 'recent',
                searchQuery: ''
              };
            }
          }
        } catch (err) {
          console.warn('Falha ao ler localStorage, usando estado padrão.', err);
        }
        return {
          posts: Utils.cloneInitialPosts(),
          filter: 'all',
          sortBy: 'recent',
          searchQuery: ''
        };
      }

      persist() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            posts: this.state.posts,
            filter: this.state.filter,
            sortBy: this.state.sortBy
          }));
        } catch (err) {
          console.warn('Não foi possível persistir no localStorage.', err);
        }
      }

      subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
      }

      notify() {
        this.persist();
        this.listeners.forEach((fn) => fn(this.state));
      }

      // Seletores derivados
      getVisiblePosts() {
        const query = this.state.searchQuery.trim().toLowerCase();

        const filtered = this.state.posts.filter((post) => {
          if (this.state.filter === 'official' && !post.isOfficial) return false;
          if (this.state.filter === 'saved' && !post.saved) return false;

          if (query) {
            const matchAuthor = post.authorName.toLowerCase().includes(query);
            const matchHandle = post.handle.toLowerCase().includes(query);
            const matchContent = post.content.toLowerCase().includes(query);
            return matchAuthor || matchHandle || matchContent;
          }
          return true;
        });

        return [...filtered].sort((a, b) => {
          if (this.state.sortBy === 'popular') return b.likes - a.likes;
          if (this.state.sortBy === 'discussed') return b.comments.length - a.comments.length;
          if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
          return b.createdAt - a.createdAt;
        });
      }

      // Ações de mutação de estado
      addPost({ content, matchCard }) {
        const newPost = {
          id: `post-${Date.now()}`,
          pinned: false,
          isOfficial: false,
          authorName: 'Você (Nação CRF)',
          handle: '@torcedor_crf',
          initials: 'VC',
          createdAt: Date.now(),
          content,
          matchCard,
          likes: 1,
          liked: true,
          saved: false,
          commentsOpen: false,
          comments: []
        };
        this.state.posts.unshift(newPost);
        this.state.filter = 'all';
        this.notify();
      }

      deletePost(postId) {
        this.state.posts = this.state.posts.filter((p) => p.id !== postId);
        this.notify();
      }

      toggleLike(postId) {
        const post = this.state.posts.find((p) => p.id === postId);
        if (!post) return;
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        this.notify();
      }

      toggleSave(postId) {
        const post = this.state.posts.find((p) => p.id === postId);
        if (!post) return false;
        post.saved = !post.saved;
        this.notify();
        return post.saved;
      }

      toggleCommentsDrawer(postId) {
        const post = this.state.posts.find((p) => p.id === postId);
        if (!post) return;
        post.commentsOpen = !post.commentsOpen;
        this.notify();
      }

      addComment(postId, text) {
        const post = this.state.posts.find((p) => p.id === postId);
        if (!post) return;
        post.comments.push({
          id: `c-${Date.now()}`,
          author: 'Você',
          handle: '@torcedor_crf',
          text
        });
        post.commentsOpen = true;
        this.notify();
      }

      cheerMatch(postId) {
        const post = this.state.posts.find((p) => p.id === postId);
        if (!post || !post.matchCard) return;
        post.matchCard.cheers += 1;
        this.notify();
      }

      setFilter(filter) {
        this.state.filter = filter;
        this.notify();
      }

      setSortBy(sortBy) {
        this.state.sortBy = sortBy;
        this.notify();
      }

      setSearchQuery(query) {
        this.state.searchQuery = query;
        this.notify();
      }

      resetAll() {
        localStorage.removeItem(STORAGE_KEY);
        this.state = {
          posts: Utils.cloneInitialPosts(),
          filter: 'all',
          sortBy: 'recent',
          searchQuery: ''
        };
        this.notify();
      }
    }

    /**
     * ==========================================================================
     * MÓDULO 3: CONSTRUTOR SEGURO DE DOM (createElement + DocumentFragment)
     * Zero uso de innerHTML para prevenir XSS e garantir controle total dos nós.
     * ==========================================================================
     */
    class DOMBuilder {
      static el(tag, className = '', textContent = null) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (textContent !== null) node.textContent = textContent;
        return node;
      }

      // Renderiza texto seguro transformando #hashtags em spans clicáveis
      static buildRichTextNode(text, onHashtagClick) {
        const container = this.el('p', 'post-body');
        const regex = /(#[a-zA-Z0-9_À-ÿ]+)/g;
        const parts = text.split(regex);

        parts.forEach((part) => {
          if (!part) return;
          if (part.startsWith('#')) {
            const tagSpan = this.el('span', 'inline-hashtag', part);
            tagSpan.title = `Filtrar por ${part}`;
            tagSpan.addEventListener('click', () => onHashtagClick(part));
            container.appendChild(tagSpan);
          } else {
            container.appendChild(document.createTextNode(part));
          }
        });

        return container;
      }

      // Constrói o card de placar interativo do Maracanã
      static buildMatchBanner(post, onCheer) {
        const card = post.matchCard;
        const banner = this.el('div', 'match-banner');

        const header = this.el('div', 'match-banner__header');
        header.appendChild(this.el('span', '', card.competition));
        header.appendChild(this.el('span', 'match-banner__live-pill', card.status));

        const scoreboard = this.el('div', 'scoreboard-row');

        // Time Mandante
        const homeBlock = this.el('div', 'team-block');
        const isHomeFla = card.homeTeam.toLowerCase().includes('flamengo');
        homeBlock.appendChild(
          this.el('div', `team-block__badge ${isHomeFla ? 'team-block__badge--fla' : 'team-block__badge--opp'}`, card.homeAbbr)
        );
        homeBlock.appendChild(this.el('span', 'team-block__name', card.homeTeam));

        // Dígitos do Placar
        const digits = this.el('div', 'score-digits');
        digits.appendChild(this.el('span', '', String(card.homeGoals)));
        digits.appendChild(this.el('span', 'score-digits__sep', '×'));
        digits.appendChild(this.el('span', '', String(card.awayGoals)));

        // Time Visitante
        const awayBlock = this.el('div', 'team-block');
        const isAwayFla = card.awayTeam.toLowerCase().includes('flamengo');
        awayBlock.appendChild(
          this.el('div', `team-block__badge ${isAwayFla ? 'team-block__badge--fla' : 'team-block__badge--opp'}`, card.awayAbbr)
        );
        awayBlock.appendChild(this.el('span', 'team-block__name', card.awayTeam));

        scoreboard.append(homeBlock, digits, awayBlock);

        // Rodapé do banner com botão de aplaudir/torcer
        const footer = this.el('div', 'match-banner__footer');
        footer.appendChild(this.el('span', '', card.venue));

        const cheerBtn = this.el(
          'button',
          'btn-cheer',
          `🔥 Aplaudir (${Utils.formatCompactNumber(card.cheers)})`
        );
        cheerBtn.type = 'button';
        cheerBtn.addEventListener('click', () => onCheer(post.id));
        footer.appendChild(cheerBtn);

        banner.append(header, scoreboard, footer);
        return banner;
      }

      // Constrói o card completo de uma postagem
      static buildPostCard(post, handlers) {
        const article = this.el('article', `post-card ${post.isOfficial ? 'post-card--official' : ''}`);

        if (post.pinned) {
          const pin = this.el('div', 'official-pin');
          pin.appendChild(this.el('span', 'official-pin__dot'));
          pin.appendChild(this.el('span', '', 'Publicação Oficial em Destaque'));
          article.appendChild(pin);
        }

        // Cabeçalho do autor
        const header = this.el('header', 'post-header');
        const authorGroup = this.el('div', 'post-author');

        if (post.isOfficial) {
          const crest = this.el('div', 'crest-flamengo');
          crest.setAttribute('aria-label', 'Escudo do Flamengo');
          crest.appendChild(this.el('div', 'crest-flamengo__box', 'CRF'));
          authorGroup.appendChild(crest);
        } else {
          authorGroup.appendChild(this.el('div', 'avatar-circle', post.initials));
        }

        const meta = this.el('div', 'author-meta');
        const topRow = this.el('div', 'author-meta__top');
        topRow.appendChild(this.el('h2', 'author-meta__name', post.authorName));

        if (post.isOfficial) {
          const badge = this.el('span', 'verified-icon', '✓');
          badge.title = 'Conta Oficial Verificada';
          topRow.appendChild(badge);
        }

        const subRow = this.el(
          'div',
          'author-meta__sub',
          `${post.handle} • ${Utils.formatRelativeTime(post.createdAt)}`
        );

        meta.append(topRow, subRow);
        authorGroup.appendChild(meta);

        // Ferramentas do canto direito (Salvar + Excluir se for do usuário)
        const headerTools = this.el('div', 'post-header__tools');

        const saveBtn = this.el('button', `icon-btn ${post.saved ? 'is-saved' : ''}`, post.saved ? '★' : '☆');
        saveBtn.type = 'button';
        saveBtn.title = post.saved ? 'Remover dos salvos' : 'Salvar publicação';
        saveBtn.addEventListener('click', () => handlers.onSave(post.id));
        headerTools.appendChild(saveBtn);

        if (!post.isOfficial && post.handle === '@torcedor_crf') {
          const delBtn = this.el('button', 'icon-btn icon-btn--delete', '🗑');
          delBtn.type = 'button';
          delBtn.title = 'Excluir minha publicação';
          delBtn.addEventListener('click', () => handlers.onDelete(post.id));
          headerTools.appendChild(delBtn);
        }

        header.append(authorGroup, headerTools);
        article.appendChild(header);

        // Texto rico
        article.appendChild(this.buildRichTextNode(post.content, handlers.onHashtagClick));

        // Banner/Placar opcional
        if (post.matchCard) {
          article.appendChild(this.buildMatchBanner(post, handlers.onCheer));
        }

        // Barra inferior de interações
        const footer = this.el('footer', 'post-footer');

        const likeBtn = this.el('button', `action-pill ${post.liked ? 'is-liked' : ''}`);
        likeBtn.type = 'button';
        likeBtn.appendChild(this.el('span', '', post.liked ? '♥' : '♡'));
        likeBtn.appendChild(this.el('span', '', Utils.formatCompactNumber(post.likes)));
        likeBtn.addEventListener('click', () => handlers.onLike(post.id));

        const commentBtn = this.el('button', 'action-pill');
        commentBtn.type = 'button';
        commentBtn.appendChild(this.el('span', '', '💬'));
        commentBtn.appendChild(this.el('span', '', String(post.comments.length)));
        commentBtn.appendChild(this.el('span', 'action-pill__label', 'comentários'));
        commentBtn.addEventListener('click', () => handlers.onToggleComments(post.id));

        const shareBtn = this.el('button', 'action-pill');
        shareBtn.type = 'button';
        shareBtn.appendChild(this.el('span', '', '↗'));
        shareBtn.appendChild(this.el('span', 'action-pill__label', 'Compartilhar'));
        shareBtn.addEventListener('click', () => handlers.onShare(post.handle));

        footer.append(likeBtn, commentBtn, shareBtn);
        article.appendChild(footer);

        // Gaveta de comentários
        const drawer = this.el('div', `comments-drawer ${post.commentsOpen ? 'is-open' : ''}`);
        const commentsList = this.el('div', 'comments-list');

        if (post.comments.length === 0) {
          commentsList.appendChild(
            this.el('p', 'comment-card__handle', 'Nenhum comentário ainda. Participe da resenha!')
          );
        } else {
          post.comments.forEach((c) => {
            const cCard = this.el('div', 'comment-card');
            const cMeta = this.el('div', 'comment-card__meta');
            cMeta.appendChild(this.el('span', 'comment-card__author', c.author));
            cMeta.appendChild(this.el('span', 'comment-card__handle', c.handle));
            cCard.appendChild(cMeta);
            cCard.appendChild(this.el('p', 'comment-card__text', c.text));
            commentsList.appendChild(cCard);
          });
        }

        const commentForm = this.el('form', 'comment-form');
        const commentInput = this.el('input', 'comment-form__input');
        commentInput.type = 'text';
        commentInput.placeholder = 'Escreva um comentário...';
        commentInput.maxLength = 180;
        commentInput.required = true;

        const commentSubmit = this.el('button', 'comment-form__btn', 'Enviar');
        commentSubmit.type = 'submit';

        commentForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const val = commentInput.value.trim();
          if (!val) return;
          handlers.onAddComment(post.id, val);
        });

        commentForm.append(commentInput, commentSubmit);
        drawer.append(commentsList, commentForm);
        article.appendChild(drawer);

        return article;
      }
    }

    /**
     * ==========================================================================
     * MÓDULO 4: CONTROLADOR DA APLICAÇÃO & BINDINGS DE EVENTOS
     * ==========================================================================
     */
    class RubroFeedApp {
      constructor() {
        this.store = new FeedStore();
        this.scoreAttachmentOpen = false;
        this.toastTimer = null;

        this.cacheDOM();
        this.bindEvents();

        // Inscreve a renderização na Store reativa
        this.store.subscribe(() => this.render());
        this.render();
      }

      cacheDOM() {
        this.dom = {
          feedContainer: document.getElementById('feed-container'),
          emptyState: document.getElementById('empty-state'),
          searchInput: document.getElementById('search-input'),
          searchClear: document.getElementById('search-clear'),
          resetStorageBtn: document.getElementById('reset-storage-btn'),
          composerForm: document.getElementById('composer-form'),
          composerTextarea: document.getElementById('composer-textarea'),
          hashtagPreview: document.getElementById('hashtag-preview'),
          hashtagPreviewList: document.getElementById('hashtag-preview-list'),
          attachmentBuilder: document.getElementById('attachment-builder'),
          toggleScoreBtn: document.getElementById('toggle-score-btn'),
          charCounter: document.getElementById('char-counter'),
          publishBtn: document.getElementById('publish-btn'),
          filterTabs: document.querySelectorAll('.filter-tab'),
          sortSelect: document.getElementById('sort-select'),
          countAll: document.getElementById('count-all'),
          countOfficial: document.getElementById('count-official'),
          countSaved: document.getElementById('count-saved'),
          statPosts: document.getElementById('stat-posts'),
          statLikes: document.getElementById('stat-likes'),
          statComments: document.getElementById('stat-comments'),
          trendingContainer: document.getElementById('trending-container'),
          toast: document.getElementById('toast')
        };
      }

      showToast(message) {
        this.dom.toast.textContent = message;
        this.dom.toast.classList.add('is-visible');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
          this.dom.toast.classList.remove('is-visible');
        }, 2600);
      }

      updateComposerUI() {
        const text = this.dom.composerTextarea.value;
        const remaining = 280 - text.length;

        this.dom.charCounter.textContent = String(remaining);
        this.dom.charCounter.classList.toggle('is-warning', remaining <= 50 && remaining > 15);
        this.dom.charCounter.classList.toggle('is-danger', remaining <= 15);
        this.dom.publishBtn.disabled = text.trim().length === 0;

        // Atualiza preview de hashtags em tempo real
        const tags = Utils.extractHashtags(text);
        this.dom.hashtagPreviewList.replaceChildren();

        if (tags.length > 0) {
          this.dom.hashtagPreview.classList.add('has-tags');
          tags.forEach((tag) => {
            this.dom.hashtagPreviewList.appendChild(DOMBuilder.el('span', 'hashtag-pill', tag));
          });
        } else {
          this.dom.hashtagPreview.classList.remove('has-tags');
        }
      }

      bindEvents() {
        // Compositor: contagem e preview de hashtags
        this.dom.composerTextarea.addEventListener('input', () => this.updateComposerUI());

        // Atalhos de inserção de hashtags
        document.querySelectorAll('[data-insert]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const tag = btn.dataset.insert;
            const current = this.dom.composerTextarea.value.trim();
            this.dom.composerTextarea.value = current ? `${current} ${tag} ` : `${tag} `;
            this.dom.composerTextarea.focus();
            this.updateComposerUI();
          });
        });

        // Alternar construtor de placar
        this.dom.toggleScoreBtn.addEventListener('click', () => {
          this.scoreAttachmentOpen = !this.scoreAttachmentOpen;
          this.dom.attachmentBuilder.classList.toggle('is-open', this.scoreAttachmentOpen);
          this.dom.toggleScoreBtn.classList.toggle('is-active', this.scoreAttachmentOpen);
        });

        // Submissão de nova publicação
        this.dom.composerForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const content = this.dom.composerTextarea.value.trim();
          if (!content) return;

          let matchCard = null;
          if (this.scoreAttachmentOpen) {
            const homeTeam = document.getElementById('score-home-name').value.trim() || 'Flamengo';
            const awayTeam = document.getElementById('score-away-name').value.trim() || 'Adversário';
            const homeGoals = Math.max(0, parseInt(document.getElementById('score-home-goals').value, 10) || 0);
            const awayGoals = Math.max(0, parseInt(document.getElementById('score-away-goals').value, 10) || 0);
            const venue = document.getElementById('score-stadium').value.trim() || 'Maracanã';

            matchCard = {
              competition: 'Resenha da Nação • Placar',
              status: 'FINAL',
              homeTeam,
              homeAbbr: homeTeam.slice(0, 3).toUpperCase(),
              homeGoals,
              awayTeam,
              awayAbbr: awayTeam.slice(0, 3).toUpperCase(),
              awayGoals,
              venue,
              cheers: 1
            };
          }

          this.store.addPost({ content, matchCard });
          this.dom.composerTextarea.value = '';
          this.scoreAttachmentOpen = false;
          this.dom.attachmentBuilder.classList.remove('is-open');
          this.dom.toggleScoreBtn.classList.remove('is-active');
          this.updateComposerUI();
          this.showToast('Publicação enviada e salva no armazenamento local!');
        });

        // Busca em tempo real
        this.dom.searchInput.addEventListener('input', (e) => {
          const val = e.target.value;
          this.dom.searchClear.classList.toggle('is-visible', val.length > 0);
          this.store.setSearchQuery(val);
        });

        this.dom.searchClear.addEventListener('click', () => {
          this.dom.searchInput.value = '';
          this.dom.searchClear.classList.remove('is-visible');
          this.store.setSearchQuery('');
          this.dom.searchInput.focus();
        });

        // Abas de filtro
        this.dom.filterTabs.forEach((tab) => {
          tab.addEventListener('click', () => {
            this.store.setFilter(tab.dataset.filter);
          });
        });

        // Ordenação
        this.dom.sortSelect.addEventListener('change', (e) => {
          this.store.setSortBy(e.target.value);
        });

        // Restaurar dados originais do localStorage
        this.dom.resetStorageBtn.addEventListener('click', () => {
          this.store.resetAll();
          this.dom.searchInput.value = '';
          this.dom.searchClear.classList.remove('is-visible');
          this.showToast('Feed restaurado para o estado inicial!');
        });
      }

      renderSidebarMetrics() {
        const allPosts = this.store.state.posts;
        const totalLikes = allPosts.reduce((sum, p) => sum + p.likes, 0);
        const totalComments = allPosts.reduce((sum, p) => sum + p.comments.length, 0);

        this.dom.statPosts.textContent = String(allPosts.length);
        this.dom.statLikes.textContent = Utils.formatCompactNumber(totalLikes);
        this.dom.statComments.textContent = String(totalComments);

        // Calcula ranking dinâmico de hashtags presentes no feed
        const tagCounts = new Map();
        allPosts.forEach((post) => {
          Utils.extractHashtags(post.content).forEach((tag) => {
            tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
          });
        });

        const sortedTags = [...tagCounts.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);

        const fragment = document.createDocumentFragment();
        sortedTags.forEach(([tag, count]) => {
          const btn = DOMBuilder.el('button', 'trend-btn');
          btn.type = 'button';
          btn.appendChild(DOMBuilder.el('span', 'trend-btn__tag', tag));
          btn.appendChild(
            DOMBuilder.el('span', 'trend-btn__count', `${count} ${count === 1 ? 'post' : 'posts'}`)
          );
          btn.addEventListener('click', () => {
            this.dom.searchInput.value = tag;
            this.dom.searchClear.classList.add('is-visible');
            this.store.setSearchQuery(tag);
          });
          fragment.appendChild(btn);
        });

        this.dom.trendingContainer.replaceChildren(fragment);
      }

      render() {
        const { posts, filter, sortBy } = this.store.state;

        // Atualiza contadores das abas
        this.dom.countAll.textContent = String(posts.length);
        this.dom.countOfficial.textContent = String(posts.filter((p) => p.isOfficial).length);
        this.dom.countSaved.textContent = String(posts.filter((p) => p.saved).length);

        this.dom.filterTabs.forEach((tab) => {
          tab.classList.toggle('is-active', tab.dataset.filter === filter);
        });
        this.dom.sortSelect.value = sortBy;

        // Renderiza lista de posts via DocumentFragment
        const visiblePosts = this.store.getVisiblePosts();
        const fragment = document.createDocumentFragment();

        const handlers = {
          onLike: (id) => this.store.toggleLike(id),
          onSave: (id) => {
            const isSaved = this.store.toggleSave(id);
            this.showToast(isSaved ? 'Salvo nos seus favoritos!' : 'Removido dos salvos.');
          },
          onDelete: (id) => {
            this.store.deletePost(id);
            this.showToast('Publicação removida.');
          },
          onToggleComments: (id) => this.store.toggleCommentsDrawer(id),
          onAddComment: (id, text) => {
            this.store.addComment(id, text);
            this.showToast('Comentário adicionado!');
          },
          onCheer: (id) => {
            this.store.cheerMatch(id);
            this.showToast('Aplauso registrado no placar do Mengão! 🔴⚫');
          },
          onHashtagClick: (tag) => {
            this.dom.searchInput.value = tag;
            this.dom.searchClear.classList.add('is-visible');
            this.store.setSearchQuery(tag);
          },
          onShare: (handle) => {
            const temp = document.createElement('input');
            temp.value = `https://rubrofeed.js.app/${handle.replace('@', '')}`;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            this.showToast(`Link de ${handle} copiado!`);
          }
        };

        visiblePosts.forEach((post) => {
          fragment.appendChild(DOMBuilder.buildPostCard(post, handlers));
        });

        this.dom.feedContainer.replaceChildren(fragment);
        this.dom.emptyState.classList.toggle('is-visible', visiblePosts.length === 0);

        this.renderSidebarMetrics();
      }
    }

    // Inicializa a aplicação quando o DOM estiver pronto
    window.addEventListener('DOMContentLoaded', () => {
      new RubroFeedApp();
    });
  </script>
</body>
</html>