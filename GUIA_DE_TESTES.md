# 🧪 Guia de Testes - Bruno Transportes

Este guia ajudará você a testar todas as funcionalidades do site.

## 🚀 Como Iniciar

1. **Abra o site no navegador**
   - Navegue até a pasta do projeto
   - Abra o arquivo `index.html` no navegador
   - Ou use um servidor local (Live Server, Python, etc.)

2. **Teste em diferentes dispositivos**
   - Desktop (1920x1080)
   - Tablet (768x1024)
   - Mobile (375x667)

## ✅ Checklist de Testes

### 1. Landing Page (`index.html`)

#### Header/Navegação
- [ ] Logo aparece corretamente
- [ ] Menu desktop funciona (hover e cliques)
- [ ] Botões "Entrar" e "Cadastrar" redirecionam corretamente
- [ ] Menu mobile abre e fecha corretamente
- [ ] Links do menu mobile fecham o menu ao clicar

#### Hero Section
- [ ] Título e subtítulo aparecem
- [ ] Botões CTA funcionam
- [ ] Cards de estatísticas aparecem com animação
- [ ] Gradiente de fundo está aplicado

#### Seções de Conteúdo
- [ ] Seção "Sobre" renderiza corretamente
- [ ] Cards de serviços aparecem com animação
- [ ] Seção de diferenciais está responsiva
- [ ] Ícones do Font Awesome carregam

#### Contato e Footer
- [ ] Link do Instagram abre corretamente
- [ ] Link do WhatsApp abre corretamente
- [ ] Footer possui todas as informações
- [ ] Não há textos genéricos ("since 2025", etc.)

#### Responsividade
- [ ] Layout mobile está correto (menu hambúrguer)
- [ ] Cards empilham em coluna única no mobile
- [ ] Textos são legíveis em todas as telas
- [ ] Botões são fáceis de clicar no mobile

### 2. Página de Login (`login.html`)

#### Layout e Design
- [ ] Card de login centralizado
- [ ] Logo aparece no topo
- [ ] Design clean e moderno

#### Funcionalidades
- [ ] Validação de e-mail em tempo real
- [ ] Mensagem de erro para e-mail inválido
- [ ] Campo de senha funciona
- [ ] Toggle de visualização de senha funciona
- [ ] Checkbox "Lembrar-me" funciona
- [ ] Link "Esqueceu a senha?" redireciona
- [ ] Link "Criar nova conta" redireciona

#### Teste de Login
1. Deixe campos vazios e clique em "Entrar"
   - [ ] Mensagens de erro aparecem
2. Digite um e-mail inválido
   - [ ] Erro de validação aparece
3. Digite e-mail e senha válidos
   - [ ] Loading aparece no botão
   - [ ] Toast de sucesso aparece
   - [ ] Redireciona para dashboard

### 3. Página de Cadastro (`cadastro.html`)

#### Funcionalidades
- [ ] Todos os campos são exibidos corretamente
- [ ] Validação de nome obrigatório
- [ ] Validação de e-mail em tempo real
- [ ] Máscara de telefone funciona automaticamente
- [ ] Indicador de força de senha funciona
- [ ] Validação de senhas correspondentes
- [ ] Toggle de visualização de senha funciona (ambos os campos)
- [ ] Checkbox de termos funciona
- [ ] Link "Já tem conta?" redireciona

#### Teste de Cadastro
1. Preencha o formulário completo com dados válidos:
   - Nome: João Silva
   - E-mail: joao@email.com
   - Telefone: (79) 9 1234-5678
   - Senha: Senha123!
   - Confirmar senha: Senha123!
   - Aceitar termos: ✓
2. Clique em "Criar conta"
   - [ ] Loading aparece
   - [ ] Toast de sucesso
   - [ ] Redireciona para dashboard

### 4. Recuperar Senha (`recuperar-senha.html`)

#### Funcionalidades
- [ ] Ícone de chave aparece
- [ ] Campo de e-mail funciona
- [ ] Validação de e-mail
- [ ] Botão "Voltar ao login" funciona
- [ ] Link "Cadastre-se aqui" funciona

#### Teste
1. Digite um e-mail válido
2. Clique em "Enviar link"
   - [ ] Loading aparece
   - [ ] Mensagem de sucesso aparece
   - [ ] Formulário é limpo

### 5. Dashboard (`dashboard.html`)

#### Acesso
1. Faça login ou cadastro
   - [ ] Redireciona automaticamente para dashboard
2. Tente acessar dashboard.html sem login
   - [ ] Redireciona para login

#### Layout
- [ ] Sidebar aparece corretamente
- [ ] Logo e nome do usuário na sidebar
- [ ] Menu de navegação funcional
- [ ] Header com título da página
- [ ] Botão de notificações (badge com número)

#### Sidebar Mobile
- [ ] Botão hambúrguer abre sidebar
- [ ] Overlay escurece fundo
- [ ] Botão X fecha sidebar
- [ ] Clicar no overlay fecha sidebar
- [ ] Clicar em link fecha sidebar

