
class FeedSocial {
  constructor() {
    this.publicacoes = [];
  }

  publicar(usuario, texto) {
    const post = {
      id: Date.now(),
      usuario: usuario,
      texto: texto,
      curtidas: 0,
      comentarios: []
    };

    this.publicacoes.unshift(post);
    console.log("Publicação criada!", post);
  }

  curtir(id) {
    const post = this.publicacoes.find(p => p.id === id);

    if (post) {
      post.curtidas++;
      console.log("Curtida adicionada!");
    }
  }

  comentar(id, comentario) {
    const post = this.publicacoes.find(p => p.id === id);

    if (post) {
      post.comentarios.push(comentario);
      console.log("Comentário adicionado!");
    }
  }

  mostrarFeed() {
    console.log("===== FEED SOCIAL =====");

    this.publicacoes.forEach(post => {
      console.log("Usuário:", post.usuario);
      console.log("Postagem:", post.texto);
      console.log("Curtidas:", post.curtidas);
      console.log("Comentários:", post.comentarios);
      console.log("----------------------");
    });
  }
}

// Criando o feed
const feed = new FeedSocial();

// Publicações
feed.publicar("Pedro", "Olá, pessoal! Bem-vindos ao meu feed.");
feed.publicar("Maria", "Hoje é um ótimo dia para aprender!");

// Interações
feed.curtir(feed.publicacoes[0].id);
feed.comentar(feed.publicacoes[0].id, "Muito legal!");

// Exibir publicações
feed.mostrarFeed();
