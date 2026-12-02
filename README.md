# Portfólio — Lucca Americo

Site pessoal com os cases navegáveis de Youcar (YouAtende e Youhub), Entrelina, Ruma e CRTGM. É estático: sem build e sem backend, publicado pelo GitHub Pages.

## Estrutura

```
index.html          página principal
js/resources.js     aponta o runtime para os arquivos locais e para a pasta de cada tela
lib/                runtime das telas (dc-runtime) e React 18.3.1
screens/<projeto>/  telas das imersões, carregadas sob demanda
assets/             logos e favicon
```

As telas usam o formato `.dc.html`: marcação em `<x-dc>` e a lógica numa classe `Component` no `<script data-dc-script>` do próprio arquivo. A página principal importa cada uma com `<dc-import name="NomeDaTela">`, e o `js/resources.js` resolve o caminho pelo prefixo do nome (`Crt…` vai para `screens/crtgm/`, e assim por diante). As versões mobile do CRTGM terminam em `M` (`CrtDashboardM`) e são escolhidas pela largura da tela.

## Rodando localmente

As telas são carregadas via `fetch`, então é preciso um servidor; abrir o `index.html` direto no navegador não funciona.

```
npx serve .
```

ou `python -m http.server`, e acessar `http://localhost:3000` (ou `:8000`).

## Manutenção

- Contato: o WhatsApp aparece no bloco de contato do `index.html` e em `data-props` (`whatsapp`, usado pelo formulário), no fim do arquivo. O e-mail fica no bloco de contato.
- Novo case: crie a tela em `screens/<projeto>/`, adicione o prefixo em `js/resources.js` se for uma pasta nova e o roteiro no objeto `PROJ` do `index.html`.
- Responsivo: cada app tem um bloco `/* mobile */` no próprio `<style>`. A variável `--dock` reserva o espaço do roteiro da imersão no celular e vale zero fora dele.

## Deploy

GitHub Pages servindo a branch `main` a partir da raiz. Cada push publica em cerca de um minuto. O `.nojekyll` evita o processamento do Jekyll.
