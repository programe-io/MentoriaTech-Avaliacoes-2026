JavaScript
class GerenciadorDeTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoCodigo = 1;
  \}

  validarTitulo(titulo) {
    if (typeof titulo !== "string" || titulo.trim().length < 5) {
      throw new Error("O título deve ter no mínimo 5 caracteres.");
    \}
    return titulo.trim();
  \}

  validarPrioridade(prioridade) {
    if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
      throw new Error("A prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa).");
    \}
    return prioridade;
  \}

  buscarTarefaPorCodigo(codigo) {
    const tarefa = this.tarefas.find((item) => item.codigo === codigo);
    if (!tarefa) {
      throw new Error(`Tarefa com código \${codigo\} não encontrada.`);
    \}
    return tarefa;
  \}

  cadastrarTarefa(titulo, prioridade) {
    const tituloValido = this.validarTitulo(titulo);
    const prioridadeValida = this.validarPrioridade(prioridade);

    const novaTarefa = {
      codigo: this.proximoCodigo++,
      titulo: tituloValido,
      prioridade: prioridadeValida,
      concluida: false
    \};

    this.tarefas.push(novaTarefa);
    return novaTarefa;
  \}

  listarTarefas() {
    if (this.tarefas.length === 0) {
      console.log("Nenhuma tarefa cadastrada.");
      return [];
    \}

    const formatadas = this.tarefas.map((t) => ({
      codigo: t.codigo,
      titulo: t.titulo,
      prioridade: `\${t.prioridade\} (\${this.rotuloPrioridade(t.prioridade)\})`,
      status: t.concluida ? "Concluída" : "Pendente"
    \}));

    console.table(formatadas);
    return this.tarefas;
  \}

  marcarComoConcluida(codigo) {
    const tarefa = this.buscarTarefaPorCodigo(codigo);
    tarefa.concluida = true;
    return tarefa;
  \}

  alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = this.buscarTarefaPorCodigo(codigo);
    tarefa.prioridade = this.validarPrioridade(novaPrioridade);
    return tarefa;
  \}

  rotuloPrioridade(prioridade) {
    const mapa = { 1: "Alta", 2: "Média", 3: "Baixa" \};
    return mapa[prioridade];
  \}
\}

// --- Exemplo de uso ---
const sistema = new GerenciadorDeTarefas();

try {
  sistema.cadastrarTarefa("Estudar JavaScript moderno", 1);
  sistema.cadastrarTarefa("Revisar pull requests", 2);
  sistema.cadastrarTarefa("Organizar documentação do projeto", 3);

  sistema.marcarComoConcluida(1);
  sistema.alterarPrioridade(3, 1);

  console.log("Lista de tarefas:");
  sistema.listarTarefas();

  // Exemplo de erro de validação:
  sistema.cadastrarTarefa("Curto", 1);
\} catch (erro) {
  console.error("Erro:", erro.message);
\}$0