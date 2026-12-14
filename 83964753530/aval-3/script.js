<!DOCTYPE html>
<html lang="pt-BR" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Introdução à Web e à Internet • Aula 01</title>
  <!-- Tailwind CSS via CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Fonte Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <!-- Ícones Lucide -->
  <script src="https://unpkg.com/lucide@latest"></script>

  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            slate: {
              950: '#060913',
            },
          },
          animation: {
            'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            'float': 'float 6s ease-in-out infinite',
          },
          keyframes: {
            float: {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-6px)' },
            }
          }
        },
      },
    };
  </script>

  <style>
    /* Efeitos visuais personalizados para fundo e partículas */
    body {
      background-color: #060913;
      color: #f1f5f9;
      background-image: 
        radial-gradient(circle at 15% 15%, rgba(6, 182, 212, 0.08) 0%, transparent 40%),
        radial-gradient(circle at 85% 30%, rgba(99, 102, 241, 0.08) 0%, transparent 45%),
        radial-gradient(circle at 50% 85%, rgba(16, 185, 129, 0.06) 0%, transparent 45%);
    }

    .bg-grid {
      background-size: 36px 36px;
      background-image: 
        linear-gradient(to right, rgba(148, 163, 184, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(148, 163, 184, 0.04) 1px, transparent 1px);
    }

    /* Animação do pacote na simulação Cliente-Servidor */
    @keyframes packet-travel-right {
      0% { left: 8%; opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
      15% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { left: 92%; opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }

    @keyframes packet-travel-left {
      0% { left: 92%; opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
      15% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { left: 8%; opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }

    .animate-request {
      animation: packet-travel-right 1.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    .animate-response {
      animation: packet-travel-left 1.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    /* Ocultar scrollbar horizontal mantendo funcionalidade */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="bg-grid min-h-screen antialiased selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">

  <!-- Barra de Navegação Fixa (Header) -->
  <header class="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo e Título -->
        <a href="#topo" class="flex items-center gap-3 group">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <i data-lucide="globe" class="w-5 h-5 text-white"></i>
          </div>
          <div>
            <span class="font-bold text-sm sm:text-base tracking-tight text-white block leading-none">Aula 01 • Fundamentos</span>
            <span class="text-[11px] font-mono text-cyan-400">WEB &amp; INTERNET LAB</span>
          </div>
        </a>

        <!-- Navegação Desktop -->
        <nav class="hidden md:flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <a href="#modulo-1" class="nav-link px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">1. Internet vs Web</a>
          <a href="#modulo-2" class="nav-link px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">2. Linha do Tempo</a>
          <a href="#modulo-3" class="nav-link px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">3. Infraestrutura</a>
          <a href="#modulo-4" class="nav-link px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">4. Cliente-Servidor</a>
          <a href="#modulo-5" class="nav-link px-3 py-1.5 rounded-lg text-xs font-medium text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 transition-colors">5. Quiz</a>
        </nav>

        <!-- Botão Menu Mobile / Progresso -->
        <div class="flex items-center gap-2">
          <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span id="header-progress">5 Módulos</span>
          </div>
          <button id="mobile-menu-btn" aria-label="Abrir menu" class="md:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Menu Mobile Dropdown -->
      <div id="mobile-menu" class="hidden md:hidden pb-4 pt-2 border-t border-slate-800/80 space-y-1">
        <a href="#modulo-1" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-cyan-400">1. Internet vs. Web</a>
        <a href="#modulo-2" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-cyan-400">2. Linha do Tempo da Internet</a>
        <a href="#modulo-3" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-cyan-400">3. Infraestrutura &amp; Cabos Submarinos</a>
        <a href="#modulo-4" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-cyan-400">4. Simulador Cliente-Servidor</a>
        <a href="#modulo-5" class="mobile-nav-link block px-3 py-2.5 rounded-xl text-sm font-medium text-cyan-400 bg-cyan-500/10">5. Quiz de Fixação</a>
      </div>
    </div>
  </header>

  <!-- Seção Hero -->
  <section id="topo" class="relative pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-slate-800/60">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-12 gap-10 items-center">
        <!-- Texto Principal -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
            <span>PLATAFORMA INTERATIVA DE ESTUDOS • AULA 01</span>
          </div>

          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Introdução à <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">Web</span> e à <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Internet</span>
          </h1>

          <p class="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Explore a infraestrutura física que conecta bilhões de dispositivos pelo planeta e entenda como a World Wide Web opera sobre essa rede global através de protocolos padronizados.
          </p>

          <!-- Botões de Ação Rápida -->
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="#modulo-1" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 transition-all">
              <span>Iniciar Estudo Interativo</span>
              <i data-lucide="arrow-down-right" class="w-4 h-4"></i>
            </a>
            <a href="#modulo-4" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition-all">
              <i data-lucide="terminal" class="w-4 h-4 text-cyan-400"></i>
              <span>Testar Simulador HTTP</span>
            </a>
          </div>
        </div>

        <!-- Card Resumo do Sumário -->
        <div class="lg:col-span-5">
          <div class="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-2xl">
            <div class="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div class="flex items-center gap-2">
                <i data-lucide="layers" class="w-4 h-4 text-cyan-400"></i>
                <h2 class="text-sm font-semibold text-white uppercase tracking-wider">Mapa da Aula 01</h2>
              </div>
              <span class="text-xs font-mono text-slate-400">10 Tópicos</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <a href="#modulo-1" class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-cyan-500/40 transition-colors">
                <span class="w-6 h-6 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-mono font-bold">01</span>
                <span class="text-slate-200 font-medium">Internet vs. Web</span>
              </a>
              <a href="#modulo-2" class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-indigo-500/40 transition-colors">
                <span class="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-mono font-bold">02</span>
                <span class="text-slate-200 font-medium">História &amp; ARPANET</span>
              </a>
              <a href="#modulo-2" class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-indigo-500/40 transition-colors">
                <span class="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-mono font-bold">03</span>
                <span class="text-slate-200 font-medium">Tim Berners-Lee</span>
              </a>
              <a href="#modulo-3" class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-emerald-500/40 transition-colors">
                <span class="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-mono font-bold">04</span>
                <span class="text-slate-200 font-medium">Cabos Submarinos</span>
              </a>
              <a href="#modulo-4" class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-amber-500/40 transition-colors">
                <span class="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-mono font-bold">05</span>
                <span class="text-slate-200 font-medium">Cliente-Servidor</span>
              </a>
              <a href="#modulo-5" class="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-rose-500/40 transition-colors">
                <span class="w-6 h-6 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center font-mono font-bold">06</span>
                <span class="text-slate-200 font-medium">Quiz de Fixação</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Conteúdo Principal -->
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-24">

    <!-- ===================================================================== -->
    <!-- MÓDULO 1: INTERNET VS. WEB                                            -->
    <!-- ===================================================================== -->
    <section id="modulo-1" class="scroll-mt-24 space-y-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">Módulo 01 • Conceitos Fundamentais</span>
          <h2 class="text-2xl sm:text-3xl font-bold text-white mt-1">Internet × Web: Diferenças Fundamentais</h2>
          <p class="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
            Um erro comum é tratá-las como sinônimos. Alterne entre as camadas abaixo para visualizar como a Web e outros serviços operam sobre a infraestrutura da Internet.
          </p>
        </div>

        <!-- Seletor Interativo de Camadas -->
        <div class="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 self-start">
          <button onclick="setLayerView('all')" id="btn-layer-all" class="layer-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 transition-all">Visão Completa</button>
          <button onclick="setLayerView('internet')" id="btn-layer-internet" class="layer-btn px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all">Camada Internet</button>
          <button onclick="setLayerView('web')" id="btn-layer-web" class="layer-btn px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all">Camada Web</button>
        </div>
      </div>

      <!-- Diagrama Visual Interativo de Camadas -->
      <div class="grid lg:grid-cols-12 gap-6 items-stretch">
        <!-- Painel Visual das Camadas -->
        <div class="lg:col-span-7 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <!-- Camada Superior: Serviços sobre a Internet -->
          <div id="visual-web-layer" class="transition-all duration-300 rounded-2xl p-5 bg-gradient-to-br from-indigo-950/80 to-slate-900 border-2 border-indigo-500/40">
            <div class="flex items-center justify-between mb-3">
              <span class="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-300 uppercase">
                <i data-lucide="layout" class="w-4 h-4"></i>
                Camada de Serviços (Aplicações)
              </span>
              <span class="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">Roda SOBRE a Internet</span>
            </div>

            <p class="text-xs text-slate-300 mb-4">Clique em um serviço para inspecionar como ele utiliza a infraestrutura da Internet:</p>

            <!-- Botões dos Serviços -->
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <button onclick="selectService('web')" data-service="web" class="service-card active-service p-3 rounded-xl bg-indigo-500/20 border border-indigo-400 text-left transition-all">
                <div class="flex items-center gap-2 text-white font-semibold text-xs">
                  <i data-lucide="globe" class="w-4 h-4 text-indigo-300"></i>
                  <span>World Wide Web</span>
                </div>
                <span class="text-[11px] text-indigo-200/80 block mt-1">Páginas &amp; Hiperlinks</span>
              </button>

              <button onclick="selectService('email')" data-service="email" class="service-card p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-600 text-left transition-all">
                <div class="flex items-center gap-2 text-slate-200 font-semibold text-xs">
                  <i data-lucide="mail" class="w-4 h-4 text-cyan-400"></i>
                  <span>E-mail</span>
                </div>
                <span class="text-[11px] text-slate-400 block mt-1">Correio Eletrônico</span>
              </button>

              <button onclick="selectService('ftp')" data-service="ftp" class="service-card p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-600 text-left transition-all">
                <div class="flex items-center gap-2 text-slate-200 font-semibold text-xs">
                  <i data-lucide="folder-sync" class="w-4 h-4 text-emerald-400"></i>
                  <span>FTP</span>
                </div>
                <span class="text-[11px] text-slate-400 block mt-1">Transferência de Arquivos</span>
              </button>

              <button onclick="selectService('streaming')" data-service="streaming" class="service-card p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-600 text-left transition-all">
                <div class="flex items-center gap-2 text-slate-200 font-semibold text-xs">
                  <i data-lucide="play-circle" class="w-4 h-4 text-rose-400"></i>
                  <span>Streaming</span>
                </div>
                <span class="text-[11px] text-slate-400 block mt-1">Vídeo &amp; Áudio</span>
              </button>

              <button onclick="selectService('games')" data-service="games" class="service-card p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-600 text-left transition-all">
                <div class="flex items-center gap-2 text-slate-200 font-semibold text-xs">
                  <i data-lucide="gamepad-2" class="w-4 h-4 text-amber-400"></i>
                  <span>Jogos Online</span>
                </div>
                <span class="text-[11px] text-slate-400 block mt-1">Tempo Real</span>
              </button>

              <button onclick="selectService('cloud')" data-service="cloud" class="service-card p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-600 text-left transition-all">
                <div class="flex items-center gap-2 text-slate-200 font-semibold text-xs">
                  <i data-lucide="cloud" class="w-4 h-4 text-sky-400"></i>
                  <span>Nuvem</span>
                </div>
                <span class="text-[11px] text-slate-400 block mt-1">Computação Remota</span>
              </button>
            </div>
          </div>

          <!-- Seta de Conexão -->
          <div class="flex items-center justify-center gap-3 text-xs font-mono text-slate-400">
            <div class="h-px flex-1 bg-slate-800"></div>
            <span class="px-3 py-1 rounded-full bg-slate-950 border border-slate-800 flex items-center gap-1.5">
              <i data-lucide="arrow-up-down" class="w-3.5 h-3.5 text-cyan-400"></i>
              Protocolos Padronizados (TCP/IP)
            </span>
            <div class="h-px flex-1 bg-slate-800"></div>
          </div>

          <!-- Camada Inferior: Infraestrutura da Internet -->
          <div id="visual-internet-layer" class="transition-all duration-300 rounded-2xl p-5 bg-gradient-to-br from-cyan-950/70 to-slate-900 border-2 border-cyan-500/40">
            <div class="flex items-center justify-between mb-2">
              <span class="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-300 uppercase">
                <i data-lucide="network" class="w-4 h-4"></i>
                Infraestrutura Global (A Internet)
              </span>
              <span class="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">Base Física &amp; Redes</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sistema global de redes de computadores interligadas. Conecta bilhões de dispositivos (computadores, celulares, servidores) usando protocolos padronizados para permitir a troca de dados.
            </p>
          </div>
        </div>

        <!-- Painel de Detalhes Dinâmico & Fórmula Resumo -->
        <div class="lg:col-span-5 flex flex-col justify-between gap-6">
          <!-- Detalhes do Serviço Selecionado -->
          <div id="service-detail-box" class="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <div id="service-detail-icon" class="w-11 h-11 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <i data-lucide="globe" class="w-6 h-6"></i>
                </div>
                <div>
                  <span class="text-[11px] font-mono uppercase text-indigo-400">Serviço em Destaque</span>
                  <h3 id="service-detail-title" class="text-lg font-bold text-white">World Wide Web (WWW)</h3>
                </div>
              </div>
              <p id="service-detail-desc" class="text-sm text-slate-300 leading-relaxed mb-4">
                Sistema que funciona sobre a internet, composto por um conjunto de documentos interligados por meio de hiperlinks. Esses documentos incluem textos, imagens, vídeos, sons e animações, armazenados em servidores e acessados por navegadores.
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <span class="text-[11px] font-mono text-slate-400 block mb-1">EXEMPLO PRÁTICO:</span>
              <p id="service-detail-example" class="text-xs text-cyan-300 font-mono">Acessar um portal de notícias ou enciclopédia online via navegador.</p>
            </div>
          </div>

          <!-- Equação Conceitual da Aula -->
          <div class="bg-gradient-to-r from-cyan-950/60 via-slate-900 to-indigo-950/60 border border-cyan-500/30 rounded-2xl p-5">
            <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-400 block mb-2">Síntese da Aula 01</span>
            <div class="space-y-2 text-sm">
              <div class="flex items-center gap-2">
                <span class="font-bold text-cyan-300 font-mono">Internet</span>
                <span class="text-slate-400">=</span>
                <span class="text-slate-200">Infraestrutura de rede global</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-bold text-indigo-300 font-mono">Web</span>
                <span class="text-slate-400">=</span>
                <span class="text-slate-200">Sistema de páginas e documentos sobre essa infraestrutura</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- MÓDULO 2: LINHA DO TEMPO INTERATIVA DA HISTÓRIA DA INTERNET           -->
    <!-- ===================================================================== -->
    <section id="modulo-2" class="scroll-mt-24 space-y-8">
      <div>
        <span class="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">Módulo 02 • Evolução Histórica</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white mt-1">Linha do Tempo: Da ARPANET à Web Moderna</h2>
        <p class="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
          Selecione cada década para explorar os marcos históricos, desde o contexto da Guerra Fria até a criação da World Wide Web por Tim Berners-Lee no CERN.
        </p>
      </div>

      <!-- Botões das Décadas -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button onclick="selectDecade('1960')" data-decade="1960" class="decade-btn active-decade p-4 rounded-2xl bg-indigo-600/20 border-2 border-indigo-500 text-left transition-all">
          <span class="text-xs font-mono text-indigo-300 block">MARCO 01</span>
          <span class="text-xl sm:text-2xl font-extrabold text-white">Década de 1960</span>
          <span class="text-xs text-slate-300 block mt-1">ARPANET &amp; Guerra Fria</span>
        </button>

        <button onclick="selectDecade('1970')" data-decade="1970" class="decade-btn p-4 rounded-2xl bg-slate-900/80 border-2 border-slate-800 hover:border-slate-700 text-left transition-all">
          <span class="text-xs font-mono text-slate-400 block">MARCO 02</span>
          <span class="text-xl sm:text-2xl font-extrabold text-white">Década de 1970</span>
          <span class="text-xs text-slate-400 block mt-1">Protocolos TCP/IP</span>
        </button>

        <button onclick="selectDecade('1980')" data-decade="1980" class="decade-btn p-4 rounded-2xl bg-slate-900/80 border-2 border-slate-800 hover:border-slate-700 text-left transition-all">
          <span class="text-xs font-mono text-slate-400 block">MARCO 03</span>
          <span class="text-xl sm:text-2xl font-extrabold text-white">Década de 1980</span>
          <span class="text-xs text-slate-400 block mt-1">Universidades &amp; Criação da Web</span>
        </button>

        <button onclick="selectDecade('1990')" data-decade="1990" class="decade-btn p-4 rounded-2xl bg-slate-900/80 border-2 border-slate-800 hover:border-slate-700 text-left transition-all">
          <span class="text-xs font-mono text-slate-400 block">MARCO 04</span>
          <span class="text-xl sm:text-2xl font-extrabold text-white">Década de 1990</span>
          <span class="text-xs text-slate-400 block mt-1">Popularização Comercial</span>
        </button>
      </div>

      <!-- Card Detalhado da Década Selecionada -->
      <div id="timeline-content" class="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl transition-all">
        <!-- Preenchido via JavaScript -->
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- MÓDULO 3: INFRAESTRUTURA FÍSICA & CABOS SUBMARINOS                    -->
    <!-- ===================================================================== -->
    <section id="modulo-3" class="scroll-mt-24 space-y-8">
      <div>
        <span class="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">Módulo 03 • Camada Física</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white mt-1">Infraestrutura Física &amp; Cabos Submarinos</h2>
        <p class="text-slate-400 text-sm sm:text-base mt-2 max-w-3xl">
          Embora pareça algo "virtual" ou nas nuvens, a internet depende de uma gigantesca estrutura física composta por equipamentos espalhados pelos continentes e oceanos.
        </p>
      </div>

      <!-- Grade dos 6 Componentes Físicos -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <!-- Card 1: Data Centers -->
        <div class="bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-5 transition-all group">
          <div class="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-105 transition-transform">
            <i data-lucide="building-2" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white mb-2">Data Centers</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            Instalações físicas altamente seguras e refrigeradas que abrigam milhares de servidores e sistemas de armazenamento operando 24 horas por dia.
          </p>
        </div>

        <!-- Card 2: Servidores -->
        <div class="bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-5 transition-all group">
          <div class="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-105 transition-transform">
            <i data-lucide="server" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white mb-2">Servidores</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            Computadores de alta capacidade responsáveis por armazenar sites, arquivos e aplicações, processando solicitações e enviando respostas aos usuários.
          </p>
        </div>

        <!-- Card 3: Cabos de Fibra Óptica -->
        <div class="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 transition-all group">
          <div class="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-105 transition-transform">
            <i data-lucide="zap" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white mb-2">Cabos de Fibra Óptica</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            Filamentos de vidro ou plástico extremamente finos que transmitem dados na forma de pulsos de luz, atingindo velocidades altíssimas.
          </p>
        </div>

        <!-- Card 4: Roteadores -->
        <div class="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 transition-all group">
          <div class="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-105 transition-transform">
            <i data-lucide="router" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white mb-2">Roteadores &amp; Equipamentos</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            Equipamentos de rede inteligentes que direcionam os pacotes de dados pelo melhor caminho possível entre redes até chegarem ao destino final.
          </p>
        </div>

        <!-- Card 5: Satélites -->
        <div class="bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 rounded-2xl p-5 transition-all group">
          <div class="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-105 transition-transform">
            <i data-lucide="satellite" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white mb-2">Satélites</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            Importantes para conectar áreas remotas e de difícil acesso, porém possuem maior latência e menor capacidade se comparados aos cabos submarinos.
          </p>
        </div>

        <!-- Card 6: Comunicação em Milissegundos -->
        <div class="bg-slate-900/80 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-5 transition-all group">
          <div class="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-4 group-hover:scale-105 transition-transform">
            <i data-lucide="timer" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-white mb-2">Resposta em Milissegundos</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            Todo o trajeto — solicitação do usuário, passagem por roteadores e resposta do servidor — ocorre em poucos milissegundos.
          </p>
        </div>
      </div>

      <!-- Destaque Especial: Cabos Submarinos vs. Satélites -->
      <div class="bg-gradient-to-br from-slate-900 via-cyan-950/30 to-slate-900 border border-cyan-500/30 rounded-2xl p-6 sm:p-8">
        <div class="grid lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
              <i data-lucide="waves" class="w-3.5 h-3.5"></i>
              <span>DESTAQUE DA INFRAESTRUTURA GLOBAL</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-bold text-white">Cabos Submarinos de Internet</h3>
            <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
              Grande parte da comunicação global da internet ocorre por meio de <strong>cabos submarinos de fibra óptica</strong> que atravessam oceanos e conectam continentes inteiros, transportando enormes volumes de dados entre países.
            </p>
            <ul class="grid sm:grid-cols-3 gap-3 pt-2">
              <li class="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span class="text-cyan-400 font-bold text-sm block">Milhares de km</span>
                <span class="text-xs text-slate-400">Atravessam oceanos inteiros</span>
              </li>
              <li class="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span class="text-emerald-400 font-bold text-sm block">Fibra Óptica</span>
                <span class="text-xs text-slate-400">Altíssima capacidade de dados</span>
              </li>
              <li class="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span class="text-indigo-400 font-bold text-sm block">Menor Latência</span>
                <span class="text-xs text-slate-400">Mais rápidos que satélites</span>
              </li>
            </ul>
          </div>

          <!-- Comparativo Visual: Cabos Submarinos vs Satélites -->
          <div class="lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h4 class="text-xs font-mono uppercase tracking-wider text-slate-400">Comparativo de Tráfego Internacional</h4>
            
            <!-- Barra Cabos Submarinos -->
            <div class="space-y-1.5">
              <div class="flex justify-between text-xs font-semibold">
                <span class="text-cyan-300 flex items-center gap-1.5">
                  <i data-lucide="cable" class="w-3.5 h-3.5"></i> Cabos Submarinos (Fibra Óptica)
                </span>
                <span class="text-emerald-400 font-mono">Maioria do Tráfego Global</span>
              </div>
              <div class="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                <div class="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full" style="width: 95%"></div>
              </div>
              <p class="text-[11px] text-slate-400">Maior velocidade • Altíssima largura de banda • Menor latência</p>
            </div>

            <!-- Barra Satélites -->
            <div class="space-y-1.5 pt-2">
              <div class="flex justify-between text-xs font-semibold">
                <span class="text-purple-300 flex items-center gap-1.5">
                  <i data-lucide="satellite" class="w-3.5 h-3.5"></i> Satélites Orbitais
                </span>
                <span class="text-slate-400 font-mono">Uso Complementar / Remoto</span>
              </div>
              <div class="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                <div class="h-full bg-purple-500/70 rounded-full" style="width: 18%"></div>
              </div>
              <p class="text-[11px] text-slate-400">Maior tempo de resposta (latência) • Menor capacidade total</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- MÓDULO 4: SIMULADOR INTERATIVO CLIENTE-SERVIDOR                       -->
    <!-- ===================================================================== -->
    <section id="modulo-4" class="scroll-mt-24 space-y-8">
      <div>
        <span class="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">Módulo 04 • Arquitetura da Web</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white mt-1">Simulador Interativo Cliente-Servidor (HTTP)</h2>
        <p class="text-slate-400 text-sm sm:text-base mt-2 max-w-3xl">
          A Web funciona com base na arquitetura <strong>Cliente-Servidor</strong> usando o protocolo <strong>HTTP</strong>. Escolha um navegador, digite ou selecione uma URL e dispare uma requisição para observar as 4 etapas em ação.
        </p>
      </div>

      <!-- Painel do Simulador -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-8 shadow-2xl space-y-6">
        
        <!-- Barra de Controle Superior (Navegador + URL + Botão) -->
        <div class="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
          <!-- Seletor de Navegador Cliente -->
          <div class="flex items-center gap-2">
            <label for="browser-select" class="text-xs font-mono text-slate-400 whitespace-nowrap">Navegador:</label>
            <select id="browser-select" class="bg-slate-900 border border-slate-700 text-slate-200 text-xs sm:text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-cyan-500">
              <option value="Google Chrome">Google Chrome</option>
              <option value="Mozilla Firefox">Mozilla Firefox</option>
              <option value="Microsoft Edge">Microsoft Edge</option>
              <option value="Apple Safari">Apple Safari</option>
            </select>
          </div>

          <!-- Barra de Endereço URL -->
          <div class="flex-1 flex items-center bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 focus-within:border-cyan-500">
            <i data-lucide="lock" class="w-4 h-4 text-emerald-400 mr-2 shrink-0"></i>
            <span class="text-xs font-mono text-slate-500 select-none">http://</span>
            <input id="url-input" type="text" value="www.portal-ciencia.edu/aula01.html" aria-label="Endereço URL" class="bg-transparent text-xs sm:text-sm font-mono text-white w-full focus:outline-none ml-0.5" placeholder="www.exemplo.com/index.html" />
          </div>

          <!-- URLs Rápidas e Botão Enviar -->
          <div class="flex flex-wrap sm:flex-nowrap gap-2">
            <button onclick="setQuickUrl('www.cern.ch/hypertext/WWW')" class="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 transition-colors">
              CERN 1989
            </button>
            <button id="send-req-btn" onclick="runHttpSimulation()" class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer">
              <i data-lucide="send" class="w-4 h-4"></i>
              <span>Enviar Requisição (GET)</span>
            </button>
          </div>
        </div>

        <!-- Palco Visual da Transmissão -->
        <div class="grid grid-cols-1 md:grid-cols-11 gap-4 items-center py-4">
          <!-- Nó 1: CLIENTE -->
          <div id="node-client" class="md:col-span-3 bg-slate-950 border-2 border-slate-800 rounded-2xl p-5 text-center transition-all duration-300">
            <div class="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3">
              <i data-lucide="laptop" class="w-6 h-6"></i>
            </div>
            <span class="text-[11px] font-mono uppercase text-cyan-400 block">Cliente</span>
            <h3 id="client-browser-label" class="text-base font-bold text-white mt-0.5">Google Chrome</h3>
            <p class="text-xs text-slate-400 mt-1">Dispositivo do Usuário</p>
          </div>

          <!-- Caminho da Rede / Cabos & Roteadores -->
          <div class="md:col-span-5 relative py-8 px-4 flex flex-col items-center justify-center">
            <!-- Linha de Conexão -->
            <div class="w-full h-1.5 bg-slate-800 rounded-full relative overflow-visible">
              <div id="network-progress-bar" class="h-full w-0 bg-gradient-to-r from-cyan-400 via-amber-400 to-emerald-400 rounded-full transition-all duration-500"></div>
              
              <!-- Pacote Animado -->
              <div id="data-packet" class="hidden absolute top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-mono text-[10px] font-bold shadow-lg shadow-amber-500/40 whitespace-nowrap z-10">
                HTTP GET
              </div>
            </div>

            <!-- Rótulo Central da Rede -->
            <div class="mt-4 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400">
              <i data-lucide="globe" class="w-3.5 h-3.5 text-cyan-400"></i>
              <span id="network-status-text">Aguardando requisição HTTP...</span>
            </div>
          </div>

          <!-- Nó 2: SERVIDOR -->
          <div id="node-server" class="md:col-span-3 bg-slate-950 border-2 border-slate-800 rounded-2xl p-5 text-center transition-all duration-300">
            <div class="w-12 h-12 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-3">
              <i data-lucide="server" class="w-6 h-6"></i>
            </div>
            <span class="text-[11px] font-mono uppercase text-indigo-400 block">Servidor Web</span>
            <h3 class="text-base font-bold text-white mt-0.5">Host &amp; Arquivos</h3>
            <p class="text-xs text-slate-400 mt-1">Armazena &amp; Fornece Sites</p>
          </div>
        </div>

        <!-- As 4 Etapas do Processo (Indicadores) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div id="step-1" class="step-box p-3.5 rounded-xl bg-slate-950 border border-slate-800 transition-all">
            <span class="text-xs font-mono font-bold text-slate-500">ETAPA 01</span>
            <p class="text-xs text-slate-300 mt-1">O navegador envia uma requisição HTTP ao servidor.</p>
          </div>
          <div id="step-2" class="step-box p-3.5 rounded-xl bg-slate-950 border border-slate-800 transition-all">
            <span class="text-xs font-mono font-bold text-slate-500">ETAPA 02</span>
            <p class="text-xs text-slate-300 mt-1">O servidor recebe e processa a solicitação.</p>
          </div>
          <div id="step-3" class="step-box p-3.5 rounded-xl bg-slate-950 border border-slate-800 transition-all">
            <span class="text-xs font-mono font-bold text-slate-500">ETAPA 03</span>
            <p class="text-xs text-slate-300 mt-1">O servidor envia os dados HTML de volta pela rede.</p>
          </div>
          <div id="step-4" class="step-box p-3.5 rounded-xl bg-slate-950 border border-slate-800 transition-all">
            <span class="text-xs font-mono font-bold text-slate-500">ETAPA 04</span>
            <p class="text-xs text-slate-300 mt-1">O navegador interpreta e exibe o conteúdo ao usuário.</p>
          </div>
        </div>

        <!-- Console de Resposta HTTP & Preview Renderizado -->
        <div class="grid lg:grid-cols-2 gap-4 pt-2">
          <!-- Cabeçalhos HTTP -->
          <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2">
            <div class="flex items-center justify-between pb-2 border-b border-slate-800">
              <span class="text-slate-400">LOG DO PROTOCOLO HTTP</span>
              <span id="http-badge" class="px-2 py-0.5 rounded bg-slate-800 text-slate-400">PRONTO</span>
            </div>
            <pre id="http-log-output" class="text-slate-300 overflow-x-auto leading-relaxed whitespace-pre-wrap">// Clique em "Enviar Requisição (GET)" para iniciar a comunicação Cliente-Servidor.</pre>
          </div>

          <!-- Página Exibida no Navegador -->
          <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
            <div class="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-500/70"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-500/70"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/70"></span>
                <span class="text-[11px] font-mono text-slate-400 ml-2">Janela do Navegador</span>
              </div>
              <span id="latency-display" class="text-[11px] font-mono text-emerald-400">-- ms</span>
            </div>
            <div id="browser-render-output" class="p-4 rounded-lg bg-slate-900/70 border border-dashed border-slate-800 text-center text-xs text-slate-400 my-auto">
              Nenhum documento HTML carregado ainda.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================== -->
    <!-- MÓDULO 5: QUIZ INTERATIVO DE FIXAÇÃO                                  -->
    <!-- ===================================================================== -->
    <section id="modulo-5" class="scroll-mt-24 space-y-8">
      <div>
        <span class="text-xs font-mono uppercase tracking-widest text-rose-400 font-semibold">Módulo 05 • Avaliação de Aprendizagem</span>
        <h2 class="text-2xl sm:text-3xl font-bold text-white mt-1">Quiz Interativo de Fixação</h2>
        <p class="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
          Teste seus conhecimentos sobre os tópicos da Aula 01: ARPANET, Tim Berners-Lee, Cabos Submarinos, Arquitetura Cliente-Servidor e a diferença entre Internet e Web.
        </p>
      </div>

      <!-- Container Principal do Quiz -->
      <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl max-w-4xl">
        <!-- Cabeçalho de Progresso do Quiz -->
        <div id="quiz-header" class="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800">
          <div class="flex items-center gap-3">
            <span id="quiz-counter" class="px-3 py-1 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold">
              Pergunta 1 de 5
            </span>
            <span id="quiz-topic-tag" class="text-xs font-mono text-slate-400">História da Internet</span>
          </div>
          <div class="flex items-center gap-2 text-xs font-mono">
            <span class="text-slate-400">Pontuação:</span>
            <span id="quiz-score-badge" class="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 font-bold">0 / 5</span>
          </div>
        </div>

        <!-- Área da Pergunta -->
        <div id="quiz-question-area" class="space-y-5">
          <h3 id="quiz-question-text" class="text-lg sm:text-xl font-bold text-white leading-snug">
            Carregando pergunta...
          </h3>

          <!-- Opções de Resposta -->
          <div id="quiz-options" class="space-y-3">
            <!-- Inserido via JS -->
          </div>

          <!-- Feedback Imediato -->
          <div id="quiz-feedback" class="hidden p-4 rounded-xl border text-sm leading-relaxed">
            <!-- Inserido via JS -->
          </div>

          <!-- Botão Próxima Pergunta -->
          <div class="flex justify-end pt-2">
            <button id="quiz-next-btn" onclick="nextQuestion()" class="hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all cursor-pointer">
              <span>Próxima Pergunta</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Tela Final de Resultado -->
        <div id="quiz-result-area" class="hidden text-center py-6 space-y-6">
          <div id="quiz-result-icon" class="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <i data-lucide="award" class="w-8 h-8"></i>
          </div>

          <div class="space-y-2">
            <span class="text-xs font-mono uppercase tracking-widest text-cyan-400">Resultado Final</span>
            <h3 id="quiz-final-title" class="text-2xl sm:text-3xl font-extrabold text-white">Parabéns!</h3>
            <p id="quiz-final-subtitle" class="text-slate-300 text-sm sm:text-base max-w-lg mx-auto">
              Você concluiu o quiz de fixação da Aula 01.
            </p>
          </div>

          <div class="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-slate-950 border border-slate-800">
            <div class="text-center">
              <span class="text-xs font-mono text-slate-400 block">ACERTOS</span>
              <span id="quiz-final-score" class="text-2xl font-extrabold text-emerald-400 font-mono">5/5</span>
            </div>
            <div class="h-8 w-px bg-slate-800"></div>
            <div class="text-center">
              <span class="text-xs font-mono text-slate-400 block">APROVEITAMENTO</span>
              <span id="quiz-final-percent" class="text-2xl font-extrabold text-cyan-400 font-mono">100%</span>
            </div>
          </div>

          <div>
            <button onclick="restartQuiz()" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 transition-all cursor-pointer">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>Refazer Quiz</span>
            </button>
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- Rodapé -->
  <footer class="border-t border-slate-800/80 bg-slate-950/90 py-10 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
      <div class="flex items-center gap-2.5">
        <i data-lucide="cpu" class="w-4 h-4 text-cyan-400"></i>
        <span>Material Base: <strong class="text-slate-200">[RESUMO] Aula 01 - Introdução à Web e Internet</strong></span>
      </div>
      <div class="font-mono text-slate-500">
        Fundamentos de Desenvolvimento Web • Redes &amp; Arquitetura
      </div>
    </div>
  </footer>

  <!-- ===================================================================== -->
  <!-- JAVASCRIPT INTERATIVO                                                 -->
  <!-- ===================================================================== -->
  <script>
    // Inicializar ícones Lucide
    lucide.createIcons();

    // -------------------------------------------------------------------------
    // MENU MOBILE
    // -------------------------------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });

    // -------------------------------------------------------------------------
    // MÓDULO 1: INTERNET VS WEB (CAMADAS E SERVIÇOS)
    // -------------------------------------------------------------------------
    const servicesData = {
      web: {
        title: 'World Wide Web (WWW)',
        icon: 'globe',
        colorClass: 'text-indigo-400 bg-indigo-500/20 border-indigo-500/30',
        desc: 'Sistema que funciona sobre a internet, composto por um conjunto de documentos interligados por meio de hiperlinks. Esses documentos incluem textos, imagens, vídeos, sons e animações, armazenados em servidores e acessados por navegadores.',
        example: 'Navegar por sites, artigos e páginas interligadas via HTTP/HTML no navegador.'
      },
      email: {
        title: 'E-mail (Correio Eletrônico)',
        icon: 'mail',
        colorClass: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
        desc: 'Um dos serviços mais antigos e essenciais da internet. Permite o envio e recebimento assíncrono de mensagens digitais entre usuários utilizando servidores de correio sobre a infraestrutura global.',
        example: 'Enviar uma mensagem corporativa ou acadêmica de um dispositivo para outro.'
      },
      ftp: {
        title: 'Transferência de Arquivos (FTP)',
        icon: 'folder-sync',
        colorClass: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
        desc: 'Serviço dedicado à transferência direta de arquivos entre um computador cliente e um servidor na rede, operando paralelamente à Web sobre a mesma infraestrutura física.',
        example: 'Publicar arquivos de um sistema ou baixar grandes pacotes de dados de um servidor.'
      },
      streaming: {
        title: 'Streaming de Vídeo e Áudio',
        icon: 'play-circle',
        colorClass: 'text-rose-400 bg-rose-500/20 border-rose-500/30',
        desc: 'Transmissão contínua de dados multimídia em tempo real pela internet, permitindo assistir filmes e ouvir músicas sem precisar baixar todo o arquivo previamente.',
        example: 'Assistir a uma videoaula em alta definição ou ouvir podcasts online.'
      },
      games: {
        title: 'Jogos Online',
        icon: 'gamepad-2',
        colorClass: 'text-amber-400 bg-amber-500/20 border-amber-500/30',
        desc: 'Aplicações interativas que conectam jogadores ao redor do mundo através de servidores dedicados, exigindo baixa latência na infraestrutura da internet.',
        example: 'Partidas multiplayer sincronizadas em milissegundos entre continentes.'
      },
      cloud: {
        title: 'Serviços em Nuvem (Cloud)',
        icon: 'cloud',
        colorClass: 'text-sky-400 bg-sky-500/20 border-sky-500/30',
        desc: 'Disponibilização de armazenamento, processamento e softwares hospedados em grandes Data Centers remotos, acessíveis de qualquer dispositivo conectado à internet.',
        example: 'Editar documentos colaborativos online ou salvar backups remotos.'
      }
    };

    function selectService(serviceKey) {
      const data = servicesData[serviceKey];
      if (!data) return;

      // Atualizar estilo dos cartões de serviço
      document.querySelectorAll('.service-card').forEach(card => {
        if (card.dataset.service === serviceKey) {
          card.className = 'service-card active-service p-3 rounded-xl bg-indigo-500/20 border border-indigo-400 text-left transition-all';
        } else {
          card.className = 'service-card p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-600 text-left transition-all';
        }
      });

      // Atualizar painel de detalhes
      const iconBox = document.getElementById('service-detail-icon');
      iconBox.className = `w-11 h-11 rounded-xl border flex items-center justify-center ${data.colorClass}`;
      iconBox.innerHTML = `<i data-lucide="${data.icon}" class="w-6 h-6"></i>`;

      document.getElementById('service-detail-title').textContent = data.title;
      document.getElementById('service-detail-desc').textContent = data.desc;
      document.getElementById('service-detail-example').textContent = data.example;

      lucide.createIcons();
    }

    function setLayerView(mode) {
      const webLayer = document.getElementById('visual-web-layer');
      const netLayer = document.getElementById('visual-internet-layer');

      // Reset botões
      document.querySelectorAll('.layer-btn').forEach(btn => {
        btn.className = 'layer-btn px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all';
      });
      document.getElementById(`btn-layer-${mode}`).className = 'layer-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 transition-all';

      if (mode === 'all') {
        webLayer.style.opacity = '1';
        webLayer.style.transform = 'scale(1)';
        netLayer.style.opacity = '1';
        netLayer.style.transform = 'scale(1)';
      } else if (mode === 'internet') {
        webLayer.style.opacity = '0.35';
        webLayer.style.transform = 'scale(0.98)';
        netLayer.style.opacity = '1';
        netLayer.style.transform = 'scale(1.01)';
      } else if (mode === 'web') {
        webLayer.style.opacity = '1';
        webLayer.style.transform = 'scale(1.01)';
        netLayer.style.opacity = '0.35';
        netLayer.style.transform = 'scale(0.98)';
      }
    }

    // -------------------------------------------------------------------------
    // MÓDULO 2: LINHA DO TEMPO DA HISTÓRIA DA INTERNET
    // -------------------------------------------------------------------------
    const timelineData = {
      '1960': {
        badge: 'DÉCADA DE 1960 • ORIGEM MILITAR E CIENTÍFICA',
        title: 'Criação da ARPANET no Contexto da Guerra Fria',
        summary: 'A origem da internet remonta à década de 1960, durante a Guerra Fria, marcada pela necessidade de sistemas de comunicação mais seguros e resilientes. Nesse cenário, o Departamento de Defesa dos Estados Unidos desenvolveu a ARPANET.',
        bullets: [
          'Comunicação descentralizada: projetada para continuar operando mesmo se parte da rede fosse danificada.',
          'Compartilhamento de recursos computacionais entre instituições distantes.',
          'Conexão inicial entre universidades e centros de pesquisa.'
        ],
        highlightTitle: 'Objetivo Estratégico',
        highlightText: 'Permitir comunicação confiável entre centros de pesquisa e instituições militares sem depender de um único ponto central vulnerável.'
      },
      '1970': {
        badge: 'DÉCADA DE 1970 • PADRONIZAÇÃO DA COMUNICAÇÃO',
        title: 'Desenvolvimento dos Protocolos TCP/IP',
        summary: 'Com o crescimento da ARPANET e o surgimento de outras redes, tornou-se indispensável criar um idioma comum para que computadores diferentes pudessem trocar dados de forma confiável.',
        bullets: [
          'Padronização das regras de empacotamento, endereçamento e roteamento de dados.',
          'Permitiu a interligação de redes distintas ("rede de redes").',
          'Base técnica que sustenta a comunicação da Internet moderna até hoje.'
        ],
        highlightTitle: 'Protocolos de Comunicação',
        highlightText: 'Conjunto padronizado de regras que garante que computadores, servidores e dispositivos distintos consigam dialogar sem falhas.'
      },
      '1980': {
        badge: 'DÉCADA DE 1980 • EXPANSÃO E NASCIMENTO DA WEB',
        title: 'Expansão Universitária & Criação da Web por Tim Berners-Lee',
        summary: 'A rede expandiu-se amplamente para universidades ao redor do mundo. No final da década de 1980, enquanto trabalhava no CERN (centro de pesquisa científica na Europa), o cientista da computação Tim Berners-Lee criou a World Wide Web para facilitar o compartilhamento de informações entre pesquisadores.',
        bullets: [
          'HTML (HyperText Markup Language): linguagem de marcação para criação de páginas.',
          'HTTP (Hypertext Transfer Protocol): protocolo de comunicação da Web.',
          'URL (Uniform Resource Locator): sistema de endereçamento de recursos na internet.'
        ],
        highlightTitle: 'O Papel de Tim Berners-Lee (CERN)',
        highlightText: 'Ao unir HTML, HTTP e URL, Berners-Lee transformou a internet em um ambiente simples e acessível de páginas interligadas por hiperlinks.'
      },
      '1990': {
        badge: 'DÉCADA DE 1990 • ERA GLOBAL E COMERCIAL',
        title: 'Popularização da Internet Comercial e dos Navegadores',
        summary: 'A internet deixou de ser um sistema restrito a instituições militares e acadêmicas, abrindo-se para empresas e pessoas comuns em escala mundial.',
        bullets: [
          'Surgimento e popularização dos primeiros navegadores gráficos para acessar a Web.',
          'Expansão acelerada de provedores de acesso, portais de conteúdo e serviços online.',
          'Transformação da Web na principal interface de acesso à informação no cotidiano.'
        ],
        highlightTitle: 'Impacto Social',
        highlightText: 'Conectou milhões de lares e empresas, estabelecendo as bases para a sociedade digital contemporânea.'
      }
    };

    function selectDecade(decade) {
      const item = timelineData[decade];
      if (!item) return;

      // Atualizar botões
      document.querySelectorAll('.decade-btn').forEach(btn => {
        const isSelected = btn.dataset.decade === decade;
        if (isSelected) {
          btn.className = 'decade-btn active-decade p-4 rounded-2xl bg-indigo-600/20 border-2 border-indigo-500 text-left transition-all';
          btn.querySelector('span:first-child').className = 'text-xs font-mono text-indigo-300 block';
          btn.querySelector('span:last-child').className = 'text-xs text-slate-300 block mt-1';
        } else {
          btn.className = 'decade-btn p-4 rounded-2xl bg-slate-900/80 border-2 border-slate-800 hover:border-slate-700 text-left transition-all';
          btn.querySelector('span:first-child').className = 'text-xs font-mono text-slate-400 block';
          btn.querySelector('span:last-child').className = 'text-xs text-slate-400 block mt-1';
        }
      });

      // Renderizar conteúdo
      const container = document.getElementById('timeline-content');
      container.innerHTML = `
        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-8 space-y-4">
            <span class="inline-block px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
              ${item.badge}
            </span>
            <h3 class="text-xl sm:text-2xl font-bold text-white">${item.title}</h3>
            <p class="text-sm sm:text-base text-slate-300 leading-relaxed">${item.summary}</p>
            <ul class="space-y-2.5 pt-2">
              ${item.bullets.map(b => `
                <li class="flex items-start gap-2.5 text-sm text-slate-200">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"></i>
                  <span>${b}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="lg:col-span-4 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div class="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <i data-lucide="bookmark" class="w-5 h-5"></i>
            </div>
            <h4 class="text-sm font-bold text-white">${item.highlightTitle}</h4>
            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${item.highlightText}</p>
          </div>
        </div>
      `;

      lucide.createIcons();
    }

    // Inicializar linha do tempo na década de 1960
    selectDecade('1960');

    // -------------------------------------------------------------------------
    // MÓDULO 4: SIMULADOR INTERATIVO CLIENTE-SERVIDOR
    // -------------------------------------------------------------------------
    const browserSelect = document.getElementById('browser-select');
    const clientBrowserLabel = document.getElementById('client-browser-label');
    let isSimulating = false;

    browserSelect.addEventListener('change', (e) => {
      clientBrowserLabel.textContent = e.target.value;
    });

    function setQuickUrl(url) {
      document.getElementById('url-input').value = url;
    }

    function resetSimulationVisuals() {
      for (let i = 1; i <= 4; i++) {
        const box = document.getElementById(`step-${i}`);
        box.className = 'step-box p-3.5 rounded-xl bg-slate-950 border border-slate-800 transition-all';
        box.querySelector('span').className = 'text-xs font-mono font-bold text-slate-500';
      }
      document.getElementById('node-client').className = 'md:col-span-3 bg-slate-950 border-2 border-slate-800 rounded-2xl p-5 text-center transition-all duration-300';
      document.getElementById('node-server').className = 'md:col-span-3 bg-slate-950 border-2 border-slate-800 rounded-2xl p-5 text-center transition-all duration-300';
    }

    function highlightStep(stepNum, color = 'cyan') {
      const box = document.getElementById(`step-${stepNum}`);
      box.className = `step-box p-3.5 rounded-xl bg-${color}-950/40 border border-${color}-500/60 transition-all`;
      box.querySelector('span').className = `text-xs font-mono font-bold text-${color}-400`;
    }

    function runHttpSimulation() {
      if (isSimulating) return;
      isSimulating = true;

      const sendBtn = document.getElementById('send-req-btn');
      sendBtn.disabled = true;
      sendBtn.classList.add('opacity-60');

      const browser = browserSelect.value;
      let rawUrl = document.getElementById('url-input').value.trim();
      if (!rawUrl) {
        rawUrl = 'www.portal-ciencia.edu/aula01.html';
        document.getElementById('url-input').value = rawUrl;
      }

      const packet = document.getElementById('data-packet');
      const progressBar = document.getElementById('network-progress-bar');
      const statusText = document.getElementById('network-status-text');
      const logOutput = document.getElementById('http-log-output');
      const httpBadge = document.getElementById('http-badge');
      const renderOutput = document.getElementById('browser-render-output');
      const latencyDisplay = document.getElementById('latency-display');

      const simulatedMs = Math.floor(Math.random() * 38) + 14; // Entre 14ms e 51ms

      resetSimulationVisuals();

      // ETAPA 1: Cliente envia requisição HTTP GET
      document.getElementById('node-client').classList.add('border-cyan-500', 'shadow-lg', 'shadow-cyan-500/10');
      highlightStep(1, 'cyan');
      statusText.textContent = '1. Enviando requisição HTTP GET pela rede...';
      httpBadge.textContent = 'ENVIANDO...';
      httpBadge.className = 'px-2 py-0.5 rounded bg-amber-500/20 text-amber-300';

      packet.textContent = 'GET / HTTP/1.1';
      packet.className = 'absolute top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-cyan-400 text-slate-950 font-mono text-[10px] font-bold shadow-lg whitespace-nowrap z-10 animate-request';
      progressBar.style.width = '50%';

      logOutput.textContent = `> GET http://${rawUrl} HTTP/1.1\n> User-Agent: ${browser}\n> Status: Transmitindo pacotes via TCP/IP...`;

      // ETAPA 2: Servidor recebe e processa (após 1.3s)
      setTimeout(() => {
        document.getElementById('node-client').classList.remove('border-cyan-500');
        document.getElementById('node-server').classList.add('border-indigo-500', 'shadow-lg', 'shadow-indigo-500/20');
        highlightStep(2, 'indigo');
        statusText.textContent = '2. Servidor processando solicitação...';
        progressBar.style.width = '100%';
        logOutput.textContent += `\n\n[Servidor] Requisição recebida. Localizando documento HTML...`;
      }, 1300);

      // ETAPA 3: Servidor retorna resposta HTTP 200 OK (após 2.3s)
      setTimeout(() => {
        highlightStep(3, 'amber');
        statusText.textContent = '3. Retornando dados HTML (HTTP 200 OK)...';
        packet.textContent = '200 OK (HTML)';
        packet.className = 'absolute top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-emerald-400 text-slate-950 font-mono text-[10px] font-bold shadow-lg whitespace-nowrap z-10 animate-response';
      }, 2300);

      // ETAPA 4: Navegador exibe o conteúdo (após 3.6s)
      setTimeout(() => {
        document.getElementById('node-server').classList.remove('border-indigo-500');
        document.getElementById('node-client').classList.add('border-emerald-500', 'shadow-lg', 'shadow-emerald-500/15');
        highlightStep(4, 'emerald');
        packet.classList.add('hidden');
        statusText.textContent = `4. Concluído em ${simulatedMs} ms!`;

        httpBadge.textContent = 'HTTP 200 OK';
        httpBadge.className = 'px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold';
        latencyDisplay.textContent = `${simulatedMs} ms`;

        logOutput.textContent = `> GET http://${rawUrl} HTTP/1.1\n> User-Agent: ${browser}\n\n< HTTP/1.1 200 OK\n< Content-Type: text/html; charset=UTF-8\n< Tempo Total de Resposta: ${simulatedMs} ms`;

        // Escapar HTML básico da URL digitada para segurança
        const safeUrl = rawUrl.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        renderOutput.className = 'p-4 rounded-lg bg-slate-900 border border-emerald-500/30 text-left space-y-2';
        renderOutput.innerHTML = `
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-mono text-emerald-400">Documento Renderizado no ${browser}</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">HTML5</span>
          </div>
          <h4 class="text-sm font-bold text-white">Bem-vindo a ${safeUrl}</h4>
          <p class="text-xs text-slate-300 leading-relaxed">
            Página hipertexto carregada com sucesso a partir do servidor web através da infraestrutura da Internet!
          </p>
        `;

        sendBtn.disabled = false;
        sendBtn.classList.remove('opacity-60');
        isSimulating = false;
      }, 3600);
    }

    // -------------------------------------------------------------------------
    // MÓDULO 5: QUIZ INTERATIVO DE FIXAÇÃO (5 PERGUNTAS DA AULA 01)
    // -------------------------------------------------------------------------
    const quizQuestions = [
      {
        topic: 'História da Internet',
        question: 'Qual foi o projeto desenvolvido na década de 1960 pelo Departamento de Defesa dos EUA que deu origem à Internet, focado em comunicação descentralizada?',
        options: [
          'World Wide Web (WWW)',
          'ARPANET',
          'CERN Net',
          'Rede Satelital Global'
        ],
        correct: 1,
        explanation: 'Correto! A ARPANET surgiu na década de 1960 durante a Guerra Fria para permitir comunicação descentralizada entre centros de pesquisa e instituições militares.'
      },
      {
        topic: 'O Papel de Tim Berners-Lee',
        question: 'Quais foram as três tecnologias fundamentais criadas por Tim Berners-Lee no CERN para tornar a World Wide Web possível?',
        options: [
          'TCP/IP, Fibra Óptica e Roteadores',
          'E-mail, FTP e Streaming',
          'HTML, HTTP e URL',
          'Chrome, Firefox e Safari'
        ],
        correct: 2,
        explanation: 'Exato! Tim Berners-Lee criou o HTML (linguagem de marcação), o HTTP (protocolo de comunicação da web) e a URL (sistema de endereçamento).'
      },
      {
        topic: 'Infraestrutura Física',
        question: 'Por que a maior parte do tráfego internacional de dados da internet passa por cabos submarinos de fibra óptica em vez de satélites?',
        options: [
          'Porque satélites não conseguem transmitir dados digitais',
          'Porque os cabos submarinos oferecem maior velocidade e menor latência',
          'Porque os cabos submarinos funcionam sem precisar de servidores',
          'Porque os satélites só funcionam dentro de um mesmo país'
        ],
        correct: 1,
        explanation: 'Muito bem! Apesar da existência de satélites, os cabos submarinos de fibra óptica oferecem altíssima capacidade de transmissão, maior velocidade e menor latência.'
      },
      {
        topic: 'Como Funciona a Web',
        question: 'Na arquitetura Cliente-Servidor utilizada pela Web, qual é o papel do Cliente e do Servidor, respectivamente?',
        options: [
          'O Cliente armazena todos os sites do mundo e o Servidor apenas exibe as páginas',
          'O Cliente envia a requisição via navegador e o Servidor armazena, processa e envia os dados de volta',
          'Ambos são cabos submarinos que conectam continentes',
          'O Servidor é o navegador web e o Cliente é o protocolo HTTP'
        ],
        correct: 1,
        explanation: 'Perfeito! O cliente (computador, smartphone com navegador) solicita o endereço via HTTP, e o servidor processa e devolve os documentos do site.'
      },
      {
        topic: 'Internet x Web',
        question: 'Qual afirmação define corretamente a diferença fundamental entre Internet e Web?',
        options: [
          'Internet e Web são exatamente a mesma coisa',
          'A Web é a infraestrutura física de cabos, enquanto a Internet é apenas um site',
          'Internet é a infraestrutura global de redes, e a Web é um sistema de documentos interligados que funciona sobre ela',
          'A Internet funciona sobre a Web usando apenas o serviço de e-mail'
        ],
        correct: 2,
        explanation: 'Excelente! Internet = infraestrutura global de comunicação; Web = sistema de páginas e documentos interligados que opera sobre essa infraestrutura (assim como e-mail, FTP e streaming).'
      }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let answeredCurrent = false;

    function renderQuizQuestion() {
      answeredCurrent = false;
      const q = quizQuestions[currentQuestionIndex];

      document.getElementById('quiz-counter').textContent = `Pergunta ${currentQuestionIndex + 1} de ${quizQuestions.length}`;
      document.getElementById('quiz-topic-tag').textContent = q.topic;
      document.getElementById('quiz-question-text').textContent = q.question;

      const feedbackBox = document.getElementById('quiz-feedback');
      feedbackBox.classList.add('hidden');
      document.getElementById('quiz-next-btn').classList.add('hidden');

      const optionsContainer = document.getElementById('quiz-options');
      optionsContainer.innerHTML = '';

      const letters = ['A', 'B', 'C', 'D'];

      q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt-btn w-full text-left p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 text-slate-200 text-sm transition-all flex items-center gap-3.5 cursor-pointer';
        btn.innerHTML = `
          <span class="w-7 h-7 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-slate-400 shrink-0">${letters[idx]}</span>
          <span>${optText}</span>
        `;
        btn.onclick = () => handleQuizAnswer(idx);
        optionsContainer.appendChild(btn);
      });
    }

    function handleQuizAnswer(selectedIndex) {
      if (answeredCurrent) return;
      answeredCurrent = true;

      const q = quizQuestions[currentQuestionIndex];
      const buttons = document.querySelectorAll('.quiz-opt-btn');
      const feedbackBox = document.getElementById('quiz-feedback');
      const nextBtn = document.getElementById('quiz-next-btn');

      const isCorrect = selectedIndex === q.correct;
      if (isCorrect) {
        score++;
        document.getElementById('quiz-score-badge').textContent = `${score} / ${quizQuestions.length}`;
      }

      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        btn.classList.remove('cursor-pointer', 'hover:border-cyan-500/50', 'hover:bg-slate-900');

        if (idx === q.correct) {
          btn.className = 'quiz-opt-btn w-full text-left p-4 rounded-xl bg-emerald-950/60 border-2 border-emerald-500 text-emerald-100 text-sm flex items-center gap-3.5';
          btn.querySelector('span:first-child').className = 'w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-mono text-xs font-bold shrink-0';
        } else if (idx === selectedIndex && !isCorrect) {
          btn.className = 'quiz-opt-btn w-full text-left p-4 rounded-xl bg-rose-950/60 border-2 border-rose-500 text-rose-100 text-sm flex items-center gap-3.5';
          btn.querySelector('span:first-child').className = 'w-7 h-7 rounded-lg bg-rose-500 text-white flex items-center justify-center font-mono text-xs font-bold shrink-0';
        } else {
          btn.classList.add('opacity-50');
        }
      });

      feedbackBox.classList.remove('hidden');
      if (isCorrect) {
        feedbackBox.className = 'p-4 rounded-xl border border-emerald-500/40 bg-emerald-950/40 text-emerald-200 text-sm leading-relaxed';
        feedbackBox.innerHTML = `<strong class="text-emerald-400">Resposta Correta!</strong> ${q.explanation}`;
      } else {
        feedbackBox.className = 'p-4 rounded-xl border border-rose-500/40 bg-rose-950/40 text-rose-200 text-sm leading-relaxed';
        feedbackBox.innerHTML = `<strong class="text-rose-400">Não foi dessa vez.</strong> ${q.explanation}`;
      }

      nextBtn.querySelector('span').textContent = currentQuestionIndex === quizQuestions.length - 1 ? 'Ver Resultado Final' : 'Próxima Pergunta';
      nextBtn.classList.remove('hidden');
    }

    function nextQuestion() {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuizQuestion();
      } else {
        showQuizResults();
      }
    }

    function showQuizResults() {
      document.getElementById('quiz-header').classList.add('hidden');
      document.getElementById('quiz-question-area').classList.add('hidden');
      const resultArea = document.getElementById('quiz-result-area');
      resultArea.classList.remove('hidden');

      const percent = Math.round((score / quizQuestions.length) * 100);
      document.getElementById('quiz-final-score').textContent = `${score}/${quizQuestions.length}`;
      document.getElementById('quiz-final-percent').textContent = `${percent}%`;

      const titleEl = document.getElementById('quiz-final-title');
      const subEl = document.getElementById('quiz-final-subtitle');

      if (score === 5) {
        titleEl.textContent = 'Domínio Total da Aula 01!';
        subEl.textContent = 'Você acertou todas as questões sobre a infraestrutura da Internet e o funcionamento da Web.';
      } else if (score >= 3) {
        titleEl.textContent = 'Ótimo Desempenho!';
        subEl.textContent = 'Você compreendeu os principais conceitos da aula. Revise os módulos se quiser buscar os 100%.';
      } else {
        titleEl.textContent = 'Continue Praticando!';
        subEl.textContent = 'Explore novamente os módulos interativos acima e refaça o quiz para consolidar o aprendizado.';
      }

      lucide.createIcons();
    }

    function restartQuiz() {
      currentQuestionIndex = 0;
      score = 0;
      document.getElementById('quiz-score-badge').textContent = `0 / ${quizQuestions.length}`;
      document.getElementById('quiz-header').classList.remove('hidden');
      document.getElementById('quiz-question-area').classList.remove('hidden');
      document.getElementById('quiz-result-area').classList.add('hidden');
      renderQuizQuestion();
    }

    // Iniciar Quiz
    renderQuizQuestion();
  </script>
</body>
</html>