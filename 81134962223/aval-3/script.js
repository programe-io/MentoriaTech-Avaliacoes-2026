const tailwindScript = document.createElement('script');
tailwindScript.src = 'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4';
document.head.appendChild(tailwindScript);

const storiesData = [
  {
    id: 'seu_story',
    username: 'seu_story',
    isSelf: true,
    seen: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    items: [
      {
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=1100&fit=crop',
        caption: 'Testando o layout do clone do Instagram com Tailwind!',
        time: 'há 15 min'
      }
    ]
  },
  {
    id: 'maria_dev',
    username: 'maria_dev',
    seen: false,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    items: [
      {
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=1100&fit=crop',
        caption: 'Setup pronto para codar hoje de manhã 🚀',
        time: 'há 32 min'
      },
      {
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=1100&fit=crop',
        caption: 'Refatorando componentes e deixando tudo responsivo.',
        time: 'há 12 min'
      }
    ]
  },
  {
    id: 'lucas_frontend',
    username: 'lucas_frontend',
    seen: false,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    items: [
      {
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=1100&fit=crop',
        caption: 'Dica de UI: contraste e espaçamento mudam tudo.',
        time: 'há 1 h'
      }
    ]
  },
  {
    id: 'ana_uiux',
    username: 'ana_uiux',
    seen: false,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    items: [
      {
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=1100&fit=crop',
        caption: 'Paleta limpa e tipografia legível no mobile.',
        time: 'há 2 h'
      }
    ]
  },
  {
    id: 'pedro.code',
    username: 'pedro.code',
    seen: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    items: [
      {
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=1100&fit=crop',
        caption: 'Café passado e código limpo.',
        time: 'há 4 h'
      }
    ]
  },
  {
    id: 'carla_data',
    username: 'carla_data',
    seen: false,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    items: [
      {
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=1100&fit=crop',
        caption: 'Analisando métricas da semana.',
        time: 'há 3 h'
      }
    ]
  },
  {
    id: 'rafael_tech',
    username: 'rafael_tech',
    seen: false,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
    items: [
      {
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=1100&fit=crop',
        caption: 'Sessão de pair programming com a equipe.',
        time: 'há 5 h'
      }
    ]
  }
];

const postsData = [
  {
    id: 1,
    username: 'maria_dev',
    location: 'São Paulo, Brasil',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=900&fit=crop',
    likes: 1234,
    liked: false,
    saved: false,
    caption: 'Montando o clone do Instagram com Tailwind CSS, stories interativos e direct!',
    comments: [
      { user: 'lucas_frontend', text: 'Ficou muito bom o visual!' }
    ]
  },
  {
    id: 2,
    username: 'lucas_frontend',
    location: 'Curitiba, Brasil',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900&h=900&fit=crop',
    likes: 842,
    liked: false,
    saved: false,
    caption: 'Organizando classes utilitárias para manter o layout consistente.',
    comments: [
      { user: 'ana_uiux', text: 'A responsividade ficou bem limpa.' }
    ]
  }
];

const suggestionsData = [
  {
    username: 'lucas_frontend',
    subtitle: 'Seguido por maria_dev',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    following: false
  },
  {
    username: 'ana_uiux',
    subtitle: 'Novo no Instagram',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    following: false
  },
  {
    username: 'carla_data',
    subtitle: 'Seguido por pedro.code',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    following: false
  }
];

const messagesData = {
  maria_dev: [
    { from: 'them', text: 'Oi! Viu como ficaram os stories e o chat?' },
    { from: 'me', text: 'Ficaram demais! Já dá para abrir os stories e mandar mensagem.' }
  ],
  lucas_frontend: [
    { from: 'them', text: 'E aí, bora testar o layout no mobile também?' }
  ],
  ana_uiux: [
    { from: 'them', text: 'Se quiser ajustar alguma cor ou espaçamento, manda aqui!' }
  ]
};

let activeStoryUserIdx = 0;
let activeStoryItemIdx = 0;
let storyTimer = null;
let storyPaused = false;
let activeChatUser = 'maria_dev';

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.add('hidden'), 2400);
}

