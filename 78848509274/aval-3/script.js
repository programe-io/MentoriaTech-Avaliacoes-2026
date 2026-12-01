document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const store = {
    get(k, fallback) { try { return JSON.parse(localStorage.getItem('insta-demo-' + k)) ?? fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem('insta-demo-' + k, JSON.stringify(v)); } catch {} }
  };

  // Perfis sem fotografias: os círculos ficam vazios, como solicitado.
  const profiles = [{name:'otavio'}];
  const postPhotos = [
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1100&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1100&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1100&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1100&h=1100&fit=crop'
  ];
  const storyPhotos = [
    'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&h=1400&fit=crop'
  ];
  const avatarNodes = $$('.image-placeholder[data-image-type="avatar"], .contact-avatar, .profile-avatar');
  avatarNodes.forEach(el => {
    el.style.backgroundImage = 'none';
    el.classList.remove('instagram-photo');
    el.classList.add('blank-avatar');
    el.setAttribute('aria-label', 'Perfil sem foto');
  });
  // Foto exclusiva do perfil principal: Nana, de Mobile Legends.
  $$('.my-profile-avatar').forEach(el => {
    el.style.setProperty('background-image', 'url("otavio-avatar.jpg")', 'important');
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center 28%';
    el.classList.remove('blank-avatar');
    el.setAttribute('aria-label', 'Foto de perfil de Otavio');
  });
  $$('.post-card .post-image').forEach((el, i) => {
    el.style.backgroundImage = `url("${postPhotos[i % postPhotos.length]}")`;
    el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center';
  });

  const modalIds = ['story-modal','chat-modal','create-post-modal','comments-modal','notifications-modal','profile-modal'];
  const modals = modalIds.map(id => document.getElementById(id)).filter(Boolean);
  function openModal(id) {
    const target = document.getElementById(id); if (!target) return;
    modals.forEach(m => { const active=m===target; m.classList.toggle('is-open',active); m.setAttribute('aria-hidden',String(!active)); });
    $('button, input, textarea', target)?.focus();
  }
  function closeModal(target) { if (typeof target==='string') target=document.getElementById(target); target?.classList.remove('is-open'); target?.setAttribute('aria-hidden','true'); }
  $$('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
  modals.forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m);}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')modals.forEach(closeModal);});

  let toastTimer;
  window.mostrarNotificacao = msg => {
    const toast=$('#toast-notification'); if(!toast)return;
    toast.textContent=msg; toast.classList.add('opacity-100'); toast.classList.remove('opacity-0');
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>{toast.classList.remove('opacity-100');toast.classList.add('opacity-0');},2600);
  };
  function activity(message) {
    const list=$('#notification-list'); if(!list)return;
    const p=document.createElement('p'); p.className='notification-entry';
    const icon=document.createElement('i'); icon.className='bx bx-bell';
    const span=document.createElement('span'); span.textContent=message;
    p.append(icon,span); list.prepend(p);
  }

  // Tema claro/escuro com preferência salva.
  const themeButtons=[$('#theme-toggle'),$('#mobile-theme-toggle')].filter(Boolean);
  function setTheme(theme) {
    const dark=theme==='dark'; document.body.classList.toggle('dark-mode',dark);
    themeButtons.forEach(b=>{const icon=$('i',b); if(icon)icon.className=dark?'bx bx-sun':'bx bx-moon';});
    store.set('theme',theme);
  }
  setTheme(store.get('theme','light'));
  themeButtons.forEach(b=>b.addEventListener('click',()=>setTheme(document.body.classList.contains('dark-mode')?'light':'dark')));

  const liked=store.get('liked',{}), saved=store.get('saved',{}), followed=store.get('followed',{});
  let postCards=$$('.post-card');
  function wirePost(card) {
    const id=card.dataset.postId || `post-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    card.dataset.postId=id;
    const like=$('.like-btn',card), save=$('.save-btn',card);
    function renderLike(on) {
      liked[id]=on; store.set('liked',liked);
      const icon=$('i',like); if(icon){icon.classList.toggle('bx-heart',!on);icon.classList.toggle('bxs-heart',on);icon.classList.toggle('text-red-500',on);}
      like?.setAttribute('aria-pressed',String(on));
      const count=$('.likes-text',card);
      if(count) count.textContent=on?'Curtido por você e outras pessoas':(card.dataset.baseLikes || '0 curtidas');
    }
    function renderSave(on) {
      saved[id]=on; store.set('saved',saved);
      const icon=$('i',save); if(icon){icon.classList.toggle('bx-bookmark',!on);icon.classList.toggle('bxs-bookmark',on);}
      save?.setAttribute('aria-pressed',String(on));
    }
    renderLike(!!liked[id]); renderSave(!!saved[id]);
    like?.addEventListener('click',()=>renderLike(!liked[id]));
    save?.addEventListener('click',()=>{renderSave(!saved[id]);mostrarNotificacao(saved[id]?'Publicação salva':'Publicação removida dos salvos');});
    $('.post-image',card)?.addEventListener('dblclick',()=>{if(!liked[id])renderLike(true);const heart=document.createElement('i');heart.className='bx bxs-heart double-tap-heart';$('.post-image',card).append(heart);setTimeout(()=>heart.remove(),800);});
    $('.comment-focus-btn',card)?.addEventListener('click',()=>openComments(card));
    $('.view-comments-btn',card)?.addEventListener('click',()=>openComments(card));
    $('.share-btn',card)?.addEventListener('click',()=>sharePost(card));
    $('.options-btn',card)?.addEventListener('click',()=>mostrarNotificacao('Menu de opções demonstrativo.'));
  }
  postCards.forEach((card,i)=>{card.dataset.postId=card.dataset.postId||`post-${i+1}`;card.dataset.baseLikes=$('.likes-text',card)?.textContent||'0 curtidas';wirePost(card);});

  // Seguir / deixar de seguir.
  $$('.follow-btn').forEach((button,i)=>{
    const key=button.dataset.username||`perfil-${i+1}`;
    const render=()=>{const active=!!followed[key];button.textContent=active?'Seguindo':'Seguir';button.classList.toggle('is-following',active);};
    render();
    button.addEventListener('click',()=>{followed[key]=!followed[key];store.set('followed',followed);render();mostrarNotificacao(followed[key]?'Agora você está seguindo este perfil':'Você deixou de seguir este perfil');activity(followed[key]?'Você começou a seguir um perfil.':'Você deixou de seguir um perfil.');});
  });

  // Stories: cada círculo abre uma imagem de demonstração.
  const storyItems=$$('.story-item'), own=$('#own-story'), storyEntries=[...(own?[own]:[]),...storyItems];
  let storyIndex=0;
  function showStory(index) {
    if(!storyEntries.length)return;
    storyIndex=(index+storyEntries.length)%storyEntries.length;
    const item=storyEntries[storyIndex], user=item.dataset.user || 'Seu story';
    $('#story-user-label').textContent=user;
    const area=$('#story-photo-area');
    if(area){area.style.backgroundImage=`linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.45)),url("${storyPhotos[(storyIndex-1+storyPhotos.length)%storyPhotos.length]}")`;area.classList.add('has-story-photo');}
    openModal('story-modal');
  }
  storyEntries.forEach((item,i)=>{item.setAttribute('tabindex','0');item.addEventListener('click',()=>showStory(i));item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showStory(i);}});});
  $('#previous-story')?.addEventListener('click',()=>showStory(storyIndex-1));
  $('#next-story')?.addEventListener('click',()=>showStory(storyIndex+1));

  // Mensagens locais: são demonstração e ficam apenas neste navegador.
  const contacts=$$('.chat-contact'); let currentContact=contacts[0]?.dataset.contact||'Ana';
  const messages=store.get('messages',{});
  function renderMessages() {
    const area=$('#chat-messages'); if(!area)return; area.replaceChildren();
    (messages[currentContact]||[]).forEach(msg=>{const bubble=document.createElement('div');bubble.className='chat-bubble';bubble.textContent=msg.text;area.append(bubble);});
    if(!(messages[currentContact]||[]).length){const p=document.createElement('p');p.className='chat-empty';p.textContent='Esta é uma conversa de demonstração. Envie uma mensagem para começar.';area.append(p);}
    area.scrollTop=area.scrollHeight;
  }
  contacts.forEach(button=>button.addEventListener('click',()=>{currentContact=button.dataset.contact;contacts.forEach(c=>c.classList.toggle('active',c===button));$('#active-contact-name').textContent=currentContact;renderMessages();}));
  $('#chat-form')?.addEventListener('submit',e=>{e.preventDefault();const input=$('#chat-message-input'),value=input.value.trim();if(!value)return;(messages[currentContact]||=[]).push({text:value});store.set('messages',messages);input.value='';renderMessages();});
  ['desktop-chat-open','mobile-chat-open'].forEach(id=>$('#'+id)?.addEventListener('click',()=>{openModal('chat-modal');renderMessages();}));

  // Pesquisa filtra publicações pelo nome, legenda ou localização.
  const search=$('#search-input');
  function filterPosts(term){postCards.forEach(card=>card.style.display=card.textContent.toLowerCase().includes(term.toLowerCase())?'':'none');}
  search?.addEventListener('input',()=>filterPosts(search.value.trim()));
  $('#mobile-search-open')?.addEventListener('click',()=>{if(search){search.classList.remove('hidden');search.focus();search.scrollIntoView({block:'nearest',behavior:'smooth'});}});
  $('#explore-open')?.addEventListener('click',()=>{if(search){search.focus();mostrarNotificacao('Pesquise perfis, locais ou assuntos no feed.');}});

  // Nova publicação com imagem escolhida pelo usuário (prévia local).
  ['desktop-new-post-btn','mobile-new-post-btn'].forEach(id=>$('#'+id)?.addEventListener('click',()=>openModal('create-post-modal')));
  const caption=$('#new-post-caption'), counter=$('#caption-counter'), imageInput=$('#new-post-image'), media=$('.create-post-media');
  let selectedImage='';
  imageInput?.addEventListener('change',()=>{
    const file=imageInput.files?.[0]; if(!file)return;
    if(!file.type.startsWith('image/')){mostrarNotificacao('Selecione um arquivo de imagem.');return;}
    const reader=new FileReader();reader.onload=()=>{selectedImage=reader.result;media.style.backgroundImage=`url("${selectedImage}")`;media.classList.add('has-preview');};reader.readAsDataURL(file);
  });
  caption?.addEventListener('input',()=>{if(counter)counter.textContent=`${caption.value.length}/500`;});
  $('#create-post-form')?.addEventListener('submit',e=>{
    e.preventDefault();const text=caption.value.trim();
    if(!text){mostrarNotificacao('Escreva uma legenda antes de publicar.');return;}
    const card=document.createElement('article');card.className='bg-white border border-gray-200 rounded-lg mb-4 post-card';card.dataset.postId=`post-${Date.now()}`;card.dataset.baseLikes='0 curtidas';
    const header=document.createElement('header');header.className='flex items-center justify-between p-3';
    header.innerHTML='<div class="flex items-center gap-3"><div class="w-10 h-10 rounded-full image-placeholder avatar-new"></div><div><p class="text-sm font-semibold">kleber.dev</p><p class="text-xs text-gray-500">Teresina, PI · agora</p></div></div><button class="text-xl options-btn" aria-label="Mais opções"><i class="bx bx-dots-horizontal-rounded"></i></button>';
    const photo=document.createElement('div');photo.className='bg-gray-100 relative aspect-square overflow-hidden';
    const image=document.createElement('div');image.className='w-full h-full post-image';if(selectedImage)image.style.backgroundImage=`url("${selectedImage}")`;else image.style.backgroundImage=`url("${postPhotos[3]}")`;image.style.backgroundSize='cover';image.style.backgroundPosition='center';photo.append(image);
    const body=document.createElement('div');body.className='p-3';
    body.innerHTML='<div class="flex items-center justify-between mb-3"><div class="flex items-center gap-4"><button class="text-2xl like-btn" aria-label="Curtir"><i class="bx bx-heart"></i></button><button class="text-2xl comment-focus-btn" aria-label="Comentar"><i class="bx bx-message-rounded"></i></button><button class="text-2xl share-btn" aria-label="Compartilhar"><i class="bx bx-send"></i></button></div><button class="text-2xl save-btn" aria-label="Salvar"><i class="bx bx-bookmark"></i></button></div><p class="font-semibold text-sm mb-2 likes-text">0 curtidas</p>';
    const description=document.createElement('p');description.className='text-sm';const username=document.createElement('b');username.textContent='kleber.dev';description.append(username,document.createTextNode(' '+text));body.append(description);
    const commentsButton=document.createElement('button');commentsButton.className='text-sm text-gray-500 mt-2 block view-comments-btn';commentsButton.textContent='Ver comentários';body.append(commentsButton);
    const time=document.createElement('p');time.className='text-xs text-gray-500 mt-2 uppercase';time.textContent='agora mesmo';body.append(time);
    card.append(header,photo,body);$('#feed-posts').prepend(card);postCards.unshift(card);wirePost(card);
    const avatar=$('.avatar-new',card);if(avatar){avatar.style.backgroundImage='none';avatar.classList.add('blank-avatar');}
    caption.value='';if(counter)counter.textContent='0/500';if(imageInput)imageInput.value='';selectedImage='';if(media){media.style.backgroundImage='';media.classList.remove('has-preview');}
    closeModal('create-post-modal');const count=$('#profile-post-count');if(count)count.textContent=postCards.length;
    mostrarNotificacao('Publicação adicionada ao seu feed.');activity('Você publicou uma nova foto.');
  });

  // Comentários associados a cada publicação.
  const comments=store.get('comments',{});let activePost=null;
  function openComments(card) {
    if(!card)return;activePost=card;const id=card.dataset.postId,list=$('#comments-list');list.replaceChildren();
    (comments[id]||[]).forEach(comment=>{const p=document.createElement('p');p.className='comment-entry';const b=document.createElement('b');b.textContent=comment.user;const span=document.createElement('span');span.textContent=comment.text;p.append(b,span);list.append(p);});
    if(!(comments[id]||[]).length){const p=document.createElement('p');p.className='chat-empty';p.textContent='Ainda não há comentários. Seja a primeira pessoa a comentar!';list.append(p);}
    openModal('comments-modal');
  }
  $('#comment-form')?.addEventListener('submit',e=>{e.preventDefault();const input=$('#comment-input'),text=input.value.trim();if(!text||!activePost)return;const id=activePost.dataset.postId;(comments[id]||=[]).push({user:'kleber.dev',text});store.set('comments',comments);input.value='';openComments(activePost);activity('Você comentou em uma publicação.');});
  async function sharePost(card) {
    const text=$('p.text-sm',card)?.innerText||'Confira esta publicação';
    try {if(navigator.share)await navigator.share({title:'Publicação',text});else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);mostrarNotificacao('Legenda copiada para compartilhar.');}else mostrarNotificacao('Compartilhamento disponível nesta demonstração.');} catch {}
  }
  ['notifications-open','mobile-notifications-open'].forEach(id=>$('#'+id)?.addEventListener('click',()=>openModal('notifications-modal')));
  ['profile-open','mobile-profile-open'].forEach(id=>$('#'+id)?.addEventListener('click',()=>openModal('profile-modal')));
  $('#edit-profile-btn')?.addEventListener('click',()=>mostrarNotificacao('Perfil demonstrativo: edite nome e biografia no arquivo index.html.'));
  $('#profile-post-count') && ($('#profile-post-count').textContent=postCards.length);
  renderMessages();
});