#### Dashboard Home
- [ ] 3 cards de estatísticas aparecem
- [ ] Números são exibidos
- [ ] Ícones estão corretos
- [ ] Animações funcionam

#### Tabela/Cards de Viagens
- [ ] Tabela aparece no desktop
- [ ] Cards aparecem no mobile
- [ ] Dados simulados são renderizados
- [ ] Status badges têm cores corretas
- [ ] Botões de ação funcionam

#### Navegação entre Páginas
Teste cada item do menu:
- [ ] Dashboard (home)
- [ ] Minhas Viagens
- [ ] Solicitar Transporte
- [ ] Histórico
- [ ] Perfil
- [ ] Configurações

Para cada página:
- [ ] Link fica ativo (azul)
- [ ] Título da página muda
- [ ] Conteúdo correto é exibido
- [ ] Sidebar fecha no mobile

#### Solicitar Transporte
- [ ] Formulário renderiza
- [ ] Todos os campos funcionam
- [ ] Select de tipo de serviço funciona
- [ ] Campo de data funciona
- [ ] Botão de envio funciona
- [ ] Toast de sucesso aparece
- [ ] Volta para dashboard

#### Perfil
- [ ] Nome do usuário pré-preenchido
- [ ] E-mail pré-preenchido (disabled)
- [ ] Telefone pré-preenchido
- [ ] Máscara de telefone funciona
- [ ] Botão "Salvar" funciona
- [ ] Toast de sucesso
- [ ] Nome atualiza na sidebar

#### Logout
- [ ] Botão de logout na sidebar
- [ ] Confirmação aparece
- [ ] Ao confirmar, redireciona para login
- [ ] Dados são limpos do localStorage

### 6. Testes de Responsividade

#### Mobile (< 640px)
- [ ] Menu hambúrguer funciona
- [ ] Cards empilham verticalmente
- [ ] Tabelas viram cards
- [ ] Botões têm tamanho adequado
- [ ] Textos são legíveis
- [ ] Formulários são usáveis
- [ ] Sidebar ocupa largura adequada

#### Tablet (640px - 1024px)
- [ ] Layout híbrido funciona
- [ ] Grid de 2 colunas nos cards
- [ ] Menu é acessível
- [ ] Espaçamentos adequados

#### Desktop (> 1024px)
- [ ] Layout completo
- [ ] Sidebar sempre visível
- [ ] Tabelas em formato desktop
- [ ] Grid de 3 colunas nos cards

### 7. Testes de UX

#### Animações
- [ ] Fade-in nas seções (scroll)
- [ ] Hover em botões (escala e sombra)
- [ ] Transições suaves
- [ ] Loading spinners aparecem

#### Feedback Visual
- [ ] Toasts aparecem e desaparecem
- [ ] Mensagens de erro em vermelho
- [ ] Mensagens de sucesso em verde
- [ ] Inputs mudam de cor (erro/sucesso)

#### Validações
- [ ] Validações em tempo real funcionam
- [ ] Mensagens são claras
- [ ] Erros aparecem abaixo dos campos
- [ ] Campos ficam com borda vermelha

### 8. Testes de Performance

- [ ] Página carrega rapidamente
- [ ] Imagens otimizadas (se houver)
- [ ] CSS e JS carregam do CDN
- [ ] Sem erros no console do navegador
- [ ] Animações são fluidas

### 9. Testes Cross-Browser

Teste nos navegadores:
- [ ] Google Chrome
- [ ] Mozilla Firefox
- [ ] Microsoft Edge
- [ ] Safari (se disponível)

### 10. Testes de Acessibilidade

- [ ] Navegação por teclado funciona
- [ ] Tab percorre elementos na ordem correta
- [ ] Enter ativa botões
- [ ] Escape fecha modais/menus
- [ ] Contraste de cores adequado
- [ ] Textos são legíveis

## 🐛 Problemas Comuns e Soluções

### Problema: Menu mobile não abre
**Solução**: Verifique se o arquivo `main.js` está carregado corretamente.

### Problema: Validações não funcionam
**Solução**: Verifique se `utils.js` está carregado antes de `auth.js`.

### Problema: Redireciona para login ao abrir dashboard
**Solução**: Isso é esperado! Faça login primeiro.

### Problema: Dados não persistem após refresh
**Solução**: Normal! Os dados estão no localStorage. Em produção, use Supabase.

### Problema: Ícones não aparecem
**Solução**: Verifique sua conexão com internet (Font Awesome via CDN).

## 📝 Relatório de Bugs

Se encontrar algum bug, anote:
1. **O que aconteceu**: Descrição do problema
2. **O que deveria acontecer**: Comportamento esperado
3. **Como reproduzir**: Passos para recriar o bug
4. **Navegador e dispositivo**: Chrome, mobile, etc.
5. **Screenshot**: Se possível

## ✅ Conclusão

Se todos os testes passaram, o site está pronto para:
- ✅ Ser apresentado ao cliente
- ✅ Receber o logo oficial
- ✅ Ser integrado com Supabase
- ✅ Ser publicado em produção

---

**Última atualização**: Outubro 2024


