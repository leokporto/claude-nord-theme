[Read in English](README.md)

# nord-theme

Tema de cores para o Claude Desktop baseado na paleta [Nord](https://www.nordtheme.com). Muda só as cores: layout, fontes e espaçamento continuam os do app. Tem variante dark (padrão) e light.

![Claude Desktop com o tema Nord dark](docs/nord-dark.png)

## Instalar

No Claude Desktop: clique em **+** ao lado da caixa de mensagem, abra **Plugins**, escolha **Add marketplace**, informe `leokporto/claude-nord-theme` e clique em **Add plugin**.

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install nord-theme --marketplace leokporto/claude-nord-theme
```

Ou direto no shell:

```
claude plugin install nord-theme --marketplace leokporto/claude-nord-theme
```

O terminal e os editores não desenham temas: as cores aparecem no app.

## Usar

| Comando | O que faz |
|---|---|
| `/nord dark` | Nord escuro (padrão) |
| `/nord light` | Nord claro |
| `/nord auto` | Segue o modo do app |
| `/nord off` | Desliga o tema |

A escolha fica salva em cada máquina.

## Contraste

As cores de texto foram clareadas (dark) ou escurecidas (light) para buscar 4,5:1. Alguns casos no dark ficam abaixo disso: etiquetas coloridas fixas do app, texto marcado, selos dentro de menus e o destaque de código, que usa o tema `nord` do próprio app.

## Créditos

A paleta é do projeto Nord. Este é um tema não oficial, sem vínculo com o Nord nem com a Anthropic.
