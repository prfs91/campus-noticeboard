# Protótipo no Figma

As telas foram desenhadas antes do código. Mudar um desenho leva minutos; mudar uma tela pronta leva horas.

**[Abrir o protótipo](https://www.figma.com/design/S4uVkcW65jhGnRZBuvU6in)**

![Telas de computador: entrada, mural, agenda e conferência do atestado](../assets/design/desktop.webp)

![Telas de celular no tema claro e no escuro](../assets/design/mobile.webp)

## Páginas do arquivo

| Página                | O que tem                                                  |
| --------------------- | ---------------------------------------------------------- |
| Fundamentos           | Cores, letras, ícones e componentes                        |
| Computador            | Entrada, mural, agenda, grupo e telas do centro acadêmico  |
| Celular e tema escuro | As telas mais usadas, em 390 px de largura, nos dois temas |

## Do desenho para o código

Cada cor do Figma tem o mesmo nome no código. Quem mexe em um lado encontra o outro.

| No Figma            | No CSS       | Uso                                 |
| ------------------- | ------------ | ----------------------------------- |
| `claro/fundo`       | `--fundo`    | Fundo da página                     |
| `claro/tinta`       | `--tinta`    | Texto principal                     |
| `claro/campo`       | `--campo`    | Menu e tela de entrada              |
| `claro/acao`        | `--acao`     | Botão principal                     |
| `claro/destaque`    | `--destaque` | Item aberto no menu                 |
| `claro/fio-1` a `3` | `--fio-1`…   | Uma cor por turma                   |
| `escuro/…`          | o mesmo nome | O segundo valor, para o tema escuro |

## Decisões

- **Fios coloridos representam as turmas.** Um aviso liga os fios de quem precisa ler. A cor nunca vem sozinha: o nome da turma está sempre escrito.
- **Menu embaixo no celular.** É onde o polegar alcança.
- **Letra Archivo**, livre e com muitos pesos em um arquivo só.
- **Contraste conferido** nos dois temas, para quem tem baixa visão ou usa o celular no sol.

## Quando mudar

Mudou o desenho de uma tela? Atualize primeiro o Figma, depois o código e, por fim, as imagens desta página.
