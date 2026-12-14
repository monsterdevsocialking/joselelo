# SOCIALKING — THE YELLOW ISSUE
## Direcção artística, arquitectura e plano de implementação

**Repositório:** monsterdevsocialking/joselelo  
**Destino proposto:** `/socialking/` (aplicação isolada)  
**Estado:** Direcção criativa e auditoria — implementação ainda não iniciada.

## 1. Auditoria e preservação

A raiz actual do repositório contém um portfólio pessoal em HTML, CSS e JavaScript, servido a partir de `index.html`, além de várias páginas de demonstração e respectivos recursos. Não foi encontrada uma aplicação SocialKing existente na raiz.

Decisão: não substituir o `index.html`, não apagar páginas ou imagens existentes e manter o novo website SocialKing isolado em `/socialking/`. A stack actual da raiz é estática; para integrar os componentes React Bits fornecidos como componentes React reais, a nova área deverá ter uma aplicação React/Vite própria, com GSAP e ScrollTrigger. A configuração de publicação deve preservar a homepage actual do repositório.

## 2. Conceito

**THE YELLOW ISSUE** — uma publicação digital editorial, cinematográfica e interactiva. A experiência começa como uma capa impressa em amarelo e transforma-se gradualmente num website de agência criativa. Não deve parecer um template de marketing nem uma colecção de cartões.

## 3. Sistema visual

- Amarelo principal: `#FFD400`
- Amarelo alternativo: `#F5D000`
- Preto: `#080808`
- Branco: `#FFFFFF`
- Cinzento: `#E8E8E8`
- Display: Anton (ou Archivo Black, após validação de legibilidade)
- Texto: Inter
- Metadados: Space Grotesk

Sem roxo, azul, dourado, gradientes coloridos ou glassmorphism. O amarelo domina a abertura e o fecho; preto e branco criam ritmo e contraste.

## 4. Arquitectura da página

1. **Capa — SOCIALKING:** 100svh, amarelo, palavra monumental e quatro metadados nos cantos. Sem menu, fotografia ou CTA.
2. **Navegação:** surge apenas quando a capa começa a ser ultrapassada; fica sticky, adapta o contraste ao fundo e tem menu compacto no mobile.
3. **Manifesto:** fundo preto, “PUBLICAR NÃO É CRESCER.”, texto de enquadramento e linha amarela progressiva.
4. **Serviços:** fundo branco, sete disciplinas numeradas, composições editoriais e galeria interactiva.
5. **Visão:** fundo amarelo, “NÃO CRIAMOS APENAS CONTEÚDO. CONSTRUÍMOS PRESENÇA.” e palavras monumentais.
6. **Trabalhos:** galeria editorial com layouts alternados. Só incluir projectos e materiais reais encontrados/fornecidos; se não existirem, mostrar estrutura preparada e não inventar clientes, resultados ou testemunhos.
7. **Diferenciação:** fundo preto e quatro princípios em composição tipográfica, sem quatro cartões iguais.
8. **Planos:** fundo branco; PRATA 249.999 Kz/mês, OURO 449.999 Kz/mês e KING 749.999 Kz/mês. OURO destacado; KING independente, não apresentado como soma dos outros. Não acrescentar benefícios.
9. **Sobre:** apresentação da agência sem datas, equipa, prémios ou números não confirmados.
10. **Conversão:** fundo amarelo, headline “A SUA MARCA PODE IR MAIS LONGE.”, CTA principal e secundário.
11. **Contacto/footer:** fundo preto, contactos oficiais e formulário. Sem backend, o formulário abre WhatsApp com os dados preenchidos e não simula envio.

## 5. Integração dos componentes React Bits

### CurvedInput

Utilização proposta na secção final de contacto como campo de WhatsApp com curvatura discreta, tema claro e acento preto/amarelo. O valor será controlado pelo React e validado antes de iniciar a conversa WhatsApp. Não usar como mero elemento decorativo nem duplicar campos sem necessidade.

Configuração visual inicial a validar:
- theme: light
- bend: 12–16
- height: 64
- width: 100%
- buttonText: “FALAR CONNOSCO”
- showIcon: false
- accent: preto/amarelo da identidade
- type: tel

