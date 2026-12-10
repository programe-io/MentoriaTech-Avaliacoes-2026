var FAIXAS=[
     {max:18.5,nome:"Abaixo do peso",cor:"var(--low)",txt:"Seu peso está abaixo do recomendado. Vale procurar um profissional de saúde para avaliar a alimentação e a necessidade de ganho de massa."},
      {max:25,nome:"Peso normal",cor:"var(--ok)",txt:"Peso dentro da faixa considerada saudável. Mantenha alimentação equilibrada e atividade física regular."},
       {max:30,nome:"Sobrepeso",cor:"var(--warn)",txt:"Há excesso de peso. Ajustes na alimentação e mais atividade física ajudam a reduzir riscos cardiovasculares."},
        {max:35,nome:"Obesidade grau I",cor:"var(--ob)",txt:"Risco aumentado de doenças como diabetes e hipertensão. Recomenda-se acompanhamento profissional."},
         {max:40,nome:"Obesidade grau II",cor:"var(--ob3)",txt:"Risco alto para a saúde. É importante acompanhamento médico e nutricional."},
          {max:999,nome:"Obesidade grau III",cor:"var(--ob3)",txt:"Risco muito alto para a saúde. Procure acompanhamento médico com urgência."}
          ];
          var KEY="imc_pacientes_v1",dados=[],pendente=null;
          var $=function(i){return document.getElementById(i)};
          function carregar(){try{var s=localStorage.getItem(KEY);dados=s?JSON.parse(s):[]}catch(e){dados=[]}if(!Array.isArray(dados))dados=[]}
          function salvar(){try{localStorage.setItem(KEY,JSON.stringify(dados))}catch(e){}}
          function num(v){return parseFloat(String(v).replace(",",".").trim())}
          function faixa(imc){for(var i=0;i<FAIXAS.length;i++)if(imc<FAIXAS[i].max)return i;return 5}
          function f1(n){return n.toFixed(1).replace(".",",")}
          function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
          function pesoIdeal(h){return f1(18.5*h*h)+" a "+f1(24.9*h*h)+" kg"}
          function calcular(){
            var nome=$("nome").value.trim(),p=num($("peso").value),h=num($("alt").value);
              if(nome.length<2)return{erro:"Informe o nome do paciente (mínimo 2 letras)."};
                if(!(p>=2&&p<=400))return{erro:"Peso inválido. Use um valor entre 2 e 400 kg."};
                  if(h>=30&&h<=250)h=h/100;
                    if(!(h>=0.5&&h<=2.5))return{erro:"Altura inválida. Ex.: 1,70 (metros) ou 170 (cm)."};
                      var imc=p/(h*h);
                        return{p:{id:Date.now()+Math.floor(Math.random()*1000),nome:nome,peso:p,altura:h,imc:imc,data:new Date().toISOString()}};
                        }
                        function mostrar(p){
                          var i=faixa(p.imc),fx=FAIXAS[i],pos=Math.max(0,Math.min(100,(p.imc-15)/(45-15)*100));
                            $("resCard").hidden=false;
                              $("res").style.borderLeftColor=fx.cor;
                                $("res").innerHTML='<div class="sub" style="color:var(--mut)">'+esc(p.nome)+' · '+f1(p.peso)+' kg · '+p.altura.toFixed(2).replace(".",",")+' m</div>'
                                  +'<div class="big">'+f1(p.imc)+' <span class="tag" style="background:'+fx.cor+'">'+fx.nome+'</span></div>'
                                    +'<p>'+fx.txt+'</p>'
                                      +'<div class="scale"><i style="background:var(--low)"></i><i style="background:var(--ok)"></i><i style="background:var(--warn)"></i><i style="background:var(--ob)"></i><i style="background:var(--ob3)"></i></div>'
                                        +'<div class="mark"><span style="left:'+pos+'%"></span></div>'
                                          +'<p class="sub" style="color:var(--mut);margin:6px 0 0">Faixa de peso ideal para esta altura: <b>'+pesoIdeal(p.altura)+'</b>. O IMC é uma referência geral e não substitui avaliação profissional.</p>';
                                          }
                                          function stats(){
                                            var n=dados.length,m=n?dados.reduce(function(a,d){return a+d.imc},0)/n:0,c={};
                                              dados.forEach(function(d){var k=faixa(d.imc);c[k]=(c[k]||0)+1});
                                                var top=-1,tv=0;for(var k in c)if(c[k]>tv){tv=c[k];top=+k}
                                                  $("stats").innerHTML='<div class="stat"><b>'+n+'</b><span>Pacientes</span></div>'
                                                    +'<div class="stat"><b>'+(n?f1(m):"–")+'</b><span>IMC médio</span></div>'
                                                      +'<div class="stat"><b>'+(n?f1(Math.min.apply(null,dados.map(function(d){return d.imc}))):"–")+'</b><span>Menor IMC</span></div>'
                                                        +'<div class="stat"><b>'+(n?f1(Math.max.apply(null,dados.map(function(d){return d.imc}))):"–")+'</b><span>Maior IMC</span></div>'
                                                          +'<div class="stat"><b style="font-size:1rem">'+(top>=0?FAIXAS[top].nome:"–")+'</b><span>Mais comum</span></div>';
                                                          }
                                                          function lista(){
                                                            var q=$("busca").value.trim().toLowerCase(),f=$("filtro").value,o=$("ordem").value;
                                                              var v=dados.filter(function(d){return(!q||d.nome.toLowerCase().indexOf(q)>-1)&&(f===""||faixa(d.imc)==f)});
                                                                v.sort(function(a,b){return o==="nome"?a.nome.localeCompare(b.nome,"pt-BR"):o==="imcAsc"?a.imc-b.imc:o==="imcDesc"?b.imc-a.imc:b.id-a.id});
                                                                  if(!v.length){$("lista").innerHTML='<div class="empty">'+(dados.length?"Nenhum paciente encontrado.":"Nenhum paciente cadastrado ainda.")+'</div>'}
                                                                    else $("lista").innerHTML=v.map(function(d){
                                                                        var fx=FAIXAS[faixa(d.imc)],conf=pendente===d.id;
                                                                            return '<div class="item"><div class="imc" style="color:'+fx.cor+'">'+f1(d.imc)+'</div>'
                                                                                +'<div class="info"><div class="nm">'+esc(d.nome)+'</div><div class="sub">'+f1(d.peso)+' kg · '+d.altura.toFixed(2).replace(".",",")+' m · '+new Date(d.data).toLocaleDateString("pt-BR")+'</div>'
                                                                                    +'<span class="tag" style="background:'+fx.cor+'">'+fx.nome+'</span></div>'
                                                                                        +(conf?'<div class="confirm">Apagar este paciente? <button class="del" data-ok="'+d.id+'">Sim, apagar</button><button class="sec" data-no="1" style="padding:7px 12px">Cancelar</button></div>'
                                                                                            :'<div><button class="sec" data-ver="'+d.id+'" style="padding:7px 12px;font-size:.85rem">Detalhes</button> <button class="del" data-del="'+d.id+'">Apagar</button></div>')+'</div>';
                                                                                              }).join("");
                                                                                                $("rodape").innerHTML=dados.length?'<button class="sec" id="tudo" type="button">'+(pendente==="all"?"Confirmar: apagar todos":"Apagar todos")+'</button>':"";
                                                                                                }
                                                                                                function render(){stats();lista()}
                                                                                                $("filtro").innerHTML='<option value="">Todas as classificações</option>'+FAIXAS.map(function(x,i){return'<option value="'+i+'">'+x.nome+'</option>'}).join("");
                                                                                                $("f").addEventListener("submit",function(e){
                                                                                                  e.preventDefault();var r=calcular();
                                                                                                    if(r.erro){$("err").textContent=r.erro;return}
                                                                                                      $("err").textContent="";dados.push(r.p);salvar();mostrar(r.p);
                                                                                                        $("nome").value="";$("peso").value="";$("alt").value="";$("nome").focus();render();
                                                                                                        });
                                                                                                        $("limpa").onclick=function(){$("nome").value="";$("peso").value="";$("alt").value="";$("err").textContent="";$("resCard").hidden=true};
                                                                                                        ["busca","filtro","ordem"].forEach(function(i){$(i).addEventListener("input",lista)});
                                                                                                        $("lista").addEventListener("click",function(e){
                                                                                                          var t=e.target,a;
                                                                                                            if(a=t.getAttribute("data-del")){pendente=+a;lista()}
                                                                                                              else if(t.getAttribute("data-no")){pendente=null;lista()}
                                                                                                                else if(a=t.getAttribute("data-ok")){dados=dados.filter(function(d){return d.id!=a});pendente=null;salvar();render()}
                                                                                                                  else if(a=t.getAttribute("data-ver")){var d=dados.filter(function(x){return x.id==a})[0];if(d){mostrar(d);window.scrollTo({top:0,behavior:"smooth"})}}
                                                                                                                  });
                                                                                                                  $("rodape").addEventListener("click",function(e){
                                                                                                                    if(e.target.id!=="tudo")return;
                                                                                                                      if(pendente==="all"){dados=[];pendente=null;salvar();$("resCard").hidden=true;render()}
                                                                                                                        else{pendente="all";lista();setTimeout(function(){if(pendente==="all"){pendente=null;lista()}},5000)}
                                                                                                                        });
                                                                                                                        $("tema").onclick=function(){var r=document.documentElement,d=r.getAttribute("data-theme");
                                                                                                                          var esc=matchMedia("(prefers-color-scheme:dark)").matches;
                                                                                                                            r.setAttribute("data-theme",(d?d==="dark":esc)?"light":"dark")};
                                                                                                                            carregar();render();
]