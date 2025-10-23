# 🔗 Guia de Integração com Supabase

Este guia mostrará como integrar o site Bruno Transportes com o Supabase para autenticação e banco de dados.

## 📋 Pré-requisitos

1. Conta no Supabase (gratuita): https://supabase.com
2. Node.js instalado (para usar npm)

## 🚀 Passo a Passo

### 1. Criar Projeto no Supabase

1. Acesse https://supabase.com
2. Faça login ou crie uma conta
3. Clique em "New Project"
4. Preencha:
   - **Project Name**: bruno-transportes
   - **Database Password**: (crie uma senha forte)
   - **Region**: South America (São Paulo)
5. Aguarde a criação do projeto (1-2 minutos)

### 2. Obter Credenciais

1. No dashboard do Supabase, vá em **Settings** → **API**
2. Copie:
   - **Project URL** (algo como: https://xxxxx.supabase.co)
   - **anon public key** (chave pública segura)

### 3. Instalar Supabase Client

#### Opção 1: Via NPM (Recomendado para produção)

```bash
npm init -y
npm install @supabase/supabase-js
```

Depois, use um bundler como Vite ou Webpack.

#### Opção 2: Via CDN (Mais simples para começar)

Adicione no `<head>` de cada página HTML:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

### 4. Configurar Cliente Supabase

Crie um arquivo `assets/js/supabase-config.js`:

```javascript
// Configuração do Supabase
const SUPABASE_URL = 'https://seu-projeto.supabase.co'
const SUPABASE_ANON_KEY = 'sua-chave-publica-aqui'

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Verificar conexão
console.log('Supabase conectado:', supabase)
```

**⚠️ IMPORTANTE**: Nunca commite suas credenciais no Git! Use variáveis de ambiente em produção.

### 5. Configurar Banco de Dados

#### 5.1. Criar Tabelas

No Supabase Dashboard, vá em **SQL Editor** e execute:

```sql
-- Tabela de perfis de usuário (estende auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  telefone VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de viagens
CREATE TABLE viagens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('passageiro', 'mercadoria', 'executivo')),
  data DATE NOT NULL,
  origem VARCHAR(100) NOT NULL,
  destino VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'agendado' CHECK (status IN ('agendado', 'ativo', 'concluido', 'cancelado')),
  observacoes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX idx_viagens_user_id ON viagens(user_id);
CREATE INDEX idx_viagens_status ON viagens(status);
CREATE INDEX idx_viagens_data ON viagens(data);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_viagens_updated_at BEFORE UPDATE ON viagens
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger para criar perfil automaticamente ao registrar
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, nome)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'nome');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

#### 5.2. Configurar Row Level Security (RLS)

```sql
-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE viagens ENABLE ROW LEVEL SECURITY;

-- Políticas para profiles
CREATE POLICY "Usuários podem ver seu próprio perfil"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Usuários podem atualizar seu próprio perfil"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Políticas para viagens
CREATE POLICY "Usuários podem ver suas próprias viagens"
  ON viagens FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem criar suas próprias viagens"
  ON viagens FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuários podem atualizar suas próprias viagens"
  ON viagens FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Usuários podem deletar suas próprias viagens"
  ON viagens FOR DELETE
  USING (auth.uid() = user_id);
```

### 6. Atualizar Código JavaScript

#### 6.1. Atualizar `auth.js`

Procure os comentários `// TODO: Integrar com Supabase` e implemente:

**Login:**
```javascript
async function handleLogin(email, password, remember) {
  setButtonLoading('submit-btn', true);
  
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    
    if (error) throw error;
    
    // Salvar preferência de lembrar
    if (remember) {
      storage.set('remember_me', true);
    }
    
    showToast('Login realizado com sucesso!', 'success');
    window.location.href = 'dashboard.html';
    
  } catch (error) {
    console.error('Erro no login:', error);
    showGeneralError(error.message || 'E-mail ou senha incorretos');
    setButtonLoading('submit-btn', false);
  }
}
```

**Cadastro:**
```javascript
async function handleCadastro(userData) {
  setButtonLoading('submit-btn', true);
  
  try {
    const { data, error } = await supabase.auth.signUp({
      email: userData.email,
      password: userData.password,
      options: {
        data: {
          nome: userData.nome,
          telefone: userData.telefone
        }
      }
    });
    
    if (error) throw error;
    
    showToast('Cadastro realizado! Verifique seu e-mail.', 'success');
    
    // Redirecionar após 2 segundos
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 2000);
    
  } catch (error) {
    console.error('Erro no cadastro:', error);
    showGeneralError(error.message || 'Erro ao criar conta');
    setButtonLoading('submit-btn', false);
  }
}
```

**Recuperar Senha:**
```javascript
async function handleRecuperarSenha(email) {
  setButtonLoading('submit-btn', true);
  
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password.html`,
    });
    
    if (error) throw error;
    
    showSuccess();
    document.getElementById('recuperar-senha-form').reset();
    setButtonLoading('submit-btn', false);
    
  } catch (error) {
    console.error('Erro:', error);
    showGeneralError(error.message);
    setButtonLoading('submit-btn', false);
  }
}
```

**Logout:**
```javascript
async function logout() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    
    storage.clear();
    showToast('Logout realizado!', 'success');
    
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 500);
    
  } catch (error) {
    console.error('Erro no logout:', error);
    showToast('Erro ao fazer logout', 'error');
  }
}
```

#### 6.2. Atualizar `dashboard.js`

**Verificar Autenticação:**
```javascript
async function checkAuth() {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    window.location.href = 'login.html';
    return;
  }
  
  // Carregar dados do usuário
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', session.user.id)
    .single();
  
  if (profile) {
    storage.set('auth_user', {
      id: session.user.id,
      email: session.user.email,
      nome: profile.nome,
      telefone: profile.telefone
    });
  }
}
```

**Carregar Estatísticas:**
```javascript
async function loadDashboardStats() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    const { data: viagens } = await supabase
      .from('viagens')
      .select('*')
      .eq('user_id', user.id);
    
    const stats = {
      ativos: viagens.filter(v => v.status === 'ativo').length,
      proximas: viagens.filter(v => v.status === 'agendado').length,
      total: viagens.filter(v => v.status === 'concluido').length
    };
    
    document.getElementById('stat-ativos').textContent = stats.ativos;
    document.getElementById('stat-proximas').textContent = stats.proximas;
    document.getElementById('stat-total').textContent = stats.total;
    
  } catch (error) {
    console.error('Erro ao carregar stats:', error);
  }
}
```

**Carregar Viagens:**
```javascript
async function loadViagensAtivas() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    const { data: viagens, error } = await supabase
      .from('viagens')
      .select('*')
      .eq('user_id', user.id)
      .in('status', ['ativo', 'agendado'])
      .order('data', { ascending: true });
    
    if (error) throw error;
    
    renderViagens(viagens);
    
  } catch (error) {
    console.error('Erro ao carregar viagens:', error);
  }
}
```

**Solicitar Transporte:**
```javascript
async function handleSolicitarTransporte(formData) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    const { error } = await supabase
      .from('viagens')
      .insert([{
        user_id: user.id,
        tipo: formData.tipo,
        data: formData.data,
        origem: formData.origem,
        destino: formData.destino,
        observacoes: formData.observacoes,
        status: 'agendado'
      }]);
    
    if (error) throw error;
    
    showToast('Solicitação enviada com sucesso!', 'success');
    loadViagensAtivas();
    
  } catch (error) {
    console.error('Erro:', error);
    showToast('Erro ao solicitar transporte', 'error');
  }
}
```

### 7. Configurar Autenticação por E-mail

No Supabase Dashboard:

1. Vá em **Authentication** → **Providers**
2. Configure **Email**:
   - Enable Email provider: ✓
   - Confirm email: ✓ (recomendado)
   - Secure email change: ✓

### 8. Configurar SMTP (E-mail)

Para envio de e-mails de confirmação:

1. **Authentication** → **Email Templates**
2. Personalize os templates:
   - Confirmation email
   - Reset password
   - Magic link

Para usar SMTP personalizado:
1. **Project Settings** → **Auth**
2. Configure SMTP settings (Gmail, SendGrid, etc.)

### 9. Variáveis de Ambiente (Produção)

Para produção, use variáveis de ambiente:

```javascript
// config.js
const config = {
  supabaseUrl: process.env.VITE_SUPABASE_URL,
  supabaseKey: process.env.VITE_SUPABASE_ANON_KEY,
};

