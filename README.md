# állan vieira. — Portfólio

Site estático do portfólio profissional de Állan Vieira, publicado em **https://allanvieira.com**.
Slogan: **tecnologia que entende o negócio.**

## Nova identidade visual (2026)

Migração do tema escuro azul SaaS para a identidade criada por Állan e Nick:

- **Paleta:** fundo claro off-white `#F6F4FC`, violeta `#7047EB`, lavanda `#C9B8FA`,
  ameixa escuro `#29213D` (textos e rodapé) e verde-lima `#DDF78B` como acento pontual.
- **Marca:** nome em minúsculas `állan vieira.` e monograma **ÁV** em SVG
  (Á violeta com acento lavanda, V ameixa, ponto final lavanda) — também no `favicon.svg`
  e na `og-image.png` regenerada.
- **Tipografia:** Outfit (títulos e corpo) + JetBrains Mono (detalhes `</>`), via Google Fonts,
  com fallback para fontes do sistema.
- **Mascote stickman** como alter ego bem-humorado, desenhado em SVG inline:
  - no hero, ele monta a logo (carrega o Á, arrasta o V, percebe que esqueceu o acento,
    volta correndo buscá-lo, coloca o acento e apresenta a marca) — sequência de ~4s, uma vez;
  - durante o scroll (desktop), cai em queda livre na lateral e abre o paraquedas
    perto do fim da página, aterrissando na cena final "tela 404" da home;
  - aparece nos cards de serviço (empurrando a planilha em Automação etc.),
    no diferencial, no processo, no contato, em cada estudo de caso
    (mala no Locker Rio, coração no Atípicos, folha na Casa da Mãe Granola,
    caixa no WM Cloud, presente no Chá de Casa Nova) e na página 404
    ("Eu juro que funcionava ontem.").
- **Final da página:** cena "tela 404" encenada na home (janela de erro simulada +
  mascote pousando de paraquedas); nos cases, a piada `error 404 — não é erro não,
  acabou mesmo.` continua no rodapé.
- Todas as animações respeitam `prefers-reduced-motion` (logo pronta, sem queda livre).

Conteúdo, seções, cases, links, screenshots e SEO (titles, metas, `sitemap.xml`,
`robots.txt`, `llms.txt`, `netlify.toml`) foram preservados da versão anterior.
A tag da Casa da Mãe Granola foi padronizada como "Presença Digital • SEO local".

## Contato

- Site: https://allanvieira.com
- E-mail: allan@allanvieira.com
- GitHub: https://github.com/VieiraAllan/

## Projetos em destaque

### Locker Rio
Sistema web de gestão de lockers e guarda de bagagens, em uso real. Detalhes no [estudo de caso](https://allanvieira.com/cases/locker-rio.html).

| Login | Painel de lockers |
|---|---|
| ![Login](assets/screenshots/locker-rio/login-dark.png) | ![Painel](assets/screenshots/locker-rio/painel-dark.png) |

![Locações ativas](assets/screenshots/locker-rio/locacoes-ativas.png)

## Estrutura

- `index.html` — homepage principal.
- `404.html` — página de erro na nova identidade.
- `cases/locker-rio.html` — estudo de caso Locker Rio.
- `cases/atipicos.html` — estudo de caso Atípicos.
- `cases/casa-mae-granola.html` — estudo de caso Casa da Mãe Granola.
- `cases/wm-cloud.html` — estudo de caso WM Cloud.
- `cases/cha-de-casa-nova.html` — estudo de caso Chá de Casa Nova.
- `assets/css/styles.css` — estilos globais e animações do mascote.
- `assets/js/main.js` — menu, revelação de seções, cena do hero e mascote do scroll.
- `assets/favicon.svg` — monograma ÁV.
- `assets/og-image.png` — imagem de compartilhamento (1200×630).
- `robots.txt`, `sitemap.xml` e `llms.txt` — SEO.
- `netlify.toml` — configuração de publicação no Netlify (publica a raiz).

## Como testar localmente

HTML, CSS e JavaScript puros, sem etapa de build. Na pasta do site:

```bash
python3 -m http.server 8000
```

Depois abra http://localhost:8000 no navegador. Para ver a página 404,
acesse http://localhost:8000/404.html. (Abrir o `index.html` direto pelo
arquivo também funciona, mas o servidor local reproduz melhor os caminhos.)

## Publicação

O site é publicado pelo Netlify a partir da branch `main` deste repositório
(ou arrastando a pasta/zip para o Netlify Drop, para testar antes).

## Licença

Conteúdo e código deste portfólio com todos os direitos reservados. Disponível publicamente apenas para consulta; não é permitido copiar ou reutilizar sem autorização por escrito.

## Ajustes pós-teste (17/12/2026)
- Contraste em fundos escuros: mascote da queda livre clareia (traço off-white) sobre contato/rodapé ameixa, com transição suave; V do monograma no rodapé em off-white; mascote do card de contato com traço claro.
- Cena final "tela 404" encenada antes do rodapé da home: janela de erro simulada (selo "erro simulado"), mascote pousando de paraquedas ao lado com balão "não é erro não, acabou mesmo", botões voltar ao topo/WhatsApp. No mobile e com prefers-reduced-motion, o mascote aparece parado na cena.
