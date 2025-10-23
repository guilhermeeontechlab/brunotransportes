# 🚍 Bruno Transportes - Site Institucional

Site moderno e responsivo para a **Bruno Transportes**, empresa especializada em transporte executivo de passageiros e mercadorias entre Bahia e Sergipe.

## 📋 Sobre o Projeto

Este é um site frontend completo desenvolvido com HTML, CSS e JavaScript puro, preparado para integração futura com Supabase para backend e autenticação.

### ✨ Características

- ✅ Design moderno e responsivo
- ✅ Interface limpa e profissional
- ✅ Sistema de autenticação (login, cadastro, recuperação de senha)
- ✅ Dashboard completo para gestão de viagens
- ✅ Validações de formulários em tempo real
- ✅ Animações e transições suaves
- ✅ Totalmente preparado para integração com Supabase
- ✅ Código limpo e bem documentado

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica e acessível
- **Tailwind CSS** - Framework CSS utilitário via CDN
- **JavaScript Vanilla** - Interatividade e validações
- **Font Awesome 6** - Biblioteca de ícones
- **Google Fonts** - Tipografia (Poppins e Inter)

## 📁 Estrutura do Projeto

```
site-brunotransportes/
├── index.html                    # Landing page principal
├── login.html                    # Página de login
├── cadastro.html                 # Página de cadastro
├── recuperar-senha.html          # Recuperação de senha
├── dashboard.html                # Dashboard do cliente
├── assets/
│   ├── css/
│   │   ├── styles.css           # Estilos customizados
│   │   └── animations.css       # Animações
│   ├── js/
│   │   ├── main.js              # Funcionalidades gerais
│   │   ├── auth.js              # Sistema de autenticação
│   │   ├── dashboard.js         # Lógica do dashboard
│   │   └── utils.js             # Funções utilitárias
│   └── images/                   # Imagens e assets
├── README.md                     # Este arquivo
└── .gitignore                    # Arquivos ignorados pelo Git
```

## 🚀 Como Usar

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd site-brunotransportes
```

### 2. Abrir o Site

Como este é um site estático, você pode abri-lo de várias formas:

#### Opção 1: Abrir diretamente no navegador
- Navegue até a pasta do projeto
- Dê duplo clique no arquivo `index.html`

#### Opção 2: Usar Live Server (VS Code)
- Instale a extensão "Live Server" no VS Code
- Clique com botão direito em `index.html`
- Selecione "Open with Live Server"

#### Opção 3: Usar Python Simple Server
```bash
# Python 3
python -m http.server 8000

# Acesse em: http://localhost:8000
```

#### Opção 4: Usar Node.js http-server
```bash
npx http-server -p 8000

# Acesse em: http://localhost:8000
```

## 📱 Páginas do Site

### Landing Page (`index.html`)
- Apresentação da empresa
- Seção sobre serviços
- Diferenciais
- Links para redes sociais
- Call-to-action para cadastro

### Sistema de Autenticação
- **Login** (`login.html`) - Acesso à conta
- **Cadastro** (`cadastro.html`) - Criação de nova conta
- **Recuperar Senha** (`recuperar-senha.html`) - Recuperação de acesso

### Dashboard (`dashboard.html`)
- Visualização de estatísticas
- Gestão de viagens
- Solicitação de transporte
- Perfil do usuário
- Configurações

## 🎨 Identidade Visual

### Cores Principais
- **Azul Escuro**: `#1e3a8a` (Primária)
- **Amarelo**: `#fbbf24` (Secundária)
- **Branco**: `#ffffff`
- **Cinza**: `#f3f4f6`, `#374151`

### Tipografia
- **Títulos**: Poppins (Bold/Semibold)
- **Corpo**: Inter (Regular/Medium)

## 🔐 Sistema de Autenticação

O site possui um sistema de autenticação frontend completo, preparado para integração com Supabase:

### Funcionalidades Implementadas
- ✅ Validação de formulários em tempo real
- ✅ Feedback visual de erros
- ✅ Indicador de força de senha
- ✅ Máscara de telefone automática
- ✅ Toggle de visualização de senha
- ✅ Armazenamento em localStorage (temporário)
- ✅ Proteção de rotas (redirecionamento)

### Como Testar (Modo Demonstração)

Por enquanto, o sistema funciona em modo de demonstração:

1. **Cadastro**: Preencha o formulário de cadastro com qualquer dado válido
2. **Login**: Use qualquer e-mail e senha para fazer login
3. **Dashboard**: Após o login, você será redirecionado automaticamente

> **Nota**: Os dados são salvos apenas no localStorage do navegador e serão perdidos ao limpar o cache.

## 🔗 Integração com Supabase (Próximos Passos)

O código está preparado com comentários `// TODO:` indicando onde integrar com Supabase:

### 1. Configurar Supabase

```javascript
// Adicionar no início de auth.js e dashboard.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'SUA_URL_SUPABASE'
const supabaseKey = 'SUA_CHAVE_PUBLICA'
const supabase = createClient(supabaseUrl, supabaseKey)
```

### 2. Implementar Autenticação

Os métodos estão preparados nos arquivos JavaScript:
- `auth.js` - Login, Cadastro, Recuperação de Senha
- `dashboard.js` - Verificação de sessão, Logout

### 3. Criar Tabelas no Supabase

```sql
-- Tabela de viagens
CREATE TABLE viagens (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  tipo VARCHAR(50),
  data DATE,
  origem VARCHAR(100),
  destino VARCHAR(100),
  status VARCHAR(20),
  observacoes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Adicionar RLS (Row Level Security)
ALTER TABLE viagens ENABLE ROW LEVEL SECURITY;
```

## 📞 Contato

- **Instagram**: [@transferaracaju](https://www.instagram.com/transferaracaju/)
- **WhatsApp**: [(79) 9 7400-0590](https://wa.me/5579974000590)

## 📄 Licença

Este projeto foi desenvolvido para a Bruno Transportes.

## 🤝 Contribuindo

Se você deseja contribuir com o projeto:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 🐛 Reportar Problemas

Encontrou um bug ou tem uma sugestão? Abra uma issue no repositório.

---

Desenvolvido com ❤️ para a **Bruno Transportes** - Transporte Executivo com Conforto e Segurança


