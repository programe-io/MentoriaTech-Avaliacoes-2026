let alunos = JSON.parse(localStorage.getItem("alunos_turma")) || [];
let editandoId = null;
let filtro = "todos";
let busca = "";
let ordenar = "id";

const form = document.getElementById("form-aluno");
const tbody = document.getElementById("tbody");
const erro = document.getElementById("erro");
const sucesso = document.getElementById("sucesso");

function salvar(){ localStorage.setItem("alunos_turma", JSON.stringify(alunos)); }
function mostrarErro(m){ erro.textContent="❌ "+m; erro.hidden=false; sucesso.hidden=true; }
function mostrarSucesso(m){ sucesso.textContent="✅ "+m; sucesso.hidden=false; erro.hidden=true; }
function limparMsg(){ erro.hidden=true; sucesso.hidden=true; }
function formatar(v){ return v.toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1}); }
function media(n1,n2,n3){ return (n1+n2+n3)/3; }
function situacao(m){
  if(m>=7) return {texto:"Aprovado", classe:"aprovado"};
    if(m>=5) return {texto:"Recuperação", classe:"recuperacao"};
      return {texto:"Reprovado", classe:"reprovado"};
      }
      function proximoId(){
        let maior=0; alunos.forEach(a=>{ if(a.id>maior) maior=a.id; });
          return maior+1;
          }

          function render(){
            tbody.innerHTML="";
              let lista = [...alunos];
                if(filtro!=="todos") lista = lista.filter(a=>situacao(media(a.n1,a.n2,a.n3)).texto===filtro);
                  if(busca) lista = lista.filter(a=>a.nome.toLowerCase().includes(busca.toLowerCase()));
                    if(ordenar==="nome") lista.sort((a,b)=>a.nome.localeCompare(b.nome));
                      if(ordenar==="media-maior") lista.sort((a,b)=>media(b.n1,b.n2,b.n3)-media(a.n1,a.n2,a.n3));
                        if(ordenar==="media-menor") lista.sort((a,b)=>media(a.n1,a.n2,a.n3)-media(b.n1,b.n2,b.n3));
                          if(ordenar==="id") lista.sort((a,b)=>a.id-b.id);

                            let total = alunos.length;
                              let soma = 0;
                                alunos.forEach(a=> soma += media(a.n1,a.n2,a.n3));
                                  let mediaTurma = total ? soma/total : 0;
                                    let aprovados = alunos.filter(a=>media(a.n1,a.n2,a.n3)>=7).length;
                                      let outros = total - aprovados;
                                        let perc = total ? Math.round((aprovados/total)*100) : 0;

                                          document.getElementById("totalAlunos").textContent = total;
                                            document.getElementById("mediaTurma").textContent = total ? formatar(mediaTurma) : "0";
                                              document.getElementById("totalAprovados").textContent = aprovados;
                                                document.getElementById("totalReprovados").textContent = outros;
                                                  document.getElementById("resumo").textContent = `${total} alunos | Mostrando ${lista.length}`;
                                                    document.getElementById("barraProgresso").style.width = perc+"%";
                                                      document.getElementById("porcentagem").textContent = perc+"% aprovados";

                                                        if(lista.length===0){
                                                            let tr=document.createElement("tr");
                                                                let td=document.createElement("td");
                                                                    td.colSpan=8; td.textContent="Nenhum aluno encontrado. Cadastre o primeiro acima!";
                                                                        tr.appendChild(td); tbody.appendChild(tr); return;
                                                                          }

                                                                            lista.forEach(a=>{
                                                                                let m = media(a.n1,a.n2,a.n3);
                                                                                    let s = situacao(m);
                                                                                        let tr=document.createElement("tr");
                                                                                            tr.innerHTML=`<td><b>#${a.id}</b></td><td>${a.nome}</td><td>${formatar(a.n1)}</td><td>${formatar(a.n2)}</td><td>${formatar(a.n3)}</td><td><b>${formatar(m)}</b></td><td><span class="selo ${s.classe}">${s.texto}</span></td>`;
                                                                                                let td=document.createElement("td");
                                                                                                    td.innerHTML=`<button class="btn-editar" data-acao="editar" data-id="${a.id}">Editar</button> <button class="btn-excluir" data-acao="excluir" data-id="${a.id}">Excluir</button>`;
                                                                                                        tr.appendChild(td); tbody.appendChild(tr);
                                                                                                          });
                                                                                                          }

                                                                                                          form.addEventListener("submit", e=>{
                                                                                                            e.preventDefault();
                                                                                                              let nome=document.getElementById("nome").value.trim();
                                                                                                                let n1=parseFloat(document.getElementById("nota1").value);
                                                                                                                  let n2=parseFloat(document.getElementById("nota2").value);
                                                                                                                    let n3=parseFloat(document.getElementById("nota3").value);
                                                                                                                      if(!nome){ mostrarErro("Preencha o nome"); return; }
                                                                                                                        if(isNaN(n1)||n1<0||n1>10){ mostrarErro("Nota 1 inválida (0 a 10)"); return; }
                                                                                                                          if(isNaN(n2)||n2<0||n2>10){ mostrarErro("Nota 2 inválida (0 a 10)"); return; }
                                                                                                                            if(isNaN(n3)||n3<0||n3>10){ mostrarErro("Nota 3 inválida (0 a 10)"); return; }
                                                                                                                              limparMsg();
                                                                                                                                if(editandoId){
                                                                                                                                    let a=alunos.find(x=>x.id===editandoId);
                                                                                                                                        a.nome=nome; a.n1=n1; a.n2=n2; a.n3=n3;
                                                                                                                                            editandoId=null;
                                                                                                                                                mostrarSucesso("Aluno atualizado!");
                                                                                                                                                  } else {
                                                                                                                                                      alunos.push({id:proximoId(), nome, n1, n2, n3});
                                                                                                                                                          mostrarSucesso("Aluno cadastrado!");
                                                                                                                                                            }
                                                                                                                                                              salvar(); render(); form.reset();
                                                                                                                                                              });

                                                                                                                                                              document.getElementById("busca").addEventListener("input", e=>{ busca=e.target.value; render(); });
                                                                                                                                                              document.getElementById("filtro").addEventListener("change", e=>{ filtro=e.target.value; render(); });
                                                                                                                                                              document.getElementById("ordenar").addEventListener("change", e=>{ ordenar=e.target.value; render(); });
                                                                                                                                                              document.getElementById("btn-limpar").addEventListener("click", ()=>{
                                                                                                                                                                if(confirm("Apagar tudo?")){
                                                                                                                                                                    alunos=[]; salvar(); render(); mostrarSucesso("Lista limpa!");
                                                                                                                                                                      }
                                                                                                                                                                      });

                                                                                                                                                                      tbody.addEventListener("click", e=>{
                                                                                                                                                                        let btn=e.target.closest("button"); if(!btn) return;
                                                                                                                                                                          let id=Number(btn.dataset.id);
                                                                                                                                                                            if(btn.dataset.acao==="excluir"){
                                                                                                                                                                                if(confirm("Excluir esse aluno?")){
                                                                                                                                                                                      alunos=alunos.filter(a=>a.id!==id);
                                                                                                                                                                                            salvar(); render();
                                                                                                                                                                                                }
                                                                                                                                                                                                  }
                                                                                                                                                                                                    if(btn.dataset.acao==="editar"){
                                                                                                                                                                                                        let a=alunos.find(x=>x.id===id);
                                                                                                                                                                                                            document.getElementById("nome").value=a.nome;
                                                                                                                                                                                                                document.getElementById("nota1").value=a.n1;
                                                                                                                                                                                                                    document.getElementById("nota2").value=a.n2;
                                                                                                                                                                                                                        document.getElementById("nota3").value=a.n3;
                                                                                                                                                                                                                            editandoId=id;
                                                                                                                                                                                                                                window.scrollTo({top:0, behavior:"smooth"});
                                                                                                                                                                                                                                    mostrarSucesso("Editando: "+a.nome);
                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                      });

                                                                                                                                                                                                                                      render();