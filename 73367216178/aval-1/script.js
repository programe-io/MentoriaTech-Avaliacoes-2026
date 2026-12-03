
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

console.log(bfs(grafo, "A")); // ["A",$0