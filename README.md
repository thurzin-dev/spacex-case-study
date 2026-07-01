# SpaceX — Estudo de Caso (Administração)

🌐 **Site no ar:** https://thurzin-dev.github.io/spacex-case-study/

Site de apresentação single-page, tema espacial cinematográfico, sobre a SpaceX.
Feito com **React + Vite + TailwindCSS**, **framer-motion** e um globo 3D interativo
com **@react-three/fiber / three.js**. Funciona também como **deck de slides**.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (ex.: http://localhost:5173).

Para gerar a versão final (pasta `dist/`):

```bash
npm run build
npm run preview
```

## Modo apresentação

- **↓ / →** avança para a próxima seção · **↑ / ←** volta (rola suave, como slides).
- A navegação de topo e o foguete na borda direita mostram o progresso.
- O globo Starlink é **interativo**: arraste para girar, role para aproximar.
- O simulador de reutilização (seção Lançamentos): clique em **🚀 LANÇAR**.

## Observações sobre os dados

Todos os números são fixos e vêm do briefing (fonte única em `src/data.js`).
Nada foi inventado. Fontes listadas no rodapé do site.

Trabalho acadêmico — Administração, 3º ano do Ensino Médio · 2026.
