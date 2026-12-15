// --- ESTADO INICIAL E PERSISTÊNCIA (LOCALSTORAGE) ---
const defaultProfile = {
    name: "Camila Flor",
    bio: "Explorando momentos, natureza e fotografia 🌸",
    avatar: "https://unsplash.com",
    myStory: null
};

const defaultPosts = [
    {
        id: 1,
        caption: "A beleza está nos pequenos detalhes da natureza. 🌼✨",
        image: "https://unsplash.com",
        filter: "none",
        time: "Hoje",
        likes: 12,
        liked: false,
        saved: false,
        comments: []
    }
];

let userProfile = JSON.parse(localStorage.getItem('florsoci_profile')) || defaultProfile;
let posts = JSON.parse(localStorage.getItem('florsoci_posts')) || defaultPosts;
let currentTab = 'all';
let selectedImageBase64 = null;
let currentFilter = 'none';
let storyTimer = null;

function saveData() {
    try {
        localStorage.setItem('florsoci_profile', JSON.stringify(userProfile));
        localStorage.setItem('florsoci_posts', JSON.stringify(posts));
    } catch (e) {
        alert("Aviso: A imagem é muito grande para o armazenamento local do navegador. Tente uma foto mais leve.");
    }
}

// --- INICIALIZAÇÃO DA INTERFACE ---
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('florsoci_theme') === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('themeToggle').textContent = '☀️';
    }
    updateProfileUI();
    renderFeed();
});

// --- MODO ESCURO ---
function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    document.getElementById('themeToggle').textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('florsoci_theme', isDark ? 'dark' : 'light');
}

// --- CRIAR E VISUALIZAR PRÓPRIO STORY ---
document.getElementById('storyUploadInput').addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            userProfile.myStory = e.target.result;
            saveData();
            updateProfileUI();
            openStory(userProfile.name, userProfile.myStory);
        };
        reader.readAsDataURL(file);
    }
});

function viewMyStory() {
    if (userProfile.myStory) {
        openStory(userProfile.name, userProfile.myStory);
    } else {
        document.getElementById('storyUploadInput').click();
    }
}

function openStory(userName, imageUrl) {
    const modal = document.getElementById('storyModal');
    const progressFill = document.querySelector('.story-progress-fill');
    
    document.getElementById('storyUser').textContent = userName;
    document.getElementById('storyImage').src = imageUrl;
    modal.classList.remove('hidden');
    
    progressFill.style.transition = 'none';
    progressFill.style.width = '0%';
    
    setTimeout(() => {
        progressFill.style.transition = 'width 4s linear';
        progressFill.style.width = '100%';
    }, 50);

    clearTimeout(storyTimer);
    storyTimer = setTimeout(closeStory, 4050);
}

function closeStory() {
    clearTimeout(storyTimer);
    document.getElementById('storyModal').classList.add('hidden');
}

// --- UPLOAD E FILTROS DE POST ---
const imageInput = document.getElementById('imageInput');
const fileNameSpan = document.getElementById('fileName');
const previewContainer = document.getElementById('previewContainer');
const imagePreview = document.getElementById('imagePreview');

imageInput.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
        fileNameSpan.textContent = file.name;
        const reader = new FileReader();
        reader.onload = function (e) {
            selectedImageBase64 = e.target.result;
            imagePreview.src = selectedImageBase64;
            previewContainer.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }
});

function applyFilter(filterValue, button) {
    currentFilter = filterValue;
    imagePreview.style.filter = filterValue;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}

function clearImage() {
    selectedImageBase64 = null;
    currentFilter = 'none';
    imageInput.value = '';
    imagePreview.style.filter = 'none';
    fileNameSpan.textContent = 'Nenhuma foto selecionada';
    previewContainer.classList.add('hidden');
    document.querySelectorAll('.filter-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === 0);
    });
}

// --- PUBLICAR POST ---
document.getElementById('publishBtn').addEventListener('click', () => {
    const caption = document.getElementById('captionInput').value.trim();

    if (!selectedImageBase64 && caption === '') {
        alert('Escolha uma foto ou escreva uma legenda para publicar!');
        return;
    }

    const newPost = {
        id: Date.now(),
        caption: caption,
        image: selectedImageBase64,
        filter: currentFilter,
        time: "Agora mesmo",
        likes: 0,
        liked: false,
        saved: false,
        comments: []
    };

    posts.unshift(newPost);
    saveData();
    renderFeed();

    document.getElementById('captionInput').value = '';
    clearImage();
});

// --- RENDERIZAR FEED E GALERIA ---
function switchTab(tab) {
    currentTab = tab;
    document.getElementById('tabAll').classList.toggle('active', tab === 'all');
    document.getElementById('tabSaved').classList.toggle('active', tab === 'saved');
    renderFeed();
}

