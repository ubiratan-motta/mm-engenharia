# MM Engenharia e Tecnologia — Site Institucional

Site institucional da **MM Engenharia e Tecnologia**, de Curitiba (PR): sistemas, dados e inteligência. Apresenta PayPro, OrçaPro, BeautyPro e CoachPro e o desenvolvimento sob medida.

> Projeto estático (HTML + CSS + JS) publicado no **GitHub Pages** em [www.mmenge.com](https://www.mmenge.com).

## Stack

- **HTML5** semântico + acessibilidade (ARIA, skip-link, `prefers-reduced-motion`)
- **CSS3** puro, com os tokens do padrão visual MM em variáveis CSS
- **JavaScript** vanilla: scroll reveal, menu mobile, formulário e eventos de medição
- **Fonte:** Inter (400–800), hospedada em `assets/fonts` (sem Google Fonts)
- **Hospedagem:** GitHub Pages, domínio `www.mmenge.com` (arquivo `CNAME`)

## Estrutura

```
.
├── index.html                # Página única
├── privacidade.html          # Política de Privacidade (LGPD)
├── robots.txt · sitemap.xml
├── favicon.svg · favicon.ico · apple-touch-icon.png
├── assets/
│   ├── css/styles.css        # Padrão visual MM
│   ├── js/main.js            # Interações, formulário, medição
│   ├── fonts/                # Inter (woff2)
│   ├── logos/                # Logos oficiais (SVG e PNG)
│   ├── icons/                # Ícones PNG
│   └── images/               # OG image e prints dos sistemas (sistemas/)
├── .github/                  # Templates e workflow de deploy
└── README.md
```

Não versionados (`.gitignore`): `contratos/`, `orçamentos/` e `assets/images/_originais/` (capturas sem tratamento, com dados pessoais).

## Padrão visual MM

| Uso                           | Cor                   |
|-------------------------------|-----------------------|
| Marinho (fundo escuro/texto)  | `#0F2A44`             |
| Verde-menta (destaque escuro) | `#5FD0AE`             |
| Verde MM (marca, claro)       | `#176B5B`             |
| Verde profundo (PayPro)       | `#0F3D34`             |
| Laranja (acento, botões)      | `#E07A3F`             |
| Laranja em texto claro/escuro | `#B8531F` / `#F2A272` |
| Off-white                     | `#F4F6F5`             |

Inter em tudo; títulos em peso 800 com `letter-spacing: -0.02em`. Cartões com raio de 24px, botões em pílula, laranja só como acento.

## Desenvolvimento

Por ser estático, basta abrir o `index.html` no navegador. Para servir localmente:

```bash
npx serve .            # Node.js
python -m http.server 8080
```

## Formulário e medição

- **Formulário:** envia a solicitação por e-mail para `contato.mm@mmenge.com` via [FormSubmit](https://formsubmit.co). No primeiro envio, o FormSubmit manda um e-mail de ativação para esse endereço, que precisa ser confirmado uma vez. Se o envio falhar, o site abre o WhatsApp com a mensagem pronta. O endpoint está em `assets/js/main.js` (`ENDPOINT`).
- **Medição:** [Plausible](https://plausible.io), sem cookies. Exige cadastrar o site `www.mmenge.com` na conta Plausible. Eventos: `Lead`, `WhatsApp`, `Email` e `Acessar sistema`.

## Convenções de código

- Mobile-first; breakpoints `980` e `768`.
- HTML semântico com `aria-*` e `role` quando necessário.
- Sem dependências de build: CSS e JS prontos para o navegador.
- Commits no padrão **Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`, `style:`, `refactor:`).
- Branch principal: `main`. Toda mudança via Pull Request.

## Acessibilidade

- Skip-link para o conteúdo principal.
- Navegação por teclado (foco visível, `Esc` fecha o menu mobile).
- Respeita `prefers-reduced-motion`.

## Performance

- Sem frameworks e sem JavaScript pesado.
- Fonte Inter própria (woff2) com `preload` e `display=swap`; prints em WebP.
- Logos em SVG; prints com `width`/`height` e `loading="lazy"`.

## Roadmap

- [ ] Link de acesso do BeautyPro (hoje desativado em produção)
- [ ] Página `/obrigado` para conversão pós-formulário
- [ ] Termos de Uso
- [ ] Logos SVG de Parceiros e Direção Comercial
- [ ] Testes E2E básicos com Playwright

## Contato

- **Site:** [www.mmenge.com](https://www.mmenge.com)
- **WhatsApp:** [(41) 99756-9604](https://wa.me/5541997569604)
- **E-mail:** contato.mm@mmenge.com
- **Local:** Curitiba, PR — Brasil

---

© 2026 MM Engenharia e Tecnologia. Todos os direitos reservados.
