# 💌 Mensagem Romântica

Uma aplicação web interativa com três telas de mensagem romântica, incluindo um botão "Não" que foge quando o usuário tenta clicar!

## 🎯 Funcionalidades

### Primeira Tela
- 📩 Mensagem de abertura: "Se você recebeu esta mensagem, é porque eu gosto muito de você."
- Botão "Próximo" para avançar

### Segunda Tela
- 💭 Pergunta: "Você me daria uma pequena chance de demonstrar meu carinho e afeto por você?"
- Botão "Sim 💖" - leva para a terceira tela
- Botão "Não ❌" - **FOGE** quando o usuário tenta clicar! 😄

### Terceira Tela
- 🌹 Mensagem de sucesso: "BOA ESCOLHA! 🎉"
- Informação sobre o Vale-Flor
- Instrução para entrar em contato com o remetente
- Botão "Recomeçar" para voltar ao início

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou pnpm

### Instalação e Execução

1. **Navegue até o diretório do projeto:**
   ```bash
   cd mensagem-romantica
   ```

2. **Instale as dependências (se necessário):**
   ```bash
   npm install
   # ou
   pnpm install
   ```

3. **Execute o servidor de desenvolvimento:**
   ```bash
   npm run dev
   # ou
   pnpm run dev
   ```

4. **Abra no navegador:**
   - Acesse: `http://localhost:5173`

## 🎨 Tecnologias Utilizadas

- **React** - Framework JavaScript
- **Vite** - Build tool e servidor de desenvolvimento
- **Tailwind CSS** - Framework de CSS
- **shadcn/ui** - Componentes de interface
- **Framer Motion** - Animações (implícito no template)

## ✨ Funcionalidade Especial

O botão "Não" na segunda tela possui uma funcionalidade especial:
- Se move aleatoriamente quando o mouse se aproxima
- Muda de posição quando clicado
- Torna praticamente impossível clicar em "Não" 😉

## 🎭 Como Funciona o Botão Fugitivo

O botão "Não" utiliza:
- Detecção de `onMouseEnter` para fugir quando o mouse se aproxima
- Posicionamento absoluto com coordenadas aleatórias
- Animações suaves com CSS transitions
- Prevenção de clique com `preventDefault()`

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona bem em:
- Desktop
- Tablet
- Mobile

## 🎨 Design

- Gradientes suaves de cores românticas (rosa, roxo, verde)
- Cards com sombras e bordas arredondadas
- Emojis para tornar a experiência mais divertida
- Animações suaves nos botões

Divirta-se com sua mensagem romântica! 💕