export default config;
```

Arquivo `.env`:
```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-aqui
```

### 10. Realtime (Notificações em Tempo Real)

Para notificações em tempo real:

```javascript
// Escutar mudanças nas viagens
supabase
  .channel('viagens-changes')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'viagens'
  }, (payload) => {
    console.log('Mudança detectada:', payload);
    loadViagensAtivas(); // Recarregar dados
  })
  .subscribe();
```

### 11. Storage (Upload de Arquivos)

Se precisar de upload de arquivos (ex: documentos):

```javascript
// Criar bucket
// No dashboard: Storage → Create bucket → nome: 'documentos'

// Upload
const file = event.target.files[0];
const { data, error } = await supabase.storage
  .from('documentos')
  .upload(`user_${userId}/${file.name}`, file);

// Download URL
const { data: publicURL } = supabase.storage
  .from('documentos')
  .getPublicUrl(`user_${userId}/${file.name}`);
```

### 12. Deploy

#### Opção 1: Netlify
1. Conecte seu repositório GitHub
2. Configure build settings
3. Adicione variáveis de ambiente
4. Deploy!

#### Opção 2: Vercel
1. Importe projeto do GitHub
2. Configure env variables
3. Deploy!

#### Opção 3: GitHub Pages
1. Configure GitHub Actions
2. Build e deploy automático

## 📚 Recursos Úteis

- [Documentação Supabase](https://supabase.com/docs)
- [Guia de Auth](https://supabase.com/docs/guides/auth)
- [Database Design](https://supabase.com/docs/guides/database/overview)
- [Realtime](https://supabase.com/docs/guides/realtime)
- [Storage](https://supabase.com/docs/guides/storage)

## 🐛 Troubleshooting

### Erro: "Invalid API key"
- Verifique se copiou a chave correta (anon public)
- Não use a service_role key no frontend!

### Erro: "User not found"
- Verifique se o e-mail foi confirmado
- Desabilite confirmação de e-mail para testes

### Erro: "Row Level Security"
- Verifique se as policies estão criadas
- Teste as policies no SQL Editor

### CORS Error
- Verifique se o domínio está autorizado nas configurações
- Para localhost, deve funcionar automaticamente

## ✅ Checklist de Integração

- [ ] Projeto criado no Supabase
- [ ] Credenciais copiadas
- [ ] Tabelas criadas
- [ ] RLS configurado
- [ ] Cliente Supabase instalado
- [ ] auth.js atualizado
- [ ] dashboard.js atualizado
- [ ] Testado login
- [ ] Testado cadastro
- [ ] Testado recuperação de senha
- [ ] Testado dashboard
- [ ] Testado criar viagem
- [ ] Deploy realizado

---

**Dúvidas?** Consulte a documentação oficial do Supabase ou entre em contato.


