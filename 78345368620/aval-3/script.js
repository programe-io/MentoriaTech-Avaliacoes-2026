// ===== Dados iniciais =====
var me = "voce";
var nextId = 10;
var pendingImg = "";
var posts = [
  {id:1, user:"salgados.elisabet", emoji:"🥟", bg:"#f4a261", leg:"Quentinhos e crocantes! Peça já 😋", likes:128, liked:false, saved:false, coms:[{u:"ana", t:"Amei! 😍"}]},
    {id:2, user:"maria_silva", emoji:"🌅", bg:"#ff9a8b", leg:"Pôr do sol no Piauí", likes:54, liked:false, saved:false, coms:[]},
      {id:3, user:"joao.dev", emoji:"💻", bg:"#6a8dff", leg:"Codando o dia todo", likes:31, liked:false, saved:false, coms:[{u:"lia", t:"Bora!"}]},
        {id:4, user:"lia", emoji:"🐶", bg:"#84fab0", leg:"Meu cachorro é o melhor", likes:77, liked:false, saved:false, coms:[]}
        ];
        var following = {};
        var stories = [["🥟","salgados.elisabet"],["🌅","maria_silva"],["💻","joao.dev"],["🐶","lia"],["🍕","pizzaria"],["⚽","futebol"]];

        function $(id){return document.getElementById(id);}
        function esc(s){return String(s).replace(/[&<>"]/g, function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
        function media(p){return p.img ? '<img alt="" src="' + p.img + '">' : p.emoji;}

        // ===== Login =====
        $("enter").onclick = function(){
          var n = $("user").value.trim().replace(/[^\w.]/g, "");
            me = n || "voce";
              $("login").hidden = true;
                $("app").hidden = false;
                  show("home");
                  };
                  $("user").addEventListener("keydown", function(e){ if(e.key === "Enter") $("enter").click(); });

                  // ===== Tema =====
                  $("themeBtn").onclick = function(){
                    var r = document.documentElement;
                      var dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
                        r.dataset.theme = dark ? "light" : "dark";
                        };

                        // ===== Navegação =====
                        function show(v){
                          ["home","explore","create","profile"].forEach(function(n){ $("v-" + n).hidden = n !== v; });
                            document.querySelectorAll("nav button").forEach(function(b){ b.classList.toggle("on", b.dataset.v === v); });
                              if(v === "home") renderFeed();
                                if(v === "explore") renderGrid($("exploreGrid"), posts);
                                  if(v === "profile") renderProfile();
                                    window.scrollTo(0, 0);
                                    }
                                    document.querySelector("nav").addEventListener("click", function(e){
                                      var b = e.target.closest("button");
                                        if(b) show(b.dataset.v);
                                        });

                                        // ===== Stories =====
                                        $("stories").innerHTML = stories.map(function(s, i){
                                          return '<button class="st" data-i="' + i + '"><div class="ring"><div>' + s[0] + '</div></div>' + s[1].slice(0, 10) + '</button>';
                                          }).join("");
                                          var storyTimer;
                                          $("stories").addEventListener("click", function(e){
                                            var b = e.target.closest(".st");
                                              if(!b) return;
                                                var s = stories[+b.dataset.i];
                                                  $("semoji").textContent = s[0];
                                                    $("sinfo").textContent = s[1];
                                                      $("storyView").hidden = false;
                                                        var f = $("barFill");
                                                          f.className = "";
                                                            void f.offsetWidth;
                                                              f.className = "run";
                                                                clearTimeout(storyTimer);
                                                                  storyTimer = setTimeout(closeStory, 4000);
                                                                  });
                                                                  function closeStory(){ clearTimeout(storyTimer); $("storyView").hidden = true; }
                                                                  $("storyView").onclick = closeStory;

                                                                  // ===== Feed =====
                                                                  function renderFeed(){
                                                                    $("feed").innerHTML = posts.map(function(p, i){
                                                                        var mine = p.user === me;
                                                                            return '<article class="post" data-i="' + i + '">' +
                                                                                  '<div class="ph"><div class="av">' + (p.emoji || "🙂") + '</div><b>' + esc(p.user) + '</b>' +
                                                                                        (mine ? '<button class="lk" data-a="del">Excluir</button>' : '<button class="lk" data-a="seg">' + (following[p.user] ? "Seguindo" : "Seguir") + '</button>') + '</div>' +
                                                                                              '<div class="pic" style="background:' + p.bg + '">' + media(p) + '<span class="heart" id="h' + p.id + '">❤️</span></div>' +
                                                                                                    '<div class="acts"><button data-a="like">' + (p.liked ? "❤️" : "🤍") + '</button><button data-a="foco">💬</button>' +
                                                                                                          '<button class="r" data-a="save">' + (p.saved ? "🔖" : "🏷️") + '</button></div>' +
                                                                                                                '<div class="meta"><b>' + p.likes + ' curtidas</b><br><b>' + esc(p.user) + '</b> ' + esc(p.leg) + '</div>' +
                                                                                                                      p.coms.map(function(c){ return '<div class="cm"><b>' + esc(c.u) + '</b> ' + esc(c.t) + '</div>'; }).join("") +
                                                                                                                            '<div class="add"><input placeholder="Adicione um comentário..." maxlength="120"><button class="lk" data-a="com">Publicar</button></div></article>';
                                                                                                                              }).join("") || '<p class="pad">Nenhuma publicação ainda.</p>';
                                                                                                                              }
                                                                                                                              function toggleLike(i){
                                                                                                                                var p = posts[i];
                                                                                                                                  p.liked = !p.liked;
                                                                                                                                    p.likes += p.liked ? 1 : -1;
                                                                                                                                      renderFeed();
                                                                                                                                      }
                                                                                                                                      $("feed").addEventListener("click", function(e){
                                                                                                                                        var el = e.target.closest("[data-a]");
                                                                                                                                          if(!el) return;
                                                                                                                                            var post = el.closest(".post"), i = +post.dataset.i, a = el.dataset.a, p = posts[i];
                                                                                                                                              if(a === "like") toggleLike(i);
                                                                                                                                                else if(a === "save"){ p.saved = !p.saved; renderFeed(); }
                                                                                                                                                  else if(a === "seg"){ following[p.user] = !following[p.user]; renderFeed(); }
                                                                                                                                                    else if(a === "del"){ posts.splice(i, 1); renderFeed(); }
                                                                                                                                                      else if(a === "foco") post.querySelector("input").focus();
                                                                                                                                                        else if(a === "com"){
                                                                                                                                                            var t = post.querySelector("input").value.trim();
                                                                                                                                                                if(t){ p.coms.push({u:me, t:t}); renderFeed(); }
                                                                                                                                                                  }
                                                                                                                                                                  });
                                                                                                                                                                  $("feed").addEventListener("dblclick", function(e){
                                                                                                                                                                    var pic = e.target.closest(".pic");
                                                                                                                                                                      if(!pic) return;
                                                                                                                                                                        var i = +pic.closest(".post").dataset.i, id = posts[i].id;
                                                                                                                                                                          if(!posts[i].liked) toggleLike(i);
                                                                                                                                                                            var h = $("h" + id);
                                                                                                                                                                              if(h){ h.classList.add("on"); setTimeout(function(){ h.classList.remove("on"); }, 600); }
                                                                                                                                                                              });

                                                                                                                                                                              // ===== Explorar e Perfil =====
                                                                                                                                                                              function renderGrid(el, list){
                                                                                                                                                                                el.innerHTML = list.map(function(p){
                                                                                                                                                                                    return '<button class="tile" style="background:' + p.bg + '">' + media(p) + '</button>';
                                                                                                                                                                                      }).join("") || '<p class="pad">Sem publicações.</p>';
                                                                                                                                                                                      }
                                                                                                                                                                                      function renderProfile(){
                                                                                                                                                                                        var mine = posts.filter(function(p){ return p.user === me; });
                                                                                                                                                                                          var seg = Object.keys(following).filter(function(k){ return following[k]; }).length;
                                                                                                                                                                                            $("pname").textContent = me;
                                                                                                                                                                                              $("counts").innerHTML = '<span><b>' + mine.length + '</b> posts</span><span><b>0</b> seguidores</span><span><b>' + seg + '</b> seguindo</span>';
                                                                                                                                                                                                renderGrid($("profGrid"), mine);
                                                                                                                                                                                                }

                                                                                                                                                                                                // ===== Criar publicação =====
                                                                                                                                                                                                $("file").addEventListener("change", function(){
                                                                                                                                                                                                  var f = this.files[0];
                                                                                                                                                                                                    if(!f) return;
                                                                                                                                                                                                      var r = new FileReader();
                                                                                                                                                                                                        r.onload = function(){
                                                                                                                                                                                                            pendingImg = r.result;
                                                                                                                                                                                                                $("preview").innerHTML = '<img alt="" src="' + pendingImg + '">';
                                                                                                                                                                                                                  };
                                                                                                                                                                                                                    r.readAsDataURL(f);
                                                                                                                                                                                                                    });
                                                                                                                                                                                                                    $("publish").onclick = function(){
                                                                                                                                                                                                                      var cores = ["#f6d365","#a1c4fd","#fbc2eb","#84fab0","#fccb90"];
                                                                                                                                                                                                                        var em = ["📸","🍔","🌴","🎉","🐱","🚗"];
                                                                                                                                                                                                                          posts.unshift({id:nextId++, user:me, emoji:em[Math.floor(Math.random() * em.length)], bg:cores[Math.floor(Math.random() * cores.length)],
                                                                                                                                                                                                                              img:pendingImg, leg:$("cap").value.trim() || "Nova publicação", likes:0, liked:false, saved:false, coms:[]});
                                                                                                                                                                                                                                pendingImg = "";
                                                                                                                                                                                                                                  $("cap").value = "";
                                                                                                                                                                                                                                    $("file").value = "";
                                                                                                                                                                                                                                      $("preview").textContent = "📷";
                                                                                                                                                                                                                                        show("home");
                                                                                                                                                                                                                                        };