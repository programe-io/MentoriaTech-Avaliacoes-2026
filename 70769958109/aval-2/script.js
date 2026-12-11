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

  buscarTarefa(codigo) {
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

    const rotulos = { 1: "Alta", 2: "Média", 3: "Baixa" \};
    const exibicao = this.tarefas.map((t) => ({
      codigo: t.codigo,
      titulo: t.titulo,
      prioridade: `\${t.prioridade\} (\${rotulos[t.prioridade]\})`,
      status: t.concluida ? "Concluída" : "Pendente"
    \}));

    console.table(exibicao);
    return this.tarefas;
  \}

  marcarComoConcluida(codigo) {
    const tarefa = this.buscarTarefa(codigo);
    tarefa.concluida = true;
    return tarefa;
  \}

  alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = this.buscarTarefa(codigo);
    tarefa.prioridade = this.validarPrioridade(novaPrioridade);
    return tarefa;
  \}
\}

// --- Demonstração de uso ---
const gerenciador = new GerenciadorDeTarefas();

try {
  gerenciador.cadastrarTarefa("Preparar apresentação do projeto", 1);
  gerenciador.cadastrarTarefa("Revisar código do módulo de login", 2);
  gerenciador.cadastrarTarefa("Atualizar documentação técnica", 3);

  gerenciador.marcarComoConcluida(1);
  gerenciador.alterarPrioridade(3, 1);

  console.log("Lista atual de tarefas:");
  gerenciador.listarTarefas();

  // Exemplo de validação falhando (título com menos de 5 caracteres):
  gerenciador.cadastrarTarefa("API", 2);
\} catch (erro) {
  console.error("Erro:", erro.message);
\}$0