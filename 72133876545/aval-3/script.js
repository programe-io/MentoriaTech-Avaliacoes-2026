body {
  font-family: sans-serif;
  background: #f4f6f9;
  display: flex;
  justify-content: center;
  padding: 40px 16px;
}

.container {
  background: #ffffff;
  padding: 24px;
  border-radius: 8px;
  width: 100%;
  max-width: 380px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.campo {
  display: flex;
  flex-direction: column;
  margin-bottom: 14px;
}

input {
  padding: 8px 10px;
  margin-top: 4px;
  font-size: 1rem;
}

button {
  width: 100%;
  padding: 10px;
  font-size: 1rem;
  cursor: pointer;
}

.resultado {
  margin-top: 18px;
  padding: 12px;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.abaixo, .sobrepeso { background: #fff3cd; }
.normal { background: #d1e7dd; }
.obesidade, .erro { background: #f8d7da; }
