
:root {
--bg:#090d18;--panel:#101827;--panel-2:#131e30;--panel-3:#18243a;--line:rgba(156,181,219,.15);--text:#f0f5ff;--muted:#9aa9c1;--subtle:#6f7e98;--cyan:#71e4ed;--blue:#54a8ff;--purple:#ad8bff;--gold:#e8c77c;--red:#ff7888;--green:#78e2b4;--radius:18px;--shadow:0 18px 60px rgba(0,0,0,.28)
}
* {
box-sizing:border-box
}
html {
scroll-behavior:smooth
}
body {
margin:0;background:var(--bg);color:var(--text);font-family:Inter,system-ui,sans-serif;min-height:100vh;overflow-x:hidden
}
button,input,select {
font:inherit
}
button {
cursor:pointer
}
.ambient {
position:fixed;z-index:-1;pointer-events:none;filter:blur(90px);opacity:.12;border-radius:50%
}
.ambient-one {
width:380px;height:380px;background:#2675bc;top:80px;right:-180px
}
.ambient-two {
width:340px;height:340px;background:#6c3ca8;bottom:60px;left:-190px
}
.topbar {
height:78px;padding:0 clamp(20px,5vw,76px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);background:rgba(8,13,24,.88);backdrop-filter:blur(18px);position:sticky;top:0;z-index:20
}
.brand {
display:flex;align-items:center;gap:11px;color:var(--text);text-decoration:none;min-width:210px
}
.brand-mark {
width:37px;height:37px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(135deg,#7af0e8,#4a8fd8);color:#07111e;font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:18px;box-shadow:0 0 26px rgba(102,219,230,.2)
}
.brand-copy {
display:flex;flex-direction:column;line-height:1.05
}
.brand-copy strong {
font:800 17px 'Barlow Condensed',sans-serif;letter-spacing:1.6px
}
.brand-copy strong em {
color:var(--cyan);font-style:normal
}
.brand-copy small {
font-size:8px;letter-spacing:2.1px;color:var(--subtle);margin-top:5px
}
.main-nav {
height:100%;display:flex;align-items:center;gap:6px
}
.nav-link {
height:100%;padding:0 20px;border:0;border-bottom:2px solid transparent;background:none;color:var(--muted);font-size:12px;font-weight:700;letter-spacing:.4px
}
.nav-link:hover,.nav-link.active {
color:var(--text)
}
.nav-link.active {
border-bottom-color:var(--cyan)
}
.top-actions {
display:flex;align-items:center;gap:17px
}
.api-status {
font-size:10px;letter-spacing:.4px;color:var(--muted);display:flex;align-items:center;gap:7px;white-space:nowrap
}
.api-status i,.pulse-dot {
width:7px;height:7px;border-radius:50%;background:var(--green);box-shadow:0 0 12px var(--green);display:inline-block
}
.deck-shortcut {
border:1px solid var(--line);background:#111b2b;color:var(--text);border-radius:10px;padding:9px 12px;display:flex;gap:12px;align-items:center;font-size:11px;font-weight:700
}
.deck-shortcut b {
background:var(--cyan);color:#06111d;min-width:21px;height:21px;border-radius:7px;display:grid;place-items:center
}
.icon-button {
border:0;background:transparent;color:var(--text);font-size:22px
}
.mobile-menu {
display:none
}
main {
max-width:1440px;margin:0 auto;padding:0 clamp(18px,5vw,76px)
}
.view {
display:none
}
.view.active {
display:block
}
.hero {
min-height:460px;display:grid;grid-template-columns:1.08fr .92fr;align-items:center;gap:30px;padding:58px 0 45px;border-bottom:1px solid var(--line)
}
.eyebrow {
font-size:9px;letter-spacing:2.1px;color:var(--cyan);font-weight:800;display:flex;align-items:center;gap:9px
}
.eyebrow-line {
width:27px;height:1px;background:var(--cyan)
}
h1,h2,h3,p {
margin-top:0
}
.hero h1,.page-banner h1 {
font:800 clamp(52px,6vw,82px)/.88 'Barlow Condensed',sans-serif;letter-spacing:-1.1px;margin:22px 0 18px
}
.hero h1 span,.page-banner h1 span {
color:var(--cyan);text-shadow:0 0 28px rgba(113,228,237,.22)
}
.hero-copy>p {
max-width:570px;color:var(--muted);font-size:14px;line-height:1.85;margin-bottom:25px
}
.hero-buttons {
display:flex;gap:11px;flex-wrap:wrap
}
.primary-button,.ghost-button,.outline-button,.danger-button {
border-radius:9px;padding:13px 17px;font-size:10px;letter-spacing:1.15px;font-weight:800;transition:.2s;display:inline-flex;align-items:center;justify-content:center;gap:13px
}
.primary-button {
border:1px solid var(--cyan);background:var(--cyan);color:#07111a;box-shadow:0 8px 25px rgba(113,228,237,.1)
}
.primary-button:hover {
transform:translateY(-2px);background:#a1f5f0
}
.primary-button span {
font-size:15px
}
.ghost-button,.outline-button {
border:1px solid rgba(159,188,225,.28);background:transparent;color:var(--text)
}
.ghost-button:hover,.outline-button:hover {
border-color:var(--cyan);color:var(--cyan)
}
.hero-footnote {
margin-top:24px;font-size:9px;letter-spacing:1.2px;color:var(--subtle);display:flex;align-items:center;gap:9px
}
.hero-art {
height:340px;position:relative;display:grid;place-items:center;isolation:isolate
}
.orbit {
position:absolute;border:1px solid rgba(113,228,237,.16);border-radius:50%;transform:rotate(-25deg)
}
.orbit-a {
width:360px;height:175px
}
.orbit-b {
width:290px;height:290px;border-color:rgba(173,139,255,.15);transform:rotate(35deg)
}
.hero-card {
position:absolute;width:190px;height:265px;border-radius:13px;border:1px solid rgba(255,255,255,.35);box-shadow:0 26px 60px rgba(0,0,0,.55);overflow:hidden
}
.hero-card-back {
background:repeating-linear-gradient(45deg,#17243c 0 7px,#1e3150 7px 14px);transform:translate(53px,-1px) rotate(11deg);opacity:.75
}
.hero-card-front {
background:radial-gradient(circle at 50% 38%,#3d718b 0,#19394e 32%,#0c1829 70%);transform:translate(-23px,0) rotate(-8deg);display:flex;align-items:center;justify-content:center
}
.hero-card-front:before {
content:"";position:absolute;inset:9px;border:1px solid rgba(217,233,255,.36);border-radius:7px
}
.hero-card-glow {
width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,#c3fffc 0,#5cd9da 13%,rgba(54,153,200,.28) 50%,transparent 70%);filter:blur(3px);position:absolute;top:55px
}
.hero-card-symbol {
position:absolute;top:77px;color:#e2ffff;font-size:45px;text-shadow:0 0 30px #70eef7
}
.hero-card-label {
position:absolute;bottom:28px;left:22px;font:800 22px/.85 'Barlow Condensed',sans-serif;letter-spacing:2px;color:#e9fbff
}
.hero-side-text {
position:absolute;right:0;bottom:17px;writing-mode:vertical-rl;letter-spacing:3px;font-size:8px;color:var(--subtle)
}
.hero-stamp {
position:absolute;right:28%;top:36px;border:1px solid var(--gold);color:var(--gold);border-radius:50%;width:55px;height:55px;display:grid;place-content:center;text-align:center;font:700 12px/.9 'Barlow Condensed',sans-serif;transform:rotate(12deg)
}
.stat-strip {
display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--line);padding:19px 0;gap:15px
}
.stat-item {
display:flex;align-items:center;gap:12px;padding-left:12px;border-right:1px solid var(--line)
}
.stat-item:last-child {
border:0
}
.stat-icon {
width:35px;height:35px;border-radius:10px;background:rgba(113,228,237,.08);color:var(--cyan);display:grid;place-items:center;font-size:20px
}
.stat-item strong {
font:700 19px 'Barlow Condensed',sans-serif;display:block
}
.stat-item small {
font-size:8px;letter-spacing:1.4px;color:var(--subtle);display:block;margin-top:3px
}
.section-block {
padding:65px 0
}
.section-heading {
display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:22px
}
.section-heading h2,.bottom-callout h2 {
font:700 34px/.95 'Barlow Condensed',sans-serif;letter-spacing:.7px;margin:10px 0 8px
}
.section-heading p,.bottom-callout p {
color:var(--muted);font-size:12px;margin:0
}
.search-panel {
background:linear-gradient(145deg,rgba(21,33,53,.94),rgba(13,22,37,.94));border:1px solid var(--line);border-radius:14px;padding:17px;margin-bottom:30px;box-shadow:var(--shadow)
}
.search-field {
display:flex;align-items:center;gap:12px;background:#091321;border:1px solid rgba(149,180,220,.13);height:49px;border-radius:9px;padding:0 13px;color:var(--cyan)
}
.search-field>span {
font-size:23px
}
.search-field input {
flex:1;background:none;border:0;outline:0;color:var(--text);font-size:13px;min-width:0
}
.search-field input::placeholder {
color:#63728a
}
.search-field kbd {
font-size:8px;color:var(--subtle);border:1px solid var(--line);padding:4px 6px;border-radius:4px
}
.filter-grid {
display:grid;grid-template-columns:1.3fr .8fr 1fr 1.3fr;gap:12px;margin-top:15px
}
.filter-grid label,.deck-name-wrap,.format-row label {
display:flex;flex-direction:column;gap:7px
}
.filter-grid label>span,.deck-name-wrap label,.format-row label {
font-size:8px;font-weight:800;letter-spacing:1.1px;color:var(--subtle)
}
.filter-grid select,.filter-grid input,.format-row select,.deck-name-wrap input {
width:100%;height:38px;border:1px solid rgba(150,177,212,.15);background:#0b1525;color:var(--text);border-radius:7px;padding:0 10px;font-size:11px;outline:0
}
.filter-grid select:focus,.filter-grid input:focus,.deck-name-wrap input:focus {
border-color:var(--cyan)
}
.search-bottom {
display:flex;justify-content:space-between;align-items:center;margin-top:15px;padding-top:13px;border-top:1px solid var(--line)
}
.search-bottom>span {
font-size:10px;color:var(--subtle)
}
.search-bottom>div {
display:flex;gap:13px;align-items:center
}
.text-button {
border:0;background:none;color:var(--cyan);font-size:9px;font-weight:800;letter-spacing:1px
}
.compact {
padding:10px 13px;font-size:9px
}
.results-toolbar {
display:flex;align-items:end;justify-content:space-between;margin-bottom:17px
}
.results-toolbar h3 {
font:700 21px 'Barlow Condensed',sans-serif;margin:0 0 3px
}
.results-toolbar p {
font-size:10px;color:var(--subtle);margin:0
}
.sort-select {
font-size:8px;letter-spacing:1.1px;color:var(--subtle);display:flex;align-items:center;gap:9px
}
.sort-select select {
background:transparent;color:var(--text);border:1px solid var(--line);border-radius:7px;padding:8px;font-size:10px
}
.card-grid {
display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px
}
.card-tile {
background:linear-gradient(160deg,#152238,#101827);border:1px solid var(--line);border-radius:12px;overflow:hidden;min-width:0;transition:.22s;position:relative
}
.card-tile:hover {
transform:translateY(-4px);border-color:rgba(113,228,237,.5);box-shadow:0 15px 35px rgba(0,0,0,.25)
}
.card-image-wrap {
height:220px;background:radial-gradient(circle at 50% 40%,#263f5b,#0b1524 70%);padding:9px;display:flex;justify-content:center;align-items:center;cursor:pointer;position:relative
}
.card-image-wrap img {
height:100%;width:auto;max-width:100%;object-fit:contain;filter:drop-shadow(0 7px 9px rgba(0,0,0,.4));transition:transform .2s
}
.card-tile:hover .card-image-wrap img {
transform:scale(1.035)
}
.card-image-wrap .image-placeholder {
width:100%;height:100%;display:grid;place-items:center;color:var(--subtle);font:700 13px 'Barlow Condensed',sans-serif;letter-spacing:2px
}
.card-info {
padding:11px 11px 12px
}
.card-type {
font-size:7px;color:var(--cyan);letter-spacing:.9px;text-transform:uppercase;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis
}
.card-name {
font:700 16px/1.05 'Barlow Condensed',sans-serif;margin:6px 0 8px;min-height:33px;cursor:pointer
}
.card-name:hover {
color:var(--cyan)
}
.card-stats {
display:flex;gap:8px;color:var(--muted);font-size:9px;margin-bottom:10px
}
.card-stats b {
color:var(--text);font-weight:700
}
.tile-actions {
display:flex;gap:6px
}
.tile-add {
flex:1;border:1px solid rgba(113,228,237,.32);background:rgba(113,228,237,.07);color:var(--cyan);border-radius:6px;padding:8px 4px;font-size:8px;font-weight:800;letter-spacing:.5px
}
.tile-add:hover {
background:var(--cyan);color:#07111a
}
.tile-details {
width:30px;border:1px solid var(--line);background:transparent;color:var(--muted);border-radius:6px
}
.tile-details:hover {
color:var(--text);border-color:var(--cyan)
}
.load-more-wrap {
text-align:center;padding:28px 0 0
}
.load-more {
min-width:220px
}
.loading-state,.empty-state {
grid-column:1/-1;min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--muted);gap:10px;text-align:center
}
.loading-state p,.empty-state p {
font-size:11px;color:var(--subtle);max-width:420px;line-height:1.7
}
.spinner {
width:28px;height:28px;border:2px solid rgba(113,228,237,.18);border-top-color:var(--cyan);border-radius:50%;animation:spin .8s linear infinite
}
@keyframes spin {
to {
transform:rotate(360deg)
}
}
.bottom-callout {
margin:0 0 65px;padding:28px 34px;border-radius:15px;border:1px solid rgba(113,228,237,.18);background:radial-gradient(circle at 75% 50%,rgba(50,117,151,.18),transparent 38%),linear-gradient(110deg,#15253a,#111a2b);display:flex;justify-content:space-between;align-items:center;gap:20px
}
.bottom-callout h2 {
font-size:31px;margin:9px 0
}
.bottom-callout p {
margin-bottom:0
}
.page-banner {
padding:54px 0 35px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)
}
.page-banner h1 {
font-size:58px;margin:14px 0 11px
}
.page-banner p {
color:var(--muted);font-size:12px;margin:0;max-width:650px
}
.banner-emblem {
width:100px;height:100px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(113,228,237,.22);color:var(--cyan);font-size:44px;box-shadow:inset 0 0 30px rgba(113,228,237,.06),0 0 40px rgba(113,228,237,.05)
}
.deck-layout {
display:grid;grid-template-columns:250px 1fr;gap:20px;padding:28px 0 65px
}
.deck-sidebar,.builder-main {
background:rgba(16,24,39,.8);border:1px solid var(--line);border-radius:13px
}
.deck-sidebar {
padding:16px;height:max-content;min-height:350px
}
.side-heading {
display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid var(--line)
}
.side-heading h3 {
font:700 17px 'Barlow Condensed',sans-serif;letter-spacing:1px;margin:0
}
.mini-add {
width:27px;height:27px;border:1px solid rgba(113,228,237,.35);border-radius:7px;color:var(--cyan);background:rgba(113,228,237,.08);font-size:19px
}
.saved-decks {
display:flex;flex-direction:column;gap:7px;padding:12px 0
}
.saved-deck {
width:100%;display:flex;align-items:center;gap:10px;text-align:left;padding:10px;border-radius:8px;border:1px solid transparent;background:transparent;color:var(--muted)
}
.saved-deck.active {
background:rgba(113,228,237,.08);border-color:rgba(113,228,237,.17);color:var(--text)
}
.saved-deck-icon {
width:30px;height:36px;border-radius:4px;background:linear-gradient(145deg,#315873,#111f35);display:grid;place-items:center;color:var(--cyan)
}
.saved-deck-copy {
flex:1;min-width:0
}
.saved-deck-copy strong {
display:block;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap
}
.saved-deck-copy small {
display:block;color:var(--subtle);font-size:8px;margin-top:4px
}
.sidebar-note {
border-top:1px solid var(--line);padding-top:13px;display:flex;gap:8px;color:var(--cyan)
}
.sidebar-note p {
font-size:9px;line-height:1.6;color:var(--subtle);margin:0
}
.builder-main {
padding:18px
}
.builder-toolbar {
display:flex;justify-content:space-between;align-items:end;gap:15px
}
.deck-name-wrap {
flex:1;max-width:430px
}
.deck-name-wrap input {
height:40px;font-size:14px;font-weight:700
}
.builder-actions {
display:flex;gap:7px
}
.outline-button.small {
padding:10px 11px;font-size:8px
}
.format-row {
display:flex;justify-content:space-between;align-items:end;padding:16px 0;border-bottom:1px solid var(--line)
}
.format-row label {
max-width:160px
}
.format-row select {
height:33px
}
.deck-validity {
font-size:9px;color:var(--muted);display:flex;align-items:center;gap:7px
}
.validity-dot {
width:7px;height:7px;border-radius:50%;background:var(--gold)
}
.deck-validity.valid .validity-dot {
background:var(--green)
}
.deck-validity.invalid .validity-dot {
background:var(--red)
}
.deck-zones {
padding-top:15px
}
.zone-tabs {
display:flex;gap:5px;border-bottom:1px solid var(--line)
}
.zone-tab {
position:relative;border:0;background:transparent;color:var(--subtle);padding:10px 13px 12px;font-size:9px;font-weight:800;letter-spacing:.6px
}
.zone-tab b {
display:inline-grid;place-items:center;margin-left:5px;min-width:18px;height:18px;border-radius:5px;background:#202c40;color:var(--muted)
}
.zone-tab small {
display:block;font-size:7px;color:var(--subtle);font-weight:500;margin-top:4px;letter-spacing:0
}
.zone-tab.active {
color:var(--cyan)
}
.zone-tab.active:after {
content:"";position:absolute;bottom:-1px;left:0;right:0;height:2px;background:var(--cyan)
}
.zone-content {
min-height:250px
}
.zone-header {
display:flex;justify-content:space-between;align-items:center;padding:16px 2px 11px
}
.zone-header h3 {
font:700 18px 'Barlow Condensed',sans-serif;margin:0 0 4px
}
.zone-header p {
font-size:9px;color:var(--subtle);margin:0
}
.zone-total {
color:var(--cyan);font-size:9px;font-weight:700
}
.deck-card-list {
display:flex;flex-direction:column;gap:6px
}
.deck-card-row {
display:flex;align-items:center;gap:10px;padding:7px 9px;background:#0b1523;border:1px solid rgba(144,173,212,.1);border-radius:8px
}
.deck-card-row img {
width:32px;height:43px;object-fit:cover;border-radius:3px;background:#1b2a40
}
.deck-row-name {
flex:1;min-width:0
}
.deck-row-name strong {
display:block;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis
}
.deck-row-name small {
display:block;font-size:8px;color:var(--subtle);margin-top:4px
}
.qty-controls {
display:flex;align-items:center;gap:7px
}
.qty-controls button {
width:22px;height:22px;border-radius:5px;border:1px solid var(--line);background:#162238;color:var(--text)
}
.qty-controls span {
font-size:10px;min-width:10px;text-align:center
}
.builder-footer {
display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);margin-top:15px;padding-top:14px;font-size:9px;color:var(--muted)
}
.danger-button {
background:rgba(255,120,136,.07);border:1px solid rgba(255,120,136,.25);color:var(--red);padding:9px 12px;font-size:8px
}
.danger-button:hover {
background:rgba(255,120,136,.15)
}
.rules-note {
margin-top:13px;padding:11px 13px;background:rgba(232,199,124,.05);border:1px solid rgba(232,199,124,.12);border-radius:7px;color:var(--subtle);font-size:9px;line-height:1.65
}
.rules-note strong {
color:var(--gold)
}
.empty-state>span {
font-size:30px;color:var(--cyan)
}
.empty-state strong {
font:700 19px 'Barlow Condensed',sans-serif;color:var(--text)
}
.empty-state .text-button {
margin-top:4px
}
.character-notice {
margin:22px 0;padding:13px 16px;border-radius:9px;border:1px solid rgba(232,199,124,.15);background:rgba(232,199,124,.045);display:flex;gap:11px;align-items:flex-start;color:var(--gold)
}
.character-notice p {
margin:0;font-size:10px;line-height:1.7;color:var(--muted)
}
.character-notice strong {
color:var(--text)
}
.character-grid {
display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;padding-bottom:65px
}
.character-card {
background:linear-gradient(135deg,#17243a,#101827);border:1px solid var(--line);border-radius:13px;padding:17px;overflow:hidden;position:relative
}
.character-card:after {
content:"";position:absolute;width:190px;height:190px;border:1px solid rgba(113,228,237,.08);border-radius:50%;right:-80px;top:-90px;pointer-events:none
}
.character-head {
display:flex;align-items:center;gap:13px;margin-bottom:14px
}
.character-avatar {
width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#244c65,#17233a);display:grid;place-items:center;font:800 22px 'Barlow Condensed',sans-serif;color:var(--cyan);border:1px solid rgba(113,228,237,.2)
}
.character-head h3 {
font:700 21px 'Barlow Condensed',sans-serif;margin:0 0 3px
}
.character-head p {
font-size:8px;letter-spacing:1px;color:var(--cyan);margin:0;text-transform:uppercase
}
.character-description {
color:var(--muted);font-size:10px;line-height:1.65;min-height:34px;margin-bottom:13px
}
.character-cards {
display:flex;gap:8px;overflow-x:auto;padding:0 0 12px
}
.character-mini {
flex:0 0 65px;text-align:center
}
.character-mini img {
width:58px;height:82px;object-fit:cover;border-radius:5px;background:#0b1524;border:1px solid rgba(255,255,255,.12)
}
.character-mini small {
display:block;font-size:7px;line-height:1.25;color:var(--muted);margin-top:4px;max-height:18px;overflow:hidden
}
.character-actions {
display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:12px
}
.character-count {
font-size:8px;color:var(--subtle)
}
.character-actions button {
padding:9px 11px;font-size:8px
}
.site-footer {
max-width:1440px;margin:0 auto;border-top:1px solid var(--line);padding:23px clamp(18px,5vw,76px);display:flex;align-items:center;justify-content:space-between;gap:22px
}
.footer-brand {
min-width:180px
}
.footer-brand .brand-mark {
width:31px;height:31px;font-size:15px
}
.footer-brand .brand-copy strong {
font-size:14px
}
.site-footer p {
font-size:8px;line-height:1.6;color:var(--subtle);max-width:470px;margin:0
}
.site-footer>a:last-child {
font-size:8px;letter-spacing:1px;color:var(--cyan);text-decoration:none;white-space:nowrap
}
.card-dialog {
width:min(790px,calc(100vw - 26px));max-width:790px;max-height:88vh;overflow:auto;padding:0;border:1px solid rgba(113,228,237,.24);border-radius:15px;background:#0d1727;color:var(--text);box-shadow:0 30px 100px rgba(0,0,0,.7)
}
.card-dialog::backdrop {
background:rgba(2,6,13,.82);backdrop-filter:blur(7px)
}
.dialog-close {
position:sticky;top:10px;float:right;margin:10px 10px 0 0;width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:#14233a;color:var(--text);font-size:22px;z-index:2
}
.card-detail {
display:grid;grid-template-columns:260px 1fr;gap:22px;padding:28px
}
.detail-image {
display:flex;justify-content:center;align-items:flex-start;padding-top:10px
}
.detail-image img {
width:100%;max-width:235px;border-radius:8px;box-shadow:0 18px 40px rgba(0,0,0,.45)
}
.detail-copy {
padding-top:16px
}
.detail-copy .card-type {
font-size:9px
}
.detail-copy h2 {
font:700 32px/1 'Barlow Condensed',sans-serif;margin:9px 0 12px
}
.detail-chips {
display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px
}
.detail-chip {
font-size:8px;padding:6px 8px;border:1px solid var(--line);border-radius:5px;color:var(--muted)
}
.detail-stats {
display:flex;gap:16px;font-size:10px;color:var(--muted);margin-bottom:15px
}
.detail-stats b {
color:var(--text)
}
.detail-copy h4 {
font-size:8px;letter-spacing:1.4px;color:var(--cyan);margin:17px 0 7px
}
.detail-description {
font-size:10px;line-height:1.8;color:#c0cce0;white-space:pre-line
}
.detail-meta {
font-size:9px;color:var(--subtle);line-height:1.6
}
.detail-actions {
display:flex;gap:7px;flex-wrap:wrap;margin-top:16px
}
.detail-actions button {
font-size:8px;padding:10px
}
.toast-region {
position:fixed;bottom:20px;right:20px;z-index:40;display:flex;flex-direction:column;gap:8px
}
.toast {
padding:12px 15px;background:#17283d;border:1px solid rgba(113,228,237,.25);border-radius:8px;color:var(--text);font-size:10px;box-shadow:var(--shadow);animation:toast-in .2s ease
}
.toast.error {
border-color:rgba(255,120,136,.4)
}
@keyframes toast-in {
from {
opacity:0;transform:translateY(8px)
}
to {
opacity:1;transform:translateY(0)
}
}
@media(max-width:1100px) {
.card-grid {
grid-template-columns:repeat(4,minmax(0,1fr))
}
.card-image-wrap {
height:205px
}
.hero {
min-height:410px
}
.filter-grid {
grid-template-columns:repeat(2,1fr)
}
}
@media(max-width:760px) {
.topbar {
height:65px;padding:0 16px
}
.brand {
min-width:unset
}
.brand-copy strong {
font-size:15px
}
.main-nav {
display:none;position:absolute;top:65px;left:0;right:0;height:auto;padding:8px 14px 14px;background:#0b1321;border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch
}
.main-nav.open {
display:flex
}
.nav-link {
height:42px;text-align:left;border-bottom:0;border-left:2px solid transparent
}
.nav-link.active {
border-left-color:var(--cyan);background:rgba(113,228,237,.05)
}
.api-status {
display:none
}
.mobile-menu {
display:block
}
.deck-shortcut {
padding:7px 8px;font-size:9px
}
.deck-shortcut b {
min-width:19px;height:19px
}
.hero {
grid-template-columns:1fr;min-height:unset;padding:45px 0 25px
}
.hero h1 {
font-size:60px
}
.hero-art {
height:275px;max-width:440px;width:100%;margin:0 auto
}
.hero-card {
width:160px;height:225px
}
.hero-card-back {
transform:translate(45px,-1px) rotate(11deg)
}
.hero-card-front {
transform:translate(-20px,0) rotate(-8deg)
}
.orbit-a {
width:300px;height:145px
}
.orbit-b {
width:245px;height:245px
}
.hero-stamp {
right:19%;top:18px
}
.stat-strip {
grid-template-columns:repeat(2,1fr);gap:15px 8px
}
.stat-item:nth-child(2) {
border:0
}
.stat-item {
padding-left:5px
}
.section-block {
padding:45px 0
}
.section-heading {
align-items:start;flex-direction:column
}
.section-heading .outline-button {
align-self:flex-start
}
.card-grid {
grid-template-columns:repeat(3,minmax(0,1fr));gap:9px
}
.card-image-wrap {
height:160px;padding:6px
}
.card-info {
padding:8px
}
.card-name {
font-size:14px;min-height:30px
}
.card-stats {
font-size:8px;gap:5px
}
.tile-add {
font-size:7px
}
.tile-details {
width:26px
}
.bottom-callout {
padding:22px;align-items:flex-start;flex-direction:column
}
.page-banner {
padding:38px 0 25px
}
.page-banner h1 {
font-size:48px
}
.banner-emblem {
width:70px;height:70px;font-size:32px
}
.deck-layout {
grid-template-columns:1fr;padding-top:17px
}
.deck-sidebar {
min-height:unset
}
.saved-decks {
display:grid;grid-template-columns:repeat(2,minmax(0,1fr))
}
.builder-toolbar {
align-items:stretch;flex-direction:column
}
.deck-name-wrap {
max-width:none
}
.builder-actions {
justify-content:flex-end
}
.format-row {
align-items:end
}
.zone-tab {
padding:9px 6px;font-size:8px;flex:1
}
.zone-tab b {
margin-left:2px
}
.zone-tab small {
font-size:7px
}
.builder-main {
padding:12px
}
.character-grid {
grid-template-columns:1fr
}
.site-footer {
flex-wrap:wrap
}
.site-footer p {
order:3;flex-basis:100%
}
.card-detail {
grid-template-columns:125px 1fr;gap:14px;padding:18px
}
.detail-copy {
padding-top:5px
}
.detail-copy h2 {
font-size:25px
}
.detail-description {
font-size:9px
}
.detail-stats {
flex-wrap:wrap;gap:8px
}
}
@media(max-width:440px) {
main {
padding:0 14px
}
.hero h1 {
font-size:51px
}
.hero-copy>p {
font-size:12px
}
.filter-grid {
grid-template-columns:1fr 1fr;gap:9px
}
.filter-grid label:last-child {
grid-column:1/-1
}
.search-panel {
padding:11px
}
.search-field kbd {
display:none
}
.search-bottom {
align-items:flex-start;gap:10px;flex-direction:column
}
.search-bottom>div {
width:100%;justify-content:space-between
}
.card-grid {
grid-template-columns:repeat(2,minmax(0,1fr))
}
.card-image-wrap {
height:190px
}
.results-toolbar {
align-items:start;flex-direction:column;gap:10px
}
.sort-select {
align-self:flex-end
}
.page-banner h1 {
font-size:39px
}
.banner-emblem {
width:52px;height:52px;font-size:24px
}
.card-detail {
grid-template-columns:1fr
}
.detail-image img {
max-width:160px
}
.detail-image {
padding:0
}
.detail-copy {
padding:0
}
.saved-decks {
grid-template-columns:1fr 1fr
}
}
