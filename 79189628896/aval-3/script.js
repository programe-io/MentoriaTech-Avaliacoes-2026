const contacts = [
  {
    id: "ana",
    name: "Ana",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&q=80",
    onlineText: "online",
    status: {
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      text: "Dia tranquilo perto do mar!",
      time: "Hoje, 08:20",
      seen: false
    },
    messages: [
      { from: "them", text: "Oi! Tudo bem por aí?", time: "08:45" },
      { from: "me", text: "Oi Ana! Tudo ótimo, e com você?", time: "08:46" },
      { from: "them", text: "Tudo certo! Vamos combinar aquele café hoje à tarde?", time: "08:47" }
    ],
    autoReplies: [
      "Adorei! Que horas fica bom para você?",
      "Perfeito, já anotei aqui na agenda 😊",
      "Pode mandar mensagem quando estiver saindo!"
    ]
  },
  {
    id: "lucas",
    name: "Lucas",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80",
    onlineText: "visto por último hoje às 08:10",
    status: {
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
      text: "Café passado na hora antes do trabalho.",
      time: "Hoje, 07:50",
      seen: false
    },
    messages: [
      { from: "them", text: "Você já viu as notas da reunião?", time: "08:05" }
    ],
    autoReplies: [
      "Show, valeu por avisar!",
      "Depois a gente revisa juntos."
    ]
  },
  {
    id: "marina",
    name: "Marina",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=180&q=80",
    onlineText: "online",
    status: {
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
      text: "Trilha incrível nesse fim de semana.",
      time: "Ontem, 18:30",
      seen: false
    },
    messages: [
      { from: "them", text: "Mandei as fotos da viagem no grupo!", time: "07:30" }
    ],
    autoReplies: [
      "Ficaram muito boas mesmo!",
      "Vou separar as melhores para imprimir."
    ]
  },
  {
    id: "pedro",
    name: "Pedro",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=180&q=80",
    onlineText: "visto por último ontem",
    status: {
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      text: "Ar puro na montanha.",
      time: "Ontem, 15:10",
      seen: false
    },
    messages: [
      { from: "them", text: "Bora jogar mais tarde?", time: "Ontem, 20:15" }
    ],
    autoReplies: [
      "Fechado! Te chamo quando entrar.",
      "Beleza, combinado!"
    ]
  }
];

let activeContactId = "ana";
let replyIndexMap = { ana: 0, lucas: 0, marina: 0, pedro: 0 };
let isTyping = false;

// Elementos do DOM
const btnChats = document.getElementById("btn-chats");
const btnStatus = document.getElementById("btn-status");
const contactsPanel = document.getElementById("contacts-panel");
const statusPanel = document.getElementById("status-panel");
const statusListEl = document.getElementById("status-list");
const contactSearchEl = document.getElementById("contact-search");

const chatHeaderEl = document.getElementById("chat-header");
const messagesListEl = document.getElementById("messages-list");
const messageFormEl = document.getElementById("message-form");
const messageInputEl = document.getElementById("message-input");

const statusModalEl = document.getElementById("status-modal");
const statusModalAvatarEl = document.getElementById("status-modal-avatar");
const statusModalNameEl = document.getElementById("status-modal-name");
const statusModalTimeEl = document.getElementById("status-modal-time");
const statusModalImgEl = document.getElementById("status-modal-img");
const statusModalTextEl = document.getElementById("status-modal-text");
const closeStatusBtn = document.getElementById("close-status-btn");

