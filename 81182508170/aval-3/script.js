const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2200); };

// Likes, saves, comments and follows work locally in this demo.
$$(".like-btn").forEach(btn => btn.addEventListener("click", () => {
  btn.classList.toggle("liked");
  const post=btn.closest(".post");
  const count=$(".likes-count",post);
  const base=Number(count.dataset.base || count.textContent.replace(/\D/g,"")) || 0;
  count.dataset.base=base;
  const current=Number(count.dataset.current || base);
  const next=btn.classList.contains("liked") ? current+1 : Math.max(0,current-1);
  count.dataset.current=next;
  count.textContent=next.toLocaleString("pt-BR")+" curtidas";
}));
$$(".save-btn").forEach(btn=>btn.addEventListener("click",()=>{btn.classList.toggle("saved");toast(btn.classList.contains("saved")?"Publicação salva":"Publicação removida dos salvos")}));
$$(".comment-focus").forEach(btn=>btn.addEventListener("click",()=>btn.closest(".post").querySelector(".comment-form input").focus()));
$$(".share-btn").forEach(btn=>btn.addEventListener("click",async()=>{const url=location.href;try{if(navigator.share) await navigator.share({title:"Publicação",url});else if(navigator.clipboard){await navigator.clipboard.writeText(url);toast("Link copiado!") }else toast("Compartilhamento indisponível neste navegador");}catch(e){} }));
$$(".comment-form").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();const input=$("input",form);const value=input.value.trim();if(!value)return;const item=document.createElement("p");item.className="comment-item";const name=document.createElement("strong");name.textContent="seu_usuario ";item.append(name,document.createTextNode(value));form.previousElementSibling.append(item);input.value="";toast("Comentário publicado")}));
$$(".follow-btn").forEach(btn=>btn.addEventListener("click",()=>{const following=btn.textContent==="Seguindo";btn.textContent=following?"Seguir":"Seguindo";btn.style.color=following?"":"#8e8e8e"}));
$$(".story").forEach(story=>story.addEventListener("click",()=>toast("Story de "+story.dataset.story)));
$("#storyNext").addEventListener("click",()=>$("#stories").scrollBy({left:220,behavior:"smooth"}));
$$(".more-btn").forEach(btn=>btn.addEventListener("click",()=>toast("Mais opções da publicação")));

// Search filters visible posts by username or caption.
$("#searchInput").addEventListener("input",e=>{const q=e.target.value.toLowerCase().trim();$$(".post").forEach(post=>post.hidden=!post.textContent.toLowerCase().includes(q));});

// Create post modal with local image preview and publication.
const modal=$("#createModal"), fileInput=$("#imageFile"), preview=$("#imagePreview"), caption=$("#captionInput"), publish=$("#publishPost");
let selectedImage="";
function openModal(){modal.classList.remove("hidden")}
function closeModal(){modal.classList.add("hidden");}
$("#openCreate").addEventListener("click",openModal);
$("#mobileCreate").addEventListener("click",openModal);
$(".close-modal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
caption.addEventListener("input",()=>{$("#charCount").textContent=caption.value.length.toLocaleString("pt-BR")+"/2.200"});
fileInput.addEventListener("change",()=>{const file=fileInput.files[0];if(!file)return;if(!file.type.startsWith("image/")){toast("Escolha um arquivo de imagem");return}selectedImage=URL.createObjectURL(file);preview.innerHTML="";const img=document.createElement("img");img.src=selectedImage;img.alt="Prévia da publicação";preview.append(img);publish.disabled=false;});
publish.addEventListener("click",()=>{if(!selectedImage)return;const post=document.createElement("article");post.className="post";const username=$("#newUsername").value.trim()||"seu_usuario";const safeCaption=caption.value;post.innerHTML=`<div class="post-header"><img class="avatar" src="https://i.pravatar.cc/100?img=12" alt=""><div class="post-user"><strong></strong><span>Agora mesmo</span></div><button class="more-btn" aria-label="Mais opções"><i class="fa-solid fa-ellipsis"></i></button></div><img class="post-image" alt="Nova publicação"><div class="post-actions"><div><button class="action-btn like-btn"><i class="fa-regular fa-heart"></i></button><button class="action-btn comment-focus"><i class="fa-regular fa-comment"></i></button><button class="action-btn share-btn"><i class="fa-regular fa-paper-plane"></i></button></div><button class="action-btn save-btn"><i class="fa-regular fa-bookmark"></i></button></div><div class="post-info"><strong class="likes-count">0 curtidas</strong><p class="caption"></p><button class="view-comments">Ver comentários</button><div class="comments-list"></div><form class="comment-form"><input placeholder="Adicione um comentário..."><button type="submit">Publicar</button></form><small>AGORA MESMO</small></div>`;$(".post-user strong",post).textContent=username;$(".post-image",post).src=selectedImage;const p=$(".caption",post);const strong=document.createElement("strong");strong.textContent=username+" ";p.append(strong,document.createTextNode(safeCaption));$("#posts").prepend(post);wirePost(post);closeModal();caption.value="";$("#charCount").textContent="0/2.200";fileInput.value="";selectedImage="";preview.innerHTML='<i class="fa-regular fa-images"></i><p>Adicione uma foto para começar</p><label class="choose-file">Selecionar do computador<input type="file" id="imageFile" accept="image/*"></label>'; // rebind the replacement input
$("#imageFile",preview).addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;selectedImage=URL.createObjectURL(f);preview.innerHTML="";const im=document.createElement("img");im.src=selectedImage;preview.append(im);publish.disabled=false;});
publish.disabled=true;toast("Sua publicação foi adicionada ao feed");});
function wirePost(post){$(".like-btn",post).addEventListener("click",()=>{$(".like-btn",post).classList.toggle("liked");const count=$(".likes-count",post);count.textContent=$(".like-btn",post).classList.contains("liked")?"1 curtida":"0 curtidas"});$(".save-btn",post).addEventListener("click",e=>{e.currentTarget.classList.toggle("saved");toast("Publicação atualizada")});$(".comment-focus",post).addEventListener("click",()=>$(".comment-form input",post).focus());$(".comment-form",post).addEventListener("submit",e=>{e.preventDefault();const input=$("input",e.currentTarget);if(!input.value.trim())return;const p=document.createElement("p");p.className="comment-item";p.textContent="seu_usuario: "+input.value;$(".comments-list",post).append(p);input.value=""});$(".share-btn",post).addEventListener("click",()=>toast("Link da publicação pronto para compartilhar"));$(".more-btn",post).addEventListener("click",()=>toast("Mais opções da publicação"));}
$$("[data-nav]").forEach(btn=>btn.addEventListener("click",()=>{if(btn.dataset.nav!=="home")toast("Área de "+btn.dataset.nav+" — demonstração visual");}));