function renderStories() {
  const container = document.getElementById('storiesContainer');
  container.innerHTML = storiesData.map((user, idx) => {
    if (user.isSelf) {
      return `
        <button type="button" onclick="openStory(${idx})" class="flex flex-col items-center shrink-0 w-20 cursor-pointer group">
          <div class="relative w-16 h-16">
            <img
              src="${user.avatar}"
              alt="${user.username}"
              class="w-16 h-16 rounded-full object-cover border border-gray-200 group-hover:brightness-95 transition"
            />
            <span class="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-blue-500 text-white text-sm font-bold flex items-center justify-center ring-2 ring-white">+</span>
          </div>
          <span class="text-xs text-gray-800 mt-1.5 w-full truncate text-center">${user.username}</span>
        </button>
      `;
    }

    const ringClass = user.seen
      ? 'bg-gray-300'
      : 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600';

    return `
      <button type="button" onclick="openStory(${idx})" class="flex flex-col items-center shrink-0 w-20 cursor-pointer group">
        <div class="w-16 h-16 rounded-full ${ringClass} p-0.5 flex items-center justify-center group-hover:scale-105 transition">
          <div class="w-full h-full rounded-full bg-white p-0.5 flex items-center justify-center">
            <img
              src="${user.avatar}"
              alt="${user.username}"
              class="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>
        <span class="text-xs ${user.seen ? 'text-gray-500' : 'text-gray-800'} mt-1.5 w-full truncate text-center">${user.username}</span>
      </button>
    `;
  }).join('');
}

function renderFeed() {
  const term = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const container = document.getElementById('feedContainer');
  const filtered = postsData.filter(p =>
    !term || p.username.toLowerCase().includes(term) || p.caption.toLowerCase().includes(term)
  );

  if (!filtered.length) {
    container.innerHTML = `<div class="bg-white border border-gray-200 rounded-xl p-8 text-center text-sm text-gray-500">Nenhuma publicação encontrada.</div>`;
    return;
  }

  container.innerHTML = filtered.map(post => `
    <article class="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div class="flex justify-between items-center p-3.5">
        <div class="flex items-center gap-3">
          <img src="${post.avatar}" alt="${post.username}" class="w-9 h-9 rounded-full object-cover border border-gray-200" />
          <div>
            <p class="font-semibold text-sm leading-tight">${post.username}</p>
            <p class="text-xs text-gray-500">${post.location}</p>
          </div>
        </div>
        <button type="button" onclick="openMessages('${post.username}')" class="text-xs font-semibold text-blue-500 hover:underline cursor-pointer">
          Mensagem
        </button>
      </div>

      <img src="${post.image}" alt="Publicação de ${post.username}" class="w-full aspect-square object-cover" />

      <div class="p-4">
        <div class="flex justify-between items-center mb-2.5">
          <div class="flex items-center gap-4">
            <button type="button" onclick="toggleLike(${post.id})" aria-label="Curtir" class="cursor-pointer hover:opacity-70">
              <i class="bx ${post.liked ? 'bxs-heart text-red-500' : 'bx-heart'} text-2xl"></i>
            </button>
            <button type="button" onclick="document.getElementById('comment-${post.id}').focus()" aria-label="Comentar" class="cursor-pointer hover:opacity-70">
              <i class="bx bx-message-rounded text-2xl"></i>
            </button>
            <button type="button" onclick="openMessages('${post.username}')" aria-label="Enviar mensagem" class="cursor-pointer hover:opacity-70">
              <i class="bx bx-paper-plane text-2xl"></i>
            </button>
          </div>
          <button type="button" onclick="toggleSave(${post.id})" aria-label="Salvar" class="cursor-pointer hover:opacity-70">
            <i class="bx ${post.saved ? 'bxs-bookmark' : 'bx-bookmark'} text-2xl"></i>
          </button>
        </div>

        <p class="text-sm font-semibold mb-1">${post.likes.toLocaleString('pt-BR')} curtidas</p>
        <p class="text-sm mb-2">
          <span class="font-semibold mr-1.5">${post.username}</span>${post.caption}
        </p>

        <div class="space-y-1 mb-3">
          ${post.comments.map(c => `
            <p class="text-xs text-gray-700"><span class="font-semibold mr-1">${c.user}</span>${c.text}</p>
          `).join('')}
        </div>

        <form onsubmit="addComment(event, ${post.id})" class="flex items-center gap-2 pt-2 border-t border-gray-100">
          <input
            id="comment-${post.id}"
            type="text"
            placeholder="Adicione um comentário..."
            class="flex-1 text-xs outline-none bg-transparent"
          />
          <button type="submit" class="text-xs font-semibold text-blue-500 hover:text-blue-700 cursor-pointer">
            Publicar
          </button>
        </form>
      </div>
    </article>
  `).join('');
}

