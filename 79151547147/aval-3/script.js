!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Clone Instagram</title>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
     <link href="https://cdn.boxicons.com/3.0.8/fonts/basic/boxicons.min.css" rel="stylesheet">
</head>
     <body class="min-h-screen bg-gray-100 text-slate-900">

        <header class="sticky top-0 z-50 bg-white border-b border-gray-200">
           <div class="max-w-5xl mx-auto px-4">
            <div class="flex items-center justify-between h-14 md:h-16">

                <h1 class="text-xl font-semibold">Instagram</h1>
          
                <button class="md:hidden">
                    <i class="bx bx-menu"></i>
                </button>

                <div class="hidden md:flex items-center">
                  <div class="relative">
                      <input type="text" class="w-64 h-9 
                      bg-gray-100 pr-4 pl-4 rounded-lg text-sm">
                  </div>
                </div>

                <div class="hidden md:flex items-center gap-5">

                    <button class="flex items-center">
                           <i class=" bx bx-home text-xl"></i>
                      </button>

                      <button class="flex items-center">
                           <i class="bx bx-search text-xl"></i>
                      </button>

                      <button class="flex items-center">
                           <i class="bx bx-plus text-xl"></i>
                      </button>

                      <button class="flex items-center">
                           <i class="bx bx-heart text-xl"></i>
                      </button>

                      <button class="flex items-center">
                           <i class="bx bx-user text-xl"></i>
                      </button>

                      <button class="w-7 h-7 rounded-full bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                      </button>

                </div>

            </div>
           </div>
        </header>
    
        <main class="max-w-5xl mx-auto px-4 py-4 pb-20 md:px-8 md:py-8">
            <div class="flex gap-8">

              <div class="flex-1 max-w-lg mx-auto md:mx-0">


                <section class="bg-white border border-gray-200
                rounded-lg p-4 mb-4">

                <div class="flex items-center gap-6 overflow-x-auto">

                    <div class="flex flex-col items-center flex-shrink-0">

                   <div class="w-16 h-16 rounded-full p-0.5 bg-gray-100 
                   md:w-20 md:h-20">
                     <div class="w-full h-full rounded-full p-0.5 bg-white">
                       <div class="w-full h-full rounded-full bg-gray-100 
                        flex items-center justify-center">

                        <span class="text-2xl text-gray-500">
                          +
                        </span>

                       </div>
                     </div>
                   </div>

                   <span class="text-xs mt-2 w-16 text-center md:w-20">Você</span>

                </div>

                <div class="flex flex-col items-center flex-shrink-0">
                    <div class="w-16 h-16 rounded-full p-0.5 bg-gray-100
                    md:w-20 md:h-20">
                     <div class="w-full h-full rounded-full p-0.5 bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                    <div class="w-full h-full rounded-full bg-white-100 
                    flex items-center justify-center">

                          <img class="w-full h-full object-cover rounded-full" 
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIZAc02mLohdiwAwi_pdBHyprJQFMv7DIk9Hz6GTjLNiYRFxMc-oWbF01Q&s=10

                       </div>
                     </div>
                   </div>
                   <span class="text-xs mt-1 w-16 text-center md:w-20">theulyn reis </span>
                  </div>

                  <div class="flex flex-col items-center flex-shrink-0">
                    <div class="w-16 h-16 rounded-full p-0.5 bg-gray-100
                    md:w-20 md:h-20">
                     <div class="w-full h-full rounded-full p-0.5 bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                    <div class="w-full h-full rounded-full bg-white-100 
                    flex items-center justify-center">

                          <img class="w-full h-full object-cover rounded-full" 
                          src="data:image/jpeg;base64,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">

                       </div>
                     </div>
                   </div>
                   <span class="text-xs mt-1 w-16 text-center md:w-20">bruna marquezine</span>
                  </div>

                  <div class="flex flex-col items-center flex-shrink-0">
                    <div class="w-16 h-16 rounded-full p-0.5 bg-gray-100
                    md:w-20 md:h-20">
                     <div class="w-full h-full rounded-full p-0.5 bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                    <div class="w-full h-full rounded-full bg-white-100 
                    flex items-center justify-center">

                          <img class="w-full h-full object-cover rounded-full" 
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxJ-WXGuTgW9ttgiXvS3kcD5ZJLHGvDchgALqhcrpfJQ&s=10"

                       </div>
                     </div>
                   </div>
                   <span class="text-xs mt-1 w-16 text-center md:w-20">jade picon</span>
                  </div>

                  <div class="flex flex-col items-center flex-shrink-0">
                    <div class="w-16 h-16 rounded-full p-0.5 bg-gray-100
                    md:w-20 md:h-20">
                     <div class="w-full h-full rounded-full p-0.5 bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                    <div class="w-full h-full rounded-full bg-white-100 
                    flex items-center justify-center">

                          <img class="w-full h-full object-cover rounded-full" 
                           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtFMydfyHBTOAWiRQ5f_HL0sW4meJdu98B7VSQOKk6CYuVzQyE0iCN86XS&s=10"
                       </div>
                     </div>
                   </div>
                   <span class="text-xs mt-1 w-16 text-center md:w-20">simone mendes</span>
                  </div>

                </div>


                </section>

                <article class="bg-white border border-gray-200 rounded-lg mb-4">
                    
                    <header class="flex items-center justify-between p-3">

                        <div class="flex items-center gap-3">
                            
                    <div class="w-10 h-10 rounded-full p-0.5 bg-gray-100">
                     <div class="w-full h-full rounded-full p-0.5 bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                    <div class="w-full h-full rounded-full bg-white-100 
                    flex items-center justify-center">

                          <img class="w-full h-full object-cover rounded-full" 
                          src="data:image/webp;base64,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">

                       </div>
                     </div>
                   </div>

                      <div >
                          <p class="text-sm font-semibold">ana castela</p>
                          <p class="text-xs text-gray-500">londrina/PR</p>
                     </div>

                     </div>

                      <button>
                          <i class="bx bx-dots-horizontal-rounded"></i>
                      </button>

                    </header>

                    <div class="bg-gray-100 relative">

                      <img class="w-full h-full object-cover"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrzSqa20yCJ5UaFop9RSUbzDAosf5zZbeAV1O0i_c9PA&s=10"
                      alt="new post">

                    </div>

                    <div class="p-3">
                       
                      <div class="flex items-center justify-between mb-3">

                        
                        <div class="flex items-center gap-4">

                            <button>
                              <i class="bx bx-heart text-2xl"></i>
                            </button>

                            <button>
                              <i class="bx bx-message-circle text-2xl"></i>
                            </button>

                            <button>
                              <i class="bx bx-send text-2xl"></i>
                            </button>



                        </div>
                        
                         <button>
                          <i class="bx bx-bookmark text-2xl"></i>
                        </button>

                      </div>
                      
                        <p class="font-semibold text-sm mb-2">
                        1.234 curtidas
                    </p>

                    <p class="text-sm">

                       <span class="font-semibold">boiadeira_oficial</span>
                       <span class="text-slate-900/90">
                        mais uma noite em claro.
                        #boiadeiraoficial #ana
                       </span>

                    </p>

                    <button class="text-sm text-gray-500 mt-1">
                          Ver todos os meus 42 comentarios
                    </button>

                    <p class="text-xs text-gray-500 mt-2 uppercase">
                      há 2 horas
                    </p>

                    </div>

        

                </article>

                <article class="bg-white border border-gray-200 rounded-lg mb-4">
                    
                    <header class="flex items-center justify-between p-3">

                        <div class="flex items-center gap-3">
                            
                    <div class="w-10 h-10 rounded-full p-0.5 bg-gray-100">
                     <div class="w-full h-full rounded-full p-0.5 bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                    <div class="w-full h-full rounded-full bg-white-100 
                    flex items-center justify-center">

                          <img class="w-full h-full object-cover rounded-full" 
                          src="https://i.metroimg.com/dHuycoKeAhH_f5CH-m5rHnnUw91XtEByvLr_7kUHIxc/rs:fill:1200:1200:1/g:no/q:85/f:webp/plain/https://images.metroimg.com/2026/09/virginia-fonseca-brega.jpg">

                       </div>
                     </div>
                   </div>

                      <div >
                          <p class="text-sm font-semibold">Virginia.fonseca</p>
                          <p class="text-xs text-gray-500">Goiania</p>
                     </div>

                     </div>

                      <button>
                          <i class="bx bx-dots-horizontal-rounded"></i>
                      </button>

                    </header>

                    <div class="bg-gray-100 relative">

                      <img class="w-full h-full object-cover"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqntU-aXZZHitKClvgovizUyazXRvKINEYmVb1JbasVg&s=10"
                      alt="new post">

                    </div>

                    <div class="p-3">
                       
                      <div class="flex items-center justify-between mb-3">

                        
                        <div class="flex items-center gap-4">

                            <button>
                              <i class="bx bx-heart text-2xl"></i>
                            </button>

                            <button>
                              <i class="bx bx-message-circle text-2xl"></i>
                            </button>

                            <button>
                              <i class="bx bx-send text-2xl"></i>
                            </button>



                        </div>
                        
                         <button>
                          <i class="bx bx-bookmark text-2xl"></i>
                        </button>

                      </div>
                      
                        <p class="font-semibold text-sm mb-2">
                        4.234 curtidas
                    </p>

                    <p class="text-sm">

                       <span class="font-semibold">virginia</span>
                       <span class="text-slate-900/90">
                        brasil❤️
                        #virginia <div id="brasileirao">
                       </span>

                    </p>

                    <button class="text-sm text-gray-500 mt-1">
                          Ver todos os meus 567 comentarios
                    </button>

                    <p class="text-xs text-gray-500 mt-2 uppercase">
                      há 5 horas
                    </p>

                    </div>

        

                </article>

                <article class="bg-white border border-gray-200 rounded-lg mb-4">
                    
                    <header class="flex items-center justify-between p-3">

                        <div class="flex items-center gap-3">
                            
                    <div class="w-10 h-10 rounded-full p-0.5 bg-gray-100">
                     <div class="w-full h-full rounded-full p-0.5 bg-gradient-to-br 
                     from-pink-500 via-red-500 to-yellom-500">
                    <div class="w-full h-full rounded-full bg-white-100 
                    flex items-center justify-center">

                          <img class="w-full h-full object-cover rounded-full" 
                          src="https://s2-g1.glbimg.com/xbJ9-81-jW6RtWACCMTlo-8EZ8s=/0x131:1066x1248/1008x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2022/G/5/2n5DSUTqK8sLGGcUtkmw/simoneses.jpeg">

                       </div>
                     </div>
                   </div>

                      <div >
                          <p class="text-sm font-semibold">simone</p>
                          <p class="text-xs text-gray-500">São Paulo/SP</p>
                     </div>

                     </div>

                      <button>
                          <i class="bx bx-dots-horizontal-rounded"></i>
                      </button>

                    </header>

                    <div class="bg-gray-100 relative">

                      <img class="w-full h-full object-cover"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDK-WnDplWCnc-SQGUVhFbQlmNP5ROd1rGRyaBInKYKg&s=10"
                      alt="new post">

                    </div>

                    <div class="p-3">
                       
                      <div class="flex items-center justify-between mb-3">

                        
                        <div class="flex items-center gap-4">

                            <button>
                              <i class="bx bx-heart text-2xl"></i>
                            </button>

                            <button>
                              <i class="bx bx-message-circle text-2xl"></i>
                            </button>

                            <button>
                              <i class="bx bx-send text-2xl"></i>
                            </button>



                        </div>
                        
                         <button>
                          <i class="bx bx-bookmark text-2xl"></i>
                        </button>

                      </div>
                      
                        <p class="font-semibold text-sm mb-2">
                        10.034 curtidas
                    </p>

                    <p class="text-sm">

                       <span class="font-semibold">simone_ oficial</span>
                       <span class="text-slate-900/90">
                        simone🤍
                        #simone#show
                       </span>

                    </p>

                    <button class="text-sm text-gray-500 mt-1">
                          Ver todos os meus 987 comentarios
                    </button>

                    <p class="text-xs text-gray-500 mt-2 uppercase">
                      há 9 horas
                    </p>

                    </div>

        

                </article>

              </div>

              <nav class="fixed bottom-0 left-0 right-0 bg-white
              border-t border-gray-200 z-50 md:hidden">
                    
                  <div class="flex items-center justify-around px-4">
                    
                      <button class="p-2">
                           <i class=" bx bx-home text-2xl"></i>
                      </button>

                      <button class="p-2">
                           <i class="bx bx-search text-2xl"></i>
                      </button>

                      <button class="p-2">
                           <i class="bx bx-plus text-2xl"></i>
                      </button>

                      <button class="p-2">
                           <i class="bx bx-heart text-2xl"></i>
                      </button>

                      <button class="p-2">
                           <i class="bx bx-user text-2xl"></i>
                      </button>


                  </div>

              </nav>

              <aside class="hidden md:block w-80 flex-shrink-0">
                
                  <div class="sticky top-20">

                    <div class="flex items-center justify-between mb-3">

                      <div class="flex items-center gap-3">

                        <img class="w-14 h-14 object-cover rounded-full"
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS61ZDB5c6Pln_-tOz2ZYbf794FI_sHoE9Hbd72XU_LHqERoeLvPkvrsEli&s=10">

                        <div>
                          <p class="text-sm font-semibold">
                            theulyn_reis
                          </p>
                          <p class="text-sm text-gray-500">
                           theulyn reis
                          </p>
                        </div>

                      </div>

                      <button class="text-blue-500 text-sm font-semibold">
                        Trocar
                      </button>

                       </div>

                       <div class="mb-4">

                        <div class="flex items-center justify-between mb-4">

                          <span class="text-sm font-semibold text-gray-500">
                            Sugestões para voce
                          </span>

                          <button class="text-xs font-semibold">
                            Ver Tudo
                          </button>

                        </div>

                    </div>

                    <div class="flex flex-col gap-3">

                      <div class="flex items-center justify-between">

                        <div class="flex items-center gap-3">

                          <img class="w-8 h-8 rounded-full object-cover"
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxwwgYRqyfMtI9KwwyNwaBEAJMBUHLK36tlcVWmpYNsA&s=10" alt="Imagem do amigo">
                           
                           <div>
                          <p class="text-sm font-semibold">
                            Justin Bieber
                          </p>
                          <p class="text-sm text-gray-500">
                            Sugerido para você
                          </p>
                           </div>

                        </div>

                         <button class="text-blue-500 text-xs font-semibold">
                          Seguir
                         </button>


                      </div>

                    </div>

                            
                     <div class="flex items-center justify-between">

                        <div class="flex items-center gap-3">

                          <img class="w-8 h-8 rounded-full object-cover"
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsxRnRfyNOSufkZHW-ZP0G__guPQetRdA_BNiReIma3w&s=10" alt="Imagem do amigo">
                           
                           <div>
                          <p class="text-sm font-semibold">
                            Antonela
                          </p>
                          <p class="text-sm text-gray-500">
                            Sugerido para você
                          </p>
                           </div>

                        </div>

                         <button class="text-blue-500 text-xs font-semibold">
                          Seguir
                         </button>


                      </div>

                    </div>

    


                    <div class="mt-8">
                      
                      <p class="text-xs text-gray-500/60">
                       Sobre • Ajuda • Imprensa • API • Carreiras Termos • Localizações • Idioma
                      </p>

                      <p class="text-xs text-gray-500/60 mt-4">
                        © 2026 INSTAGRAM CLONE – AULA TAILWIND
                      </p>

                    </div>

                      </div>

                    </div>

                    

                  </div>



              </aside>


            </div>

        </main>

</body>
</html>