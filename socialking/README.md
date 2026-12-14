# SocialKing — The Yellow Issue

Website editorial da SocialKing, desenvolvido como aplicação React/Vite independente dentro do repositório José Lelo.

## Desenvolvimento

```bash
cd socialking
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Publicação na Vercel

Para publicar esta aplicação sem substituir o website José Lelo que está na raiz do repositório:

1. Cria um novo projecto na Vercel e importa `monsterdevsocialking/joselelo`.
2. Em **Root Directory**, escolhe `socialking`.
3. Framework: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.

O projecto principal da raiz continua independente.

## Notas

- Os três estudos visuais são explicitamente identificados como conceitos, não como campanhas de clientes.
- O formulário de contacto valida nome e WhatsApp e abre uma conversa preenchida no WhatsApp; não finge enviar dados para um servidor.
- O site respeita `prefers-reduced-motion` e oferece navegação mobile.
- As imagens de demonstração são carregadas do Unsplash; substituir por fotografia própria/licenciada antes de uma campanha comercial final.
