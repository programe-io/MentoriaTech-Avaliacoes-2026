let pessoas = JSON.parse(localStorage.getItem("pessoas_imc")) || [];
let editandoId = null;
let filtro = "todas";
let busca = "";
let ordenar = "codigo";

const form = document.getElementById("form-pessoa");
const tbody = document.getElementById("tbody");
const erro = document.getElementById("erro");
const sucesso = document.getElementById("sucesso");

function salvar(){ localStorage.setItem("pessoas_imc", JSON.stringify(pessoas)); }
function mostrarErro(m){ erro.textContent="❌ "+m; erro.hidden=false; sucesso.hidden=true; }
function mostrarSucesso(m){ sucesso.textContent="✅ "+m; sucesso.hidden=false; erro.hidden=true; }
function limparMsg(){ erro.hidden=true; sucesso.hidden=true; }
function formatar(v){ return v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}); }
function calcularIMC(p,a){ return p/(a*a); }
function classificar(imc){
  if(imc<18.5) return {texto:"Abaixo do peso", classe:"abaixo"};
    if(imc<25) return {texto:"Peso normal", classe:"normal"};
      if(imc<30) return {texto:"Sobrepeso", classe:"sobrepeso"};
        return {texto:"Obesidade", classe:"obesidade"};
        }
        function proximoCodigo(){
          let maior=0; pessoas.forEach(p=>{ if(p.codigo>maior) maior=p.codigo; });
            return maior+1;
            }

            function render(){
              tbody.innerHTML="";
                let lista = [...pessoas];
                  if(filtro!=="todas") lista = lista.filter(p=>classificar(calcularIMC(p.peso,p.altura)).texto===filtro);
                    if(busca) lista = lista.filter(p=>p.nome.toLowerCase().includes(busca.toLowerCase()));
                      if(ordenar==="nome") lista.sort((a,b)=>a.nome.localeCompare(b.nome));
                        if(ordenar==="imc-maior") lista.sort((a,b)=>calcularIMC(b.peso,b.altura)-calcularIMC(a.peso,a.altura));
                          if(ordenar==="imc-menor") lista.sort((a,b)=>calcularIMC(a.peso,a.altura)-calcularIMC(b.peso,b.altura));
                            if(ordenar==="codigo") lista.sort((a,b)=>a.codigo-b.codigo);

                              let total = pessoas.length;
                                let soma = 0;
                                  pessoas.forEach(p=> soma += calcularIMC(p.peso,p.altura));
                                    let mediaGeral = total ? soma/total : 0;
                                      let normais = pessoas.filter(p=>classificar(calcularIMC(p.peso,p.altura)).texto==="Peso normal").length;
                                        let alerta = total - normais;
                                          let perc = total ? Math.round((normais/total)*100) : 0;

                                            document.getElementById("totalPessoas").textContent = total;
                                              document.getElementById("mediaIMC").textContent = total ? formatar(mediaGeral) : "0";
                                                document.getElementById("totalNormal").textContent = normais;
                                                  document.getElementById("totalAlerta").textContent = alerta;
                                                    document.getElementById("resumo").textContent = `${total} pessoas cadastradas | Mostrando ${lista.length}`;
                                                      document.getElementById("barraProgresso").style.width = perc+"%";
                                                        document.getElementById("porcentagem").textContent = perc+"% estão com peso normal";

                                                          if(lista.length===0){
                                                              let tr=document.createElement("tr");
                                                                  let td=document.createElement("td");
                                                                      td.colSpan=8; td.textContent="Nenhuma pessoa encontrada. Cadastre a primeira acima!";
                                                                          tr.appendChild(td); tbody.appendChild(tr); return;
                                                                            }

                                                                              lista.forEach(p=>{
                                                                                  let imc=calcularIMC(p.peso,p.altura);
                                                                                      let c=classificar(imc);
                                                                                          let tr=document.createElement("tr");
                                                                                              tr.innerHTML=`<td><b>#${p.codigo}</b></td><td>${p.nome}</td><td>${p.idade||"-"}</td><td>${formatar(p.peso)} kg</td><td>${formatar(p.altura)} m</td><td><b>${formatar(imc)}</b></td><td><span class="selo ${c.classe}">${c.texto}</span></td>`;
                                                                                                  let td=document.createElement("td");
                                                                                                      td.innerHTML=`<button class="btn-editar" data-acao="editar" data-id="${p.codigo}">Editar</button> <button class="btn-excluir" data-acao="excluir" data-id="${p.codigo}">Excluir</button>`;
                                                                                                          tr.appendChild(td); tbody.appendChild(tr);
                                                                                                            });
                                                                                                            }

                                                                                                            form.addEventListener("submit", e=>{
                                                                                                              e.preventDefault();
                                                                                                                let nome=document.getElementById("nome").value.trim();
                                                                                                                  let peso=parseFloat(document.getElementById("peso").value);
                                                                                                                    let altura=parseFloat(document.getElementById("altura").value);
                                                                                                                      let idade=document.getElementById("idade").value;
                                                                                                                        if(!nome){ mostrarErro("Preencha o nome"); return; }
                                                                                                                          if(!peso||peso<=0||peso>300){ mostrarErro("Peso inválido"); return; }
                                                                                                                            if(!altura||altura<=0||altura>2.5){ mostrarErro("Altura inválida"); return; }
                                                                                                                              limparMsg();
                                                                                                                                if(editandoId){
                                                                                                                                    let p=pessoas.find(x=>x.codigo===editandoId);
                                                                                                                                        p.nome=nome; p.peso=peso; p.altura=altura; p.idade=idade;
                                                                                                                                            editandoId=null;
                                                                                                                                                mostrarSucesso("Pessoa atualizada com sucesso!");
                                                                                                                                                  } else {
                                                                                                                                                      pessoas.push({codigo:proximoCodigo(), nome, peso, altura, idade});
                                                                                                                                                          mostrarSucesso("Pessoa cadastrada com sucesso!");
                                                                                                                                                            }
                                                                                                                                                              salvar(); render(); form.reset();
                                                                                                                                                              });

                                                                                                                                                              document.getElementById("busca").addEventListener("input", e=>{ busca=e.target.value; render(); });
                                                                                                                                                              document.getElementById("filtro").addEventListener("change", e=>{ filtro=e.target.value; render(); });
                                                                                                                                                              document.getElementById("ordenar").addEventListener("change", e=>{ ordenar=e.target.value; render(); });
                                                                                                                                                              document.getElementById("btn-limpar").addEventListener("click", ()=>{
                                                                                                                                                                if(confirm("Tem certeza que quer apagar tudo?")){
                                                                                                                                                                    pessoas=[]; salvar(); render(); mostrarSucesso("Lista limpa!");
                                                                                                                                                                      }
                                                                                                                                                                      });

                                                                                                                                                                      tbody.addEventListener("click", e=>{
                                                                                                                                                                        let btn=e.target.closest("button"); if(!btn) return;
                                                                                                                                                                          let id=Number(btn.dataset.id);
                                                                                                                                                                            if(btn.dataset.acao==="excluir"){
                                                                                                                                                                                if(confirm("Excluir essa pessoa?")){
                                                                                                                                                                                      pessoas=pessoas.filter(p=>p.codigo!==id);
                                                                                                                                                                                            salvar(); render();
                                                                                                                                                                                                }
                                                                                                                                                                                                  }
                                                                                                                                                                                                    if(btn.dataset.acao==="editar"){
                                                                                                                                                                                                        let p=pessoas.find(x=>x.codigo===id);
                                                                                                                                                                                                            document.getElementById("nome").value=p.nome;
                                                                                                                                                                                                                document.getElementById("peso").value=p.peso;
                                                                                                                                                                                                                    document.getElementById("altura").value=p.altura;
                                                                                                                                                                                                                        document.getElementById("idade").value=p.idade||"";
                                                                                                                                                                                                                            editandoId=id;
                                                                                                                                                                                                                                window.scrollTo({top:0, behavior:"smooth"});
                                                                                                                                                                                                                                    mostrarSucesso("Editando: "+p.nome+" - altere e clique em Salvar");
                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                      });

                                                                                                                                                                                                                                      render();