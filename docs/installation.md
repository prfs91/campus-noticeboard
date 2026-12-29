# Instalar e abrir no seu computador

Do zero até o app aberto, em Windows, Linux ou Mac. Leva uns 15 minutos.

**Não precisa de senha nem de banco de dados.** Sem configuração, o app abre em modo demonstração, com pessoas inventadas.

## 1. Instale o Git e o Node.js

O Git baixa e guarda versões do projeto. O Node.js executa o app. Você precisa do Node **24 ou mais novo**.

### Windows

1. Abra o **PowerShell**: tecla Windows, digite `powershell`, Enter.
2. Cole, uma linha por vez:

   ```powershell
   winget install Git.Git
   winget install OpenJS.NodeJS.LTS
   ```

3. Feche o PowerShell e abra de novo, para ele encontrar os programas.

Sem `winget`? Baixe os instaladores em [git-scm.com](https://git-scm.com/downloads) e [nodejs.org](https://nodejs.org/pt/download).

### Linux (Ubuntu, Debian, Mint)

```bash
sudo apt update
sudo apt install -y git curl
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
source ~/.bashrc
nvm install 24
```

O `source` faz o terminal que já estava aberto enxergar o `nvm`. Se você usa `zsh`, troque por `source ~/.zshrc`.

Em outra distribuição, troque o `apt` pelo gerenciador dela (`dnf`, `pacman`).

### Mac

Com o [Homebrew](https://brew.sh/pt-br/):

```bash
brew install git node
```

Sem o Homebrew: rode `xcode-select --install` para o Git e baixe o Node em [nodejs.org](https://nodejs.org/pt/download).

### Confira

```bash
git --version
node --version
```

O segundo comando precisa mostrar `v24` ou um número maior.

## 2. Baixe o projeto (clonar)

Escolha a pasta onde quer guardar e rode:

```bash
git clone https://github.com/prfs91/campus-noticeboard.git
cd campus-noticeboard
```

O `cd` entra na pasta. Os próximos comandos são sempre dentro dela.

Já usava o `nvm`? Rode `nvm install` aqui dentro: ele lê a versão certa no arquivo `.nvmrc`.

Se você quer mudar o projeto e enviar, clone a sua cópia: veja [Como ajudar](../CONTRIBUTING.md).

## 3. Instale as bibliotecas

```bash
npm ci
```

O `npm ci` instala as versões exatas do `package-lock.json`, iguais às de todo mundo. Use `npm install` só para acrescentar uma biblioteca nova.

## 4. Abra

```bash
npm run dev
```

Abra no navegador o endereço que aparece, quase sempre **http://localhost:5173**.

Para parar, volte ao terminal e aperte `Ctrl + C`.

**No celular, sem instalar nada:** rode `npm run dev -- --host`, ligue o celular no mesmo Wi-Fi e abra o endereço de **Network** que aparece.

## No VS Code

Abra a pasta do projeto. O editor oferece as extensões recomendadas: clique em **Instalar**.

Não ofereceu? Abra Extensões (`Ctrl + Shift + X`), digite `@recommended` e clique na nuvem ao lado de **Recomendações do Workspace**. No Linux e no Mac, este comando instala todas:

```bash
grep -oE '"[^" ]+\.[^" ]+"' .vscode/extensions.json | tr -d '"' | xargs -n 1 code --install-extension
```

A mensagem `is already installed` não é erro: a extensão já estava lá.

## Trocou de computador?

O clone traz só o que foi enviado ao GitHub. Refaça os passos 1 a 4 e confira três coisas:

1. **Seu nome no Git.** Sem ele, o commit falha. O endereço `noreply` está no GitHub, em **Settings > Emails**, e evita publicar o seu e-mail:

   ```bash
   git config --global user.name "Seu Nome"
   git config --global user.email "SEU-ENDERECO@users.noreply.github.com"
   ```

2. **Sua branch.** O clone abre na `main`. O que ainda não foi juntado está em outra branch. Veja a lista e troque:

   ```bash
   git branch -r
   git switch nome-da-branch
   ```

3. **O que não vai para o GitHub.** Senhas ficam no `.env`, que precisa ser criado de novo em cada computador.

## Comandos do dia a dia

| Comando            | O que faz                                      |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Abre o app e atualiza a cada mudança no código |
| `npm run conferir` | Confere tipos, estilo, dados e testes          |
| `npm run build`    | Gera a versão final do site, em `dist`         |

## Deu problema?

| Mensagem                                                                                 | O que fazer                                                                                     |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `git` ou `node` não é reconhecido                                                        | Feche o terminal e abra de novo. Se continuar, reinstale o programa.                            |
| `npm.ps1 não pode ser carregado porque a execução de scripts foi desabilitada` (Windows) | Use o Prompt de Comando (`cmd`) no lugar do PowerShell, ou escreva `npm.cmd` no lugar de `npm`. |
| `nvm: comando não encontrado`                                                            | Rode `source ~/.bashrc` ou abra outro terminal.                                                 |
| `N/A: version "v24" is not yet installed`                                                | É só um aviso. Rode `nvm install` na pasta do projeto.                                          |
| Clonei e faltam arquivos                                                                 | Eles estão em outra branch. Veja [Trocou de computador?](#trocou-de-computador)                 |
| `EPERM` ou `symlink` no `npm ci`                                                         | O disco não aceita atalhos, comum em pendrive e disco do Windows. Clone na sua pasta pessoal.   |
| `npm warn install-scripts`                                                               | É só um aviso. O projeto funciona sem aprovar nada.                                             |
| `Unsupported engine`                                                                     | O seu Node é antigo. Volte ao passo 1.                                                          |
| `Port 5173 is in use`                                                                    | O app já está aberto em outro terminal. Abra o endereço novo que aparece.                       |
| `EACCES` no Linux                                                                        | Não use `sudo` com `npm`. Instale o Node pelo `nvm`, como no passo 1.                           |
| Mudei o `.env` e nada mudou                                                              | Pare com `Ctrl + C` e rode `npm run dev` de novo.                                               |
| Quero recomeçar do zero                                                                  | Apague a pasta `node_modules` e rode `npm ci`.                                                  |
