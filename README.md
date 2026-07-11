# Caixa Manager

Gerenciador de caixas de rede com controle de portas, PPPoE e sinal, com cópia rápida dos dados para envio.

Feito para técnicos que precisam organizar rapidamente as informações de várias caixas — cada uma com até 16 portas — e copiar esses dados formatados para colar em relatórios, chamados ou mensagens.

## Funcionalidades

- **Múltiplas caixas em abas** — crie, alterne e feche quantas caixas precisar.
- **16 portas por caixa**, cada uma com campos de:
  - Porta (valor/status)
  - PPPoE (opcional)
  - Sinal (opcional)
- **Indicador visual por porta** — um LED verde mostra na hora quais portas já estão preenchidas.
- **Cópia com um clique**:
  - **Copiar 16 portas** — copia todas as portas da caixa ativa.
  - **Copiar 8 portas** — copia apenas as 8 primeiras, para caixas menores.
- PPPoE e Sinal só aparecem no texto copiado quando estiverem preenchidos, mantendo a mensagem limpa.
- Interface responsiva, adaptada para desktop e celular.
- Nenhuma instalação ou backend necessário — roda direto no navegador.

## Como usar

1. Clique em **+ Adicionar caixa** para criar uma nova caixa.
2. Dê um nome para a caixa (ex: endereço, identificação do rack, etc.).
3. Preencha os dados de cada porta conforme necessário.
4. Clique em **Copiar 16 portas** ou **Copiar 8 portas** para copiar os dados formatados para a área de transferência.
5. Cole o texto onde precisar (WhatsApp, chamado, planilha, etc.).

## Rodando o projeto localmente

Não há dependências nem build — é HTML, CSS e JavaScript puros.

```bash
git clone https://github.com/seu-usuario/caixa-manager.git
cd caixa-manager
```

Depois é só abrir o `index.html` no navegador, ou servir a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
```

## Estrutura do projeto

```
caixa-manager/
├── index.html   # Estrutura da página
├── style.css    # Estilos e responsividade
└── script.js    # Lógica das caixas, portas e cópia dos dados
```

## Tecnologias

- HTML5
- CSS3 (Grid, variáveis CSS, responsivo)
- JavaScript (vanilla, sem frameworks ou dependências)

## Licença

Distribuído livremente. Sinta-se à vontade para usar, adaptar e contribuir.
