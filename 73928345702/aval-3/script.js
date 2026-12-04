var hist = [];
var imcAtual = "";
var classeAtual = "";

function calcular(){
  var n = document.getElementById("nome").value;
    var p = parseFloat(document.getElementById("peso").value);
      var a = parseFloat(document.getElementById("altura").value);

        if(a > 3) a = a / 100;

          var imc = p / (a * a);
            imcAtual = imc.toFixed(2);

              var c = "";
                if(imc < 18.5) c = "Abaixo do peso";
                  else if(imc < 25) c = "Peso normal";
                    else if(imc < 30) c = "Sobrepeso";
                      else c = "Obesidade";

                        classeAtual = c;

                          document.getElementById("resultado").innerHTML = "Ola " + n + "! Seu IMC e " + imcAtual + " - " + c;
                          }

                          function salvar(){
                            if(imcAtual == ""){
                                alert("Calcula primeiro");
                                    return;
                                      }
                                        var n = document.getElementById("nome").value;
                                          hist.push(n + " - IMC " + imcAtual + " - " + classeAtual);
                                            document.getElementById("historico").innerHTML = hist.join("<br>");
                                            }

                                            function apagar(){
                                              hist = [];
                                                imcAtual = "";
                                                  classeAtual = "";
                                                    document.getElementById("historico").innerHTML = "";
                                                      document.getElementById("resultado").innerHTML = "";
                                                        alert("Historico apagado!");
                                                        }