# Como ajudar

Qualquer pessoa pode ajudar: aluno, professor, veterano, gente de fora do curso. Não precisa saber programar.

## Tenho uma ideia ou achei um erro

1. Entre em [Issues](https://github.com/prfs91/campus-noticeboard/issues) e veja se alguém já contou.
2. Clique em **New issue** e escolha o tipo.
3. Escreva com as suas palavras. A página é pública: não coloque dados de ninguém.

## Quero mudar o código

Você faz uma cópia do projeto na sua conta (fork), muda a cópia e pede para trazer a mudança (pull request).

1. Na página do projeto, clique em **Fork** e depois em **Create fork**.
2. Baixe a **sua** cópia. Troque `SEU-USUARIO`:

   ```bash
   git clone https://github.com/SEU-USUARIO/campus-noticeboard.git
   cd campus-noticeboard
   npm ci
   ```

3. Crie um ramo, que é uma linha separada só para esta mudança. O nome diz o tipo e o assunto:

   ```bash
   git switch -c fix/filtro-da-agenda
   ```

4. Abra o app com `npm run dev`, mude o que quiser e veja o resultado na hora.
5. Confira se nada quebrou:

   ```bash
   npm run formatar
   npm run conferir
   ```

6. Guarde e envie:

   ```bash
   git add .
   git status
   git commit -m "fix: corrigir o filtro da agenda no celular"
   git push -u origin fix/filtro-da-agenda
   ```

   Leia a lista do `git status` antes do commit. Se aparecer `.env`, pare: ele não pode ir.

7. O GitHub mostra o botão **Compare & pull request**. Conte o que mudou e envie.

Os testes rodam sozinhos no pull request. Se algo ficar vermelho, clique para ver o motivo e envie outro commit no mesmo ramo.

**Atualizar a sua cópia** antes de começar outra mudança: na página do seu fork, clique em **Sync fork** e depois rode `git switch main` e `git pull`.

## Ramos e commits

O começo do título diz o tipo da mudança, no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/). O ramo usa a mesma palavra.

| Tipo       | Quando usar                                   | Exemplo de ramo         |
| ---------- | --------------------------------------------- | ----------------------- |
| `feat`     | A pessoa que usa o app ganha algo novo        | `feat/agenda`           |
| `fix`      | Conserta um erro                              | `fix/filtro-da-agenda`  |
| `docs`     | Só texto: manual ou comentário                | `docs/instalacao`       |
| `refactor` | Muda a organização, sem mudar o que o app faz | `refactor/datas`        |
| `test`     | Só testes                                     | `test/regras-de-acesso` |
| `chore`    | Ferramentas e configuração                    | `chore/prettier`        |
| `ci`       | Verificações automáticas                      | `ci/telas`              |

Um commit faz uma coisa só. Título no imperativo, com até 72 letras. O corpo explica o motivo.

## Combinados do código

- Nomes de variáveis, funções e tabelas em português, sem acento. Pastas e arquivos em inglês.
- Uma função faz uma coisa. Repetiu pela terceira vez? Vira função em `src/utils` ou `supabase/functions/_shared`.
- Função recursiva só quando o dado também é aninhado, como pastas dentro de pastas.
- Comentário explica o motivo, não o que a linha já diz.
- Senha ou chave nunca vai para o código.
- Testes, exemplos e imagens usam pessoas inventadas.
- Texto de tela é curto e sem termo técnico. Botão com ícone tem nome escrito.

## Por onde começar

- Conferir datas e links em `data/reference`.
- Testar com leitor de tela, letra grande ou celular antigo e contar o que achou.