function renderSuggestions() {
  const container = document.getElementById('suggestionsContainer');
  container.innerHTML = suggestionsData.map((s, idx) => `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <img src="${s.avatar}" alt="${s.username}" class="w-9 h-9 rounded-full object-cover" />
        <div>
          <p class="font-semibold text-xs">${s.username}</p>
          <p class="text-[11px] text-gray-400">${s.subtitle}</p>
        </div>
      </div>
      <div class="flex items-center gap-2.5">
        <button type="button" onclick="openMessages('${s.username}')" class="text-[11px] text-gray-500 hover:text-gray-800 cursor-pointer">
          Msg
        </button>
        <button
          type="button"
          onclick="toggleFollow(${idx})"
          class="text-xs font-semibold ${s.following ? 'text-gray-600' : 'text-blue-500 hover:text-blue-700'} cursor-pointer"
        >
          ${s.following ? 'Seguindo' : 'Seguir'}
        </button>
      </div>
    </div>
  `).join('');
}

function toggleLike(id) {
  const post = postsData.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderFeed();
}

function toggleSave(id) {
  const post = postsData.find(p => p.id === id);
  if (!post) return;
  post.saved = !post.saved;
  renderFeed();
  showToast(post.saved ? 'Salvo nos itens salvos.' : 'Removido dos salvos.');
}

function addComment(e, id) {
  e.preventDefault();
  const input = document.getElementById(`comment-${id}`);
  const text = input.value.trim();
  if (!text) return;
  const post = postsData.find(p => p.id === id);
  post.comments.push({ user: 'seu_usuario', text });
  input.value = '';
  renderFeed();
}

function toggleFollow(idx) {
  suggestionsData[idx].following = !suggestionsData[idx].following;
  renderSuggestions();
}

function openStory(userIdx, itemIdx = 0) {
  activeStoryUserIdx = userIdx;
  activeStoryItemIdx = itemIdx;
  storyPaused = false;
  storiesData[userIdx].seen = true;
  renderStories();
  document.getElementById('storyModal').classList.remove('hidden');
  renderCurrentStory();
}

function renderCurrentStory() {
  clearTimeout(storyTimer);
  const user = storiesData[activeStoryUserIdx];
  const item = user.items[activeStoryItemIdx];

  document.getElementById('storyAvatar').src = user.avatar;
  document.getElementById('storyUsername').textContent = user.username;
  document.getElementById('storyTime').textContent = item.time;
  document.getElementById('storyImage').src = item.image;
  document.getElementById('storyCaption').textContent = item.caption;
  document.getElementById('storyPauseIcon').className = storyPaused ? 'bx bx-play text-xl' : 'bx bx-pause text-xl';

  const bars = document.getElementById('storyProgressBars');
  bars.innerHTML = user.items.map((_, idx) => {
    if (idx < activeStoryItemIdx) {
      return `<div class="h-1 flex-1 rounded-full bg-white overflow-hidden"><div class="h-full w-full bg-white"></div></div>`;
    }
    if (idx === activeStoryItemIdx) {
      return `
        <div class="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
          <div class="h-full bg-white animate-story-progress ${storyPaused ? 'paused' : ''}" style="--story-duration: 5s;"></div>
        </div>
      `;
    }
    return `<div class="h-1 flex-1 rounded-full bg-white/30 overflow-hidden"></div>`;
  }).join('');

  if (!storyPaused) {
    storyTimer = setTimeout(nextStory, 5000);
  }
}

function toggleStoryPause(forceState) {
  if (document.getElementById('storyModal').classList.contains('hidden')) return;
  storyPaused = typeof forceState === 'boolean' ? forceState : !storyPaused;
  renderCurrentStory();
}

function nextStory() {
  const user = storiesData[activeStoryUserIdx];
  if (activeStoryItemIdx + 1 < user.items.length) {
    activeStoryItemIdx++;
    renderCurrentStory();
  } else if (activeStoryUserIdx + 1 < storiesData.length) {
    activeStoryUserIdx++;
    activeStoryItemIdx = 0;
    storiesData[activeStoryUserIdx].seen = true;
    renderStories();
    renderCurrentStory();
  } else {
    closeStory();
  }
}

