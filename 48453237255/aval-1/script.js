* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background-color: #f4f4f9;
  color: #333;
}

.cabecalho {
  background-color: #1e293b;
  color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.cabecalho nav a {
  color: white;
  text-decoration: none;
  margin-left: 15px;
  font-weight: bold;
}

.container {
  max-width: 1000px;
  margin: 20px auto;
  padding: 0 15px;
  display: flex;
  gap: 20px;
}

.posts {
  flex: 3;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card, .barra-lateral {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.data {
  font-size: 0.85rem;
  color: #666;
  margin: 5px 0 10px;
}

.barra-lateral {
  flex: 1;
  height: fit-content;
}

.rodape {
  text-align: center;
  padding: 20px;
  background-color: #1e293b;
  color: white;
  margin-top: 40px;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}