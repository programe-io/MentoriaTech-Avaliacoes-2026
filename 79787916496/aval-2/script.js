
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #080808;
  color: white;
  font-family: Arial, sans-serif;
}

/* CABEÇALHO */

header {
  background: #111;
  padding: 18px;
  text-align: center;
  font-size: 28px;
  font-weight: bold;
  border-bottom: 1px solid #333;
}

header span {
  color: #25f4ee;
}

/* ORGANIZAÇÃO PRINCIPAL */

.layout {
  display: flex;
  min-height: 90vh;
}

/* MENU LATERAL */

.sidebar {
  width: 220px;
  padding: 20px;
  border-right: 1px solid #333;
}

.sidebar button {
  display: block;
  width: 100%;
  padding: 15px;
  margin-bottom: 10px;
  color: white;
  background: transparent;
  border: none;
  text-align: left;
  font-size: 16px;
  cursor: pointer;
  border-radius: 8px;
}

.sidebar button:hover {
  background: #292929;
}

/* ÁREA DOS VÍDEOS */

.feed {
  flex: 1;
  max-width: 650px;
  margin: auto;
  padding: 20px;
}

.post {
  height: 570px;
  margin-bottom: 25px;
  border-radius: 15px;
  overflow: hidden;
  position: relative;
  background: linear-gradient(
    145deg,
    #145b78,
    #713c91,
    #db4774
  );
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.post:nth-child(2) {
  background: linear-gradient(
    145deg,
    #e6a12b,
    #d74a67,
    #70449d
  );
}

.post:nth-child(3) {
  background: linear-gradient(
    145deg,
    #087c70,
    #1a426d,
    #24213e
  );
}

/* CONTEÚDO DO VÍDEO */

.content {
  padding: 25px;
  text-shadow: 0 2px 8px #000;
}

.content .emoji {
  font-size: 100px;
}

.content h2 {
  margin: 15px;
  font-size: 30px;
}

/* BOTÕES DE INTERAÇÃO */

.actions {
  position: absolute;
  right: 15px;
  bottom: 20px;
}

.actions button {
  display: block;
  width: 48px;
  height: 48px;
  margin: 12px 0;
  border-radius: 50%;
  border: none;
  background: #ffffff30;
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition: 0.3s;
}

.actions button:hover {
  background: #fe2c55;
  transform: scale(1.1);
}

/* INFORMAÇÕES DO PERFIL */

.info {
  position: absolute;
  left: 15px;
  bottom: 20px;
  text-align: left;
  max-width: 75%;
}

.info p {
  margin-top: 8px;
  font-size: 14px;
}

/* INFORMAÇÕES SOBRE O TIKTOK */

.informacoes {
  background: #1c1c22;
  padding: 22px;
  border-radius: 12px;
  margin-bottom: 25px;
  line-height: 1.7;
  border: 1px solid #333;
}

.informacoes h2 {
  color: #25f4ee;
  margin-bottom: 15px;
}

.informacoes h3 {
  color: #fe2c55;
  margin-top: 18px;
  margin-bottom: 7px;
}

.informacoes p,
.informacoes li {
  color: #ddd;
  font-size: 14px;
}

.informacoes ul {
  padding-left: 22px;
}

/* JANELA DE PUBLICAÇÃO */

.modal {
  display: none;
  position: fixed;
  inset: 0;
  background: #000b;
  justify-content: center;
  align-items: center;
  z-index: 10;
}

.modal-content {
  background: #222;
  padding: 25px;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
}

.modal input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: none;
  border-radius: 6px;
}

/* BOTÕES */

button {
  transition: 0.3s;
}

button:hover {
  opacity: 0.8;
}

/* RESPONSIVIDADE PARA CELULARES */

@media(max-width:700px) {
  .sidebar {
    display: none;
  }

  .feed {
    padding: 10px;
  }

  .post {
    height: 75vh;
  }

  .content h2 {
    font-size: 24px;
  }

  .content .emoji {
    font-size: 75px;
  }

  .informacoes {
    padding: 15px;
  }
}
