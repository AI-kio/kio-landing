# Landing page da KIO

Página única em Astro + Tailwind CSS, site estático, sem back-end. Segue o template aprovado em 2026-11-24: carrossel vertical de 5 seções em tela cheia (Início, O que fazemos, Laboratório, Sobre nós, Contato) e uma praia em pixel art animada no início.

## Antes de publicar

Edite `src/config/brand.ts`:

- `contactPhone` (obrigatório): DDD + número, em qualquer formato.
- `displayName`, `ownerFirstName`: nome que aparece na página.
- `demoChatApiUrl`, `contactEmail`, `siteUrl`: opcionais. Vazios, não aparecem.

Sem `contactPhone`, `npm run build` falha de propósito, para a página nunca ir ao ar com botões sem destino.

O formulário de contato não tem back-end: enviar abre o WhatsApp com a mensagem já escrita (`src/scripts/contact-form.ts`).

## Chat ao vivo no Laboratório

O projeto "Assistente de atendimento com IA" do Laboratório tem um chat ao vivo com o assistente da Kio. O assistente (base de conhecimento, bot local e widget) é o repo [AI-kio/kio-chat](https://github.com/AI-kio/kio-chat); o motor é o zapbot no tenant `demo`. Aqui ficam só a casca (`src/components/AgentChat.astro`, que liga as cores do tema) e a cópia do widget em `public/kio-chat/`.

Não aponte para o bot da Clínica Aurora (`clinica-demo`): ele é o piloto de agendamento e responde com a identidade da clínica.

- Em `npm run dev`, o chat fala com `http://localhost:8001/web/chat`. Para subir esse bot: `make bot` no `kio-chat` (detalhes no README de lá).
- Para atualizar o widget: `make sync-landing` no `kio-chat` e commite `public/kio-chat/` aqui. Não edite esses arquivos à mão: o cabeçalho do `.js` diz de qual commit vieram.
- Ao ligar o chat publicado, inclua a origem do bot em `connect-src` da CSP em `vercel.json` (ex.: `connect-src 'self' https://bot.seudominio.com.br`); sem isso o navegador bloqueia as mensagens.
- No site publicado, o chat só aparece com `demoChatApiUrl` preenchido em `src/config/brand.ts` e o domínio da página liberado em `WEB_CHAT_ALLOWED_ORIGINS` do bot. Vazio, o projeto aparece como "Projeto demonstrativo", sem chat.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:4321. Em desenvolvimento, o telefone vazio é tolerado e os botões apontam para `#contato-pendente`.

## Testes e build

```bash
npm test
npm run build
npm run preview
```

## Imagem de prévia do link

`public/og-image.png` é a imagem que aparece quando o link é colado em conversas e redes. É uma foto do início da página: gere de novo quando o visual mudar, com o site rodando (use o build, para a barra de ferramentas do `npm run dev` não sair na foto):

```bash
npm run build && npx astro preview --port 4400 &
CHROME_PATH=/caminho/do/chrome node tools/make-og-image.ts http://localhost:4400/
```

## Publicar na Vercel

1. Suba esta pasta para um repositório no GitHub.
2. Em vercel.com, "Add New Project" e importe o repositório. Se o repositório contiver outras pastas, defina "Root Directory" como `landing`.
3. A Vercel detecta Astro sozinha (build `npm run build`, saída `dist`). Confirme e publique.
4. Com domínio próprio: adicione em "Settings > Domains" e preencha `siteUrl` em `src/config/brand.ts`.

## Onde mexer

| Para mudar | Arquivo |
|---|---|
| Nome e contatos | `src/config/brand.ts` |
| Cores e fontes | `src/styles/global.css` (`@theme`) |
| Ordem e nomes das seções | `src/data/slide-sections.ts` e `src/pages/index.astro` |
| Cartões de "O que fazemos" | `src/data/services.ts` |
| Projetos do Laboratório | `src/data/demo-projects.ts` |
| Etapas de "Sobre nós" | `src/data/work-steps.ts` |
| Perguntas frequentes | `src/data/site-faq.ts` |
| Praia em pixel art | `src/scripts/beach-scene.ts` |
| Roda do mouse, teclado e toque | `src/scripts/slide-carousel.ts` e `src/lib/carousel-step.ts` |