function renderFeed() {
    const feed = document.getElementById('feed');
    const gallery = document.getElementById('profileGallery');
    feed.innerHTML = '';
    gallery.innerHTML = '';

    document.getElementById('postCount').textContent = posts.length;
    document.getElementById('savedCount').textContent = posts.filter(p => p.saved).length;

    posts.forEach(post => {
        if (post.image) {
            const thumb = document.createElement('img');
            thumb.src = post.image;
            thumb.style.filter = post.filter;
            gallery.appendChild(thumb);
        }
    });

    const filteredPosts = currentTab === 'saved' ? posts.filter(p => p.saved) : posts;

    if (filteredPosts.length === 0) {
        feed.innerHTML = `<div class="empty-state">${currentTab === 'saved' ? 'Nenhuma publicação salva ainda. Clique em 📑 Salvar para guardar suas favoritas.' : 'Nenhuma publicação no feed.'}</div>`;
        return;
    }

    filteredPosts.forEach(post => {
        const postArticle = document.createElement('article');
        postArticle.classList.add('post-card');

        const imageHTML = post.image 
            ? `<img src="${post.image}" alt="Foto" class="post-image" style="filter: ${post.filter}">` 
            : '';

        const commentsHTML = (post.comments || []).map(c => 
            `<div class="comment-item"><strong>${escapeHTML(userProfile.name)}:</strong> ${escapeHTML(c)}</div>`
        ).join('');

        postArticle.innerHTML = `
            <div class="post-header">
                <div class="post-author-info">
                    <img src="${userProfile.avatar}" class="avatar-small">
                    <div>
                        <strong>${escapeHTML(userProfile.name)}</strong>
                        <span class="post-time">${post.time}</span>
                    </div>
                </div>
                <button class="delete-post-btn" onclick="deletePost(${post.id})" title="Excluir publicação">🗑️</button>
            </div>
            ${imageHTML}
            <div class="post-body">
                <div class="post-actions">
                    <div class="left-actions">
                        <button class="action-btn" onclick="toggleLike(${post.id})">${post.liked ? '❤️' : '🤍'} ${post.likes}</button>
                        <button class="action-btn" onclick="focusComment(this)">💬 Comentar</button>
                    </div>
                    <button class="action-btn" onclick="toggleSave(${post.id})" title="Salvar publicação">
                        ${post.saved ? '🔖 Salvo' : '📑 Salvar'}
                    </button>
                </div>
                <p class="post-caption"><strong>${escapeHTML(userProfile.name)}</strong> ${escapeHTML(post.caption)}</p>
                <div class="comments-list">${commentsHTML}</div>
                <div class="comment-box">
                    <input type="text" placeholder="Adicione um comentário..." onkeypress="addComment(event, ${post.id}, this)">
                </div>
            </div>
        `;
        feed.appendChild(postArticle);
    });
}

// --- AÇÕES DOS POSTS ---
function toggleLike(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        saveData();
        renderFeed();
    }
}

function toggleSave(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.saved = !post.saved;
        saveData();
        renderFeed();
    }
}

function deletePost(id) {
    if (confirm('Deseja realmente excluir esta publicação?')) {
        posts = posts.filter(p => p.id !== id);
        saveData();
        renderFeed();
    }
}

function focusComment(btn) {
    btn.closest('.post-card').querySelector('.comment-box input').focus();
}

function addComment(event, id, input) {
    if (event.key === 'Enter' && input.value.trim() !== '') {
        const post = posts.find(p => p.id === id);
        if (post) {
            post.comments.push(input.value.trim());
            saveData();
            renderFeed();
        }
    }
}

// --- EDIÇÃO DE PERFIL ---
function openProfileModal() {
    document.getElementById('editNameInput').value = userProfile.name;
    document.getElementById('editBioInput').value = userProfile.bio;
document.getElementById('profileModal').classList.remove('hidden');
}
function closeProfileModal() {
document.getElementById('profileModal').classList.add('hidden');
}
function saveProfile() {
const newName = document.getElementById('editNameInput').value.trim();
const newBio = document.getElementById('editBioInput').value.trim();
const avatarFile = document.getElementById('editAvatarInput').files[0];
if (newName) userProfile.name = newName;
if (newBio) userProfile.bio = newBio;
if (avatarFile) {
const reader = new FileReader();
reader.onload = function (e) {
userProfile.avatar = e.target.result;
saveData();
updateProfileUI();
renderFeed();
};
reader.readAsDataURL(avatarFile);
} else {
saveData();
updateProfileUI();
renderFeed();
}
closeProfileModal();
}
function updateProfileUI() {
document.getElementById('displayName').textContent = userProfile.name;
document.getElementById('displayBio').textContent = userProfile.bio;
document.getElementById('displayAvatar').src = userProfile.avatar;
document.getElementById('myStoryAvatar').src = userProfile.avatar;
}
function escapeHTML(str) {
const map = {
'&': '&',
'<': '<',
'>': '>',
'"': ' " ',
"'": ':' 
};
return str.replace(/[&<>"']/g, function(m) { return map[m]; });
}