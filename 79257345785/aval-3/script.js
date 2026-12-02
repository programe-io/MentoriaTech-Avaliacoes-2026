import copy

class DamasIA:
    def __init__(self):
        # 'b' = branca, 'B' = Dama branca, 'p' = preta (IA), 'P' = Dama preta
        self.tab = [[' ' for _ in range(8)] for _ in range(8)]
        for l in range(8):
            for c in range(8):
                if (l + c) % 2 != 0:
                    if l < 3: self.tab[l][c] = 'p'
                    elif l > 4: self.tab[l][c] = 'b'
                    else: self.tab[l][c] = '.'

    def imprimir(self):
        print("\n    0 1 2 3 4 5 6 7")
        print("  +-----------------+")
        for i, linha in enumerate(self.tab):
            print(f"{i} | " + " ".join(linha) + " |")
        print("  +-----------------+")

    def dentro(self, l, c):
        return 0 <= l < 8 and 0 <= c < 8

    def movimentos_validos(self, tab, cor):
        capturas = []
        simples = []
        inimigos = ('p', 'P') if cor == 'b' else ('b', 'B')
        amigos = ('b', 'B') if cor == 'b' else ('p', 'P')

        for l in range(8):
            for c in range(8):
                peca = tab[l][c]
                if peca not in amigos:
                    continue

                is_dama = peca.isupper()
                dirs = [(-1, -1), (-1, 1), (1, -1), (1, 1)]

                for dl, dc in dirs:
                    if not is_dama:
                        # Movimento simples (apenas para frente)
                        if (cor == 'b' and dl == -1) or (cor == 'p' and dl == 1):
                            nl, nc = l + dl, c + dc
                            if self.dentro(nl, nc) and tab[nl][nc] == '.':
                                simples.append(((l, c), (nl, nc), None))
                        # Captura (pode ser para frente ou para trás na regra brasileira)
                        ml, mc = l + dl, c + dc
                        nl, nc = l + 2*dl, c + 2*dc
                        if self.dentro(nl, nc) and tab[ml][mc] in inimigos and tab[nl][nc] == '.':
                            capturas.append(((l, c), (nl, nc), (ml, mc)))
                    else:
                        # Dama voadora (longo alcance)
                        dist = 1
                        inimigo_encontrado = None
                        while True:
                            nl, nc = l + dl*dist, c + dc*dist
                            if not self.dentro(nl, nc): break
                            alvo = tab[nl][nc]
                            if alvo == '.':
                                if inimigo_encontrado:
                                    capturas.append(((l, c), (nl, nc), inimigo_encontrado))
                                else:
                                    simples.append(((l, c), (nl, nc), None))
                            elif alvo in inimigos and not inimigo_encontrado:
                                inimigo_encontrado = (nl, nc)
                            else:
                                break
                            dist += 1

        # Regra oficial: captura é obrigatória se existir
        return capturas if capturas else simples

    def aplicar_movimento(self, tab, mov):
        novo_tab = copy.deepcopy(tab)
        (lo, co), (ld, cd), cap = mov
        peca = novo_tab[lo][co]
        novo_tab[lo][co] = '.'
        if cap:
            novo_tab[cap[0]][cap[1]] = '.'
        # Coroação
        if peca == 'b' and ld == 0: peca = 'B'
        elif peca == 'p' and ld == 7: peca = 'P'
        novo_tab[ld][cd] = peca
        return novo_tab

    def avaliar(self, tab):
        pontos = 0
        for l in range(8):
            for c in range(8):
                p = tab[l][c]
                if p == 'p': pontos += 10
                elif p == 'P': pontos += 30
                elif p == 'b': pontos -= 10
                elif p == 'B': pontos -= 30
        return pontos

    def minimax(self, tab, prof, maximizando):
        cor = 'p' if maximizando else 'b'
        movs = self.movimentos_validos(tab, cor)
        if prof == 0 or not movs:
            return self.avaliar(tab), None

        melhor_mov = movs[0]
        if maximizando:
            max_eval = -9999
            for m in movs:
                ev, _ = self.minimax(self.aplicar_movimento(tab, m), prof - 1, False)
                if ev > max_eval:
                    max_eval = ev
                    melhor_mov = m
            return max_eval, melhor_mov
        else:
            min_eval = 9999
            for m in movs:
                ev, _ = self.minimax(self.aplicar_movimento(tab, m), prof - 1, True)
                if ev < min_eval:
                    min_eval = ev
                    melhor_mov = m
            return min_eval, melhor_mov

    def jogar(self):
        while True:
            self.imprimir()
            movs_b = self.movimentos_validos(self.tab, 'b')
            if not movs_b:
                print("Fim de jogo! As Pretas (IA) venceram.")
                break

            print("Seus movimentos válidos (origem -> destino):")
            for i, m in enumerate(movs_b):
                print(f"[{i}] {m[0]} -> {m[1]} {'(CAPTURA)' if m[2] else ''}")

            escolha = int(input("Escolha o número da jogada: "))
            self.tab = self.aplicar_movimento(self.tab, movs_b[escolha])

            # Turno da IA (profundidade 3)
            _, mov_ia = self.minimax(self.tab, 3, True)
            if not mov_ia:
                self.imprimir()
                print("Parabéns! Você venceu a IA.")
                break
            print(f"\nIA jogou: {mov_ia[0]} -> {mov_ia[1]}")
            self.tab = self.aplicar_movimento(self.tab, mov_ia)

if __name__ == "__main__":
    jogo = DamasIA()
    jogo.jogar()
