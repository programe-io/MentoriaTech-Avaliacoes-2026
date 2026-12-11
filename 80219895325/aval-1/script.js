* { margin: 0; padding: 0; box-sizing: border-box; font-family: Arial, sans-serif; }
body { background: #fafafa; }

header { background: white; border-bottom: 1px solid #dbdbdb; position: fixed; top: 0; left: 0; width: 100%; z-index: 10; }
.header-conteudo { max-width: 1000px; margin: 0 auto; padding: 0 16px; height: 56px; display: flex; align-items: center; justify-content: space-between; }
.logo { font-size: 22px; font-weight: bold; font-style: italic; }
.btn-menu { background: none; border: none; font-size: 22px; cursor: pointer; }
.menu-desktop { display: none; align-items: center; gap: 16px; }
.menu-desktop input { background: #efefef; border: none; border-radius: 8px; padding: 8px 12px; outline: none; }
.avatar-pequeno { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }

main { max-width: 1000px; margin: 0 auto; padding: 72px 16px 80px; display: flex; gap: 32px; }
.feed { width: 100%; }

.stories { background: white; border: 1px solid #dbdbdb; border-radius: 8px; padding: 16px; display: flex; gap: 16px; overflow-x: auto; margin-bottom: 16px; }
.story { text-align: center; flex-shrink: 0; }
.story img { width: 56px; height: 56px; border-radius: 50%; border: 2px solid #e1306c; object-fit: cover; }
.story p { font-size: 12px; margin-top: 4px; }

.post { background: white; border: 1px solid #dbdbdb; border-radius: 8px; margin-bottom: 16px; }
.post-topo { display: flex; align-items: center; gap: 12px; padding: 12px; }
.post-topo img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }
.post-topo p { font-weight: bold; font-size: 14px; }
.post img.foto-post { width: 100%; height: 400px; object-fit: cover; display: block; }
.acoes { display: flex; justify-content: space-between; padding: 12px; font-size: 20px; }
.acoes div { display: flex; gap: 16px; }
.acoes button { background: none; border: none; font-size: 20px; cursor: pointer; }
.legenda { padding: 0 12px 16px; font-size: 14px; }
.legenda .curtidas { font-weight: bold; margin-bottom: 4px; }
.tempo { font-size: 12px; color: #8e8e8e; margin-top: 6px; }

aside { display: none; width: 33%; }
.aside-interna { position: sticky; top: 80px; }
.meu-perfil { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
.meu-perfil img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
.meu-perfil .nome { font-weight: bold; font-size: 14px; }
.meu-perfil .sub { font-size: 12px; color: #8e8e8e; }
.btn-azul { margin-left: auto; background: none; border: none; color: #0095f6; font-weight: bold; font-size: 12px; cursor: pointer; }
.titulo-sugestao { font-size: 14px; font-weight: bold; color: #8e8e8e; margin-bottom: 12px; }
.sugestao { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.sugestao img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }
.sugestao p { font-size: 14px; font-weight: bold; }

nav { position: fixed; bottom: 0; left: 0; width: 100%; background: white; border-top: 1px solid #dbdbdb; }
nav .nav-conteudo { display: flex; justify-content: space-around; padding: 12px 0; font-size: 22px; }

@media (min-width: 768px) {
  .btn-menu { display: none; }
    .menu-desktop { display: flex; }
      .feed { width: 66%; }
        aside { display: block; }
          nav { display: none; }
            main { padding-bottom: 40px; }
            }