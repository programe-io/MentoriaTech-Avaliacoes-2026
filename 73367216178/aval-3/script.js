onst grafo = {
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A", "D"],
  D: ["B", "C"]
\};

function bfs(grafo, inicio) {
  const visitados = new Set([inicio]);
  const fila = [inicio];
  const ordem = [];

  while (fila.length > 0) {
    const vertice = fila.shift();
    ordem.push(vertice);

    for (const vizinho of grafo[vertice] ?? []) {
      if (!visitados.has(vizinho)) {
        visitados.add(vizinho);
        fila.push(vizinho);
      \}
    \}
  \}

  return ordem;
\}

console.log(bfs(grafo, "A")); // ["A", "B", "C", "D"]




Explique como esse código funciona

Adapte para receber o grafo do usuário$0