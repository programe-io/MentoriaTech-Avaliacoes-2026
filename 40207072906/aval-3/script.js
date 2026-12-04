(function(){
      var KEY="imc-pessoas";
        var pessoas=[];
          try{var s=localStorage.getItem(KEY);if(s)pessoas=JSON.parse(s)||[];}catch(e){pessoas=[];}

            function salvarLocal(){try{localStorage.setItem(KEY,JSON.stringify(pessoas));}catch(e){}}
              function num(v){return parseFloat(String(v).replace(",","."));}
                function categoria(i){
                    if(i<18.5)return"Abaixo do peso";
                        if(i<25)return"Peso normal";
                            if(i<30)return"Sobrepeso";
                                if(i<35)return"Obesidade grau I";
                                    if(i<40)return"Obesidade grau II";
                                        return"Obesidade grau III";
                                          }
                                            function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!==undefined)e.textContent=txt;return e;}

                                              function render(){
                                                  var ul=document.getElementById("lista");
                                                      ul.innerHTML="";
                                                          document.getElementById("vazio").style.display=pessoas.length?"none":"block";
                                                              pessoas.forEach(function(p,idx){
                                                                    var li=el("li");
                                                                          var info=el("div","info");
                                                                                info.appendChild(el("div","name",p.nome));
                                                                                      info.appendChild(el("div","meta",p.idade+" anos · "+p.altura.toFixed(2)+" m · "+p.peso+" kg"));
                                                                                            var imc=el("div","imc");
                                                                                                  imc.appendChild(el("b","",p.imc.toFixed(1)));
                                                                                                        imc.appendChild(el("div","cat",categoria(p.imc)));
                                                                                                              var del=el("button","del","Remover");
                                                                                                                    del.type="button";
                                                                                                                          del.addEventListener("click",function(){pessoas.splice(idx,1);salvarLocal();render();});
                                                                                                                                li.appendChild(info);li.appendChild(imc);li.appendChild(del);
                                                                                                                                      ul.appendChild(li);
                                                                                                                                          });
                                                                                                                                            }

                                                                                                                                              function salvar(){
                                                                                                                                                  var nome=document.getElementById("nome").value.trim();
                                                                                                                                                      var idade=parseInt(document.getElementById("idade").value,10);
                                                                                                                                                          var altura=num(document.getElementById("altura").value);
                                                                                                                                                              var peso=num(document.getElementById("peso").value);
                                                                                                                                                                  var erro=document.getElementById("erro");
                                                                                                                                                                      if(!nome){erro.textContent="Informe o nome.";return;}
                                                                                                                                                                          if(!(idade>=0&&idade<=120)){erro.textContent="Informe uma idade válida.";return;}
                                                                                                                                                                              if(!(altura>0.5&&altura<3)){erro.textContent="Informe a altura em metros, por exemplo 1.75.";return;}
                                                                                                                                                                                  if(!(peso>1&&peso<500)){erro.textContent="Informe o peso em kg, por exemplo 70.";return;}
                                                                                                                                                                                      erro.textContent="";
                                                                                                                                                                                          pessoas.unshift({nome:nome,idade:idade,altura:altura,peso:peso,imc:peso/(altura*altura)});
                                                                                                                                                                                              salvarLocal();render();
                                                                                                                                                                                                  ["nome","idade","altura","peso"].forEach(function(id){document.getElementById(id).value="";});
                                                                                                                                                                                                      document.getElementById("nome").focus();
                                                                                                                                                                                                        }

                                                                                                                                                                                                          document.getElementById("salvar").addEventListener("click",salvar);
                                                                                                                                                                                                            document.querySelectorAll("input").forEach(function(i){
                                                                                                                                                                                                                i.addEventListener("keydown",function(e){if(e.key==="Enter")salvar();});
                                                                                                                                                                                                                  });
                                                                                                                                                                                                                    render();
                                                                                                                                                                                                                    })();
})