function nowTime() {
  return new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getActiveContact() {
  return contacts.find((c) => c.id === activeContactId) || contacts[0];
}

// Alternar entre Conversas e Status na barra lateral
btnChats.addEventListener("click", () => {
  btnChats.classList.add("active");
  btnStatus.classList.remove("active");
  contactsPanel.classList.add("active");
  statusPanel.classList.remove("active");
});

btnStatus.addEventListener("click", () => {
  btnStatus.classList.add("active");
  btnChats.classList.remove("active");
  statusPanel.classList.add("active");
  contactsPanel.classList.remove("active");
});

contactSearchEl.addEventListener("input", () => {
  renderContacts();
});

function renderContacts() {
  const query = contactSearchEl.value.trim().toLowerCase();
  const filtered = contacts.filter((c) => c.name.toLowerCase().includes(query));

  contactsPanel.innerHTML = filtered
    .map((contact) => {
      const lastMsg = contact.messages[contact.messages.length - 1];
      const preview = lastMsg
        ? `${lastMsg.from === "me" ? "Você: " : ""}${lastMsg.text}`
        : "Sem mensagens ainda";
      const time = lastMsg ? lastMsg.time : "";

      return `
        <button
          type="button"
          class="contact-item ${contact.id === activeContactId ? "active" : ""}"
          onclick="selectContact('${contact.id}')"
        >
          <img src="${contact.avatar}" alt="Foto de ${contact.name}" class="avatar" />
          <div class="contact-info">
            <div class="contact-top">
              <span class="contact-name">${contact.name}</span>
              <span class="contact-time">${time}</span>
            </div>
            <div class="contact-last">${preview}</div>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderStatusList() {
  statusListEl.innerHTML = contacts
    .map(
      (contact) => `
      <button
        type="button"
        class="status-item"
        onclick="openStatus('${contact.id}')"
      >
        <span class="status-ring ${contact.status.seen ? "seen" : ""}">
          <img src="${contact.status.image}" alt="Status de ${contact.name}" />
        </span>
        <div class="contact-info">
          <div class="contact-name">${contact.name}</div>
          <div class="contact-last">${contact.status.time}</div>
        </div>
      </button>
    `
    )
    .join("");
}

function openStatus(contactId) {
  const contact = contacts.find((c) => c.id === contactId);
  if (!contact) return;

  contact.status.seen = true;
  renderStatusList();

  statusModalAvatarEl.src = contact.avatar;
  statusModalAvatarEl.alt = contact.name;
  statusModalNameEl.textContent = contact.name;
  statusModalTimeEl.textContent = contact.status.time;
  statusModalImgEl.src = contact.status.image;
  statusModalImgEl.alt = contact.status.text;
  statusModalTextEl.textContent = contact.status.text;
  statusModalEl.hidden = false;
}

function closeStatus() {
  statusModalEl.hidden = true;
  statusModalImgEl.src = "";
}

closeStatusBtn.addEventListener("click", closeStatus);
statusModalEl.addEventListener("click", (e) => {
  if (e.target === statusModalEl) closeStatus();
});

function selectContact(contactId) {
  activeContactId = contactId;
  isTyping = false;
  renderContacts();
  renderChat();
}

function renderChat() {
  const contact = getActiveContact();

  chatHeaderEl.innerHTML = `
    <div class="chat-peer">
      <img src="${contact.avatar}" alt="Foto de ${contact.name}" class="avatar" />
      <div>
        <div class="contact-name">${contact.name}</div>
        <div class="peer-state ${isTyping ? "typing" : ""}">
          ${isTyping ? "digitando..." : contact.onlineText}
        </div>
      </div>
    </div>
    <button
      type="button"
      class="simulate-btn"
      onclick="receiveMessageFromContact('${contact.id}')"
    >
      Simular mensagem de ${contact.name}
    </button>
  `;

  messagesListEl.innerHTML = contact.messages
    .map(
      (msg) => `
      <div class="bubble ${msg.from === "me" ? "outgoing" : "incoming"}">
        <div>${msg.text}</div>
        <div class="bubble-meta">
          <span>${msg.time}</span>
          ${msg.from === "me" ? "<span>✓✓</span>" : ""}
        </div>
      </div>
    `
    )
    .join("");

  messagesListEl.scrollTop = messagesListEl.scrollHeight;
}

function receiveMessageFromContact(contactId, customText = null) {
  const contact = contacts.find((c) => c.id === contactId);
  if (!contact) return;

  const idx = replyIndexMap[contactId] % contact.autoReplies.length;
  const text = customText || contact.autoReplies[idx];
  replyIndexMap[contactId] += 1;

  contact.messages.push({
    from: "them",
    text,
    time: nowTime()
  });

  renderContacts();
  if (contact.id === activeContactId) {
    renderChat();
  }
}

messageFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = messageInputEl.value.trim();
  if (!text) return;

  const targetContact = getActiveContact();
  targetContact.messages.push({
    from: "me",
    text,
    time: nowTime()
  });

  messageInputEl.value = "";
  isTyping = true;
  renderContacts();
  renderChat();

  const responderId = targetContact.id;
  setTimeout(() => {
    isTyping = false;
    receiveMessageFromContact(responderId);
  }, 1100);
});

renderContacts();
renderStatusList();
renderChat();