Manter rótulo acessível, suporte a teclado e fallback de formulário em mobile.

### AccordionGallery

Utilização proposta na secção “O que fazemos”, como galeria horizontal de disciplinas criativas com fotografia de produção/conteúdo, estratégia, vídeo, publicidade e identidade. O painel activo expande; os restantes ficam mais estreitos, com dessaturação e leve perspectiva. Legendas revelam-se no painel activo.

Configuração inicial a validar:
- orientation: horizontal em desktop; vertical/stack adaptado em mobile
- trigger: hover em desktop, click/focus/tap sempre suportados
- accentColor: #FFD400
- overlayColor: #080808
- textColor: #FFFFFF
- grayscale: true
- parallax: 0.35–0.5
- tilt: 4–6 graus (mais subtil que o preset)
- radius: 2–6px para manter linguagem editorial, não cartões arredondados
- expandRatio: 0.5–0.55

As imagens devem ser materiais próprios ou imagens editoriais licenciadas/adequadas. Não usar imagens de demonstração do componente como se fossem trabalhos da SocialKing.

## 6. Plano de movimento

Motor: GSAP Core + ScrollTrigger. Evitar dependências pagas; usar SplitText apenas se houver licença, caso contrário dividir títulos com uma solução própria acessível.

- Capa: fundo entra primeiro; SOCIALKING revela-se com clip/translate curto; metadados surgem com pequeno stagger.
- Transição: a capa reduz/transforma-se com scroll; menu revela-se depois da capa começar a sair.
- Manifesto: linhas de texto entram por blocos; linha amarela acompanha a leitura.
- Serviços: AccordionGallery anima flex, perspectiva, dessaturação e drift das imagens.
- Visão: palavras grandes deslocam-se horizontalmente em velocidade moderada.
- Portfólio: máscaras de imagem e parallax subtil; sem pinning generalizado.
- Planos: realce visual do OURO, sem animação que esconda preços ou condições.
- Contacto: CurvedInput com feedback de foco e microinteracção de submissão.
- Geral: indicador de progresso discreto, hover/focus states e transições de fundo pontuais.

Respeitar `prefers-reduced-motion`, limpar contextos GSAP, recalcular após fontes/imagens e reduzir efeitos em telemóveis. Nunca bloquear scroll nem esconder conteúdo essencial até uma animação terminar.

## 7. Checklist de execução

| Tarefa | Estado |
|---|---|
| Auditar repositório e preservar homepage | Concluída |
| Definir conceito e sistema visual | Concluída |
| Definir arquitectura e storyboard | Concluída |
| Mapear CurvedInput e AccordionGallery | Concluída |
| Criar aplicação React/Vite isolada | Pendente |
| Implementar capa e transição/menu | Pendente |
| Implementar manifesto, serviços e visão | Pendente |
| Implementar portfólio sem conteúdo fictício | Pendente |
| Implementar diferenciação, planos e sobre | Pendente |
| Implementar contacto e WhatsApp | Pendente |
| Implementar mobile e acessibilidade | Pendente |
| Testar navegação, animações e formulários | Pendente |
| Auditar performance e consola | Pendente |

## 8. Conteúdo comercial a preservar

- Email: gruposocialking@gmail.com
- WhatsApp: +244 940 378 800
- PRATA: 249.999 Kz/mês — 16 publicações, 4 reels, gestor de conta dedicado.
- OURO: 449.999 Kz/mês — 20 publicações, 6 reels, 15 fotografias, gestão de tráfego pago, relatório quinzenal.
- KING: 749.999 Kz/mês — 30 ou mais publicações, 10 vídeos, 30 fotografias, campanhas com influenciadores, reuniões e relatórios semanais.
- Investimento publicitário e eventuais custos de influenciadores definidos conforme as necessidades da campanha.

## 9. Critério de entrega

A experiência deve funcionar em desktop e mobile, manter a identidade mesmo sem animação, ter links e CTAs reais, não apresentar projectos fictícios, não simular submissões e preservar integralmente as páginas existentes do portfólio José Lelo.