function prevStory() {
  if (activeStoryItemIdx > 0) {
    activeStoryItemIdx--;
    renderCurrentStory();
  } else if (activeStoryUserIdx > 0) {
    activeStoryUserIdx--;
    activeStoryItemIdx = storiesData[activeStoryUserIdx].items.length - 1;
    renderCurrentStory();
  }
}

function closeStory() {
  clearTimeout(storyTimer);
  document.getElementById('storyModal').classList.add('hidden');
}

function sendStoryReply(e) {
  e.preventDefault();
  const input = document.getElementById('storyReplyInput');
  const text = input.value.trim();
  if (!text) return;
  const username = storiesData[activeStoryUserIdx].username;
  if (!messagesData[username]) messagesData[username] = [];
  messagesData[username].push({ from: 'me', text: `Respondeu ao story: "${text}"` });
  input.value = '';
  showToast(`Mensagem enviada para ${username}!`);
}

function openMessages(username) {
  if (username) {
    activeChatUser = username;
    if (!messagesData[username]) messagesData[username] = [];
  }
  document.getElementById('unreadBadge').classList.add('hidden');
  document.getElementById('messagesModal').classList.remove('hidden');
  renderChatUsers();
  renderChatMessages();
}

function closeMessages() {
  document.getElementById('messagesModal').classList.add('hidden');
}

function renderChatUsers() {
  const users = Object.keys(messagesData);
  const list = document.getElementById('chatUsersList');
  list.innerHTML = users.map(u => {
    const storyUser = storiesData.find(s => s.username === u);
    const avatar = storyUser ? storyUser.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop';
    const lastMsg = messagesData[u][messagesData[u].length - 1]?.text || 'Sem mensagens ainda';
    const activeClass = u === activeChatUser ? 'bg-gray-100' : 'hover:bg-gray-50';
    return `
      <button type="button" onclick="selectChatUser('${u}')" class="w-full p-3.5 flex items-center gap-3 text-left cursor-pointer ${activeClass}">
        <img src="${avatar}" alt="${u}" class="w-11 h-11 rounded-full object-cover shrink-0" />
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold truncate">${u}</p>
          <p class="text-xs text-gray-500 truncate">${lastMsg}</p>
        </div>
      </button>
    `;
  }).join('');
}

function selectChatUser(username) {
  activeChatUser = username;
  renderChatUsers();
  renderChatMessages();
}

function renderChatMessages() {
  const storyUser = storiesData.find(s => s.username === activeChatUser);
  document.getElementById('chatActiveAvatar').src = storyUser ? storyUser.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop';
  document.getElementById('chatActiveName').textContent = activeChatUser;

  const box = document.getElementById('chatMessagesBox');
  const msgs = messagesData[activeChatUser] || [];
  box.innerHTML = msgs.map(m => {
    const isMe = m.from === 'me';
    return `
      <div class="flex ${isMe ? 'justify-end' : 'justify-start'}">
        <div class="max-w-[75%] px-3.5 py-2 rounded-2xl text-sm ${
          isMe ? 'bg-blue-500 text-white rounded-br-sm' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm'
        }">
          ${m.text}
        </div>
      </div>
    `;
  }).join('');
  box.scrollTop = box.scrollHeight;
}

function sendChatMessage(e) {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  if (!messagesData[activeChatUser]) messagesData[activeChatUser] = [];
  messagesData[activeChatUser].push({ from: 'me', text });
  input.value = '';
  renderChatUsers();
  renderChatMessages();

  const targetUser = activeChatUser;
  setTimeout(() => {
    messagesData[targetUser].push({ from: 'them', text: 'Recebi sua mensagem! 👍' });
    if (!document.getElementById('messagesModal').classList.contains('hidden') && activeChatUser === targetUser) {
      renderChatUsers();
      renderChatMessages();
    } else {
      document.getElementById('unreadBadge').classList.remove('hidden');
    }
  }, 900);
}

document.getElementById('searchInput')?.addEventListener('input', renderFeed);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeStory();
    closeMessages();
  }
});

renderStories();
renderFeed();
renderSuggestions();