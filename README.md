# MF Soluções Digitais — Landing Page

Landing page estática (HTML + Tailwind CSS compilado). Todos os botões levam ao WhatsApp comercial.

## Estrutura

```
public/index.html   página (edite textos aqui)
public/script.js    número e mensagens do WhatsApp, animações de scroll
public/logo.webp    logo (também usado como favicon)
src/input.css       estilos customizados + diretivas do Tailwind
tailwind.config.js  cores e fonte
vercel.json         build e pasta de saída para a Vercel
```

## Rodar e editar localmente

```bash
npm install
npm run dev      # recompila o CSS a cada alteração
```

Abra `public/index.html` no navegador. Para gerar o CSS final: `npm run build`.

## Trocar o número ou as mensagens do WhatsApp

- Número e mensagens por botão: `public/script.js` (`NUM` e `MSG`).
- Link reserva (usado se o JavaScript estiver desativado) e texto do rodapé: `public/index.html`.

## Publicar no GitHub

```bash
git init
git add .
git commit -m "Landing page MF Soluções Digitais"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/mf-solucoes-landing.git
git push -u origin main
```

## Deploy na Vercel

1. Em vercel.com, entre com a conta do GitHub.
2. **Add New → Project** e importe o repositório.
3. Deixe "Framework Preset" como **Other**. O `vercel.json` já define `npm run build` e a pasta `public`.
4. Clique em **Deploy**. A cada `git push` na branch `main`, o site é atualizado sozinho.

Domínio próprio: **Settings → Domains** no projeto da Vercel.

> Atenção: o plano gratuito (Hobby) da Vercel é voltado a uso pessoal e não comercial. Para o site de uma empresa, confira os termos atuais ou use uma alternativa gratuita, como Cloudflare Pages ou Netlify, que funcionam com este mesmo projeto (build `npm run build`, saída `public`).
