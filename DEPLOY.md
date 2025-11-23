# 🚀 Guia de Deploy - Gerador de Anamnese Médica

Este guia explica como fazer o deploy da aplicação em qualquer servidor ou plataforma de hospedagem.

---

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou pnpm instalado
- Chave de API da OpenAI

---

## 🏗️ Opções de Deploy

### Opção 1: Vercel (Recomendado - Mais Fácil)

1. **Criar conta no Vercel** (se não tiver): https://vercel.com
2. **Instalar Vercel CLI**:
   ```bash
   npm install -g vercel
   ```
3. **Fazer login**:
   ```bash
   vercel login
   ```
4. **Na pasta do projeto**, executar:
   ```bash
   vercel
   ```
5. **Configurar variável de ambiente**:
   - Acesse o dashboard do Vercel
   - Vá em Settings → Environment Variables
   - Adicione: `VITE_OPENAI_API_KEY` com o valor da sua chave
6. **Fazer novo deploy**:
   ```bash
   vercel --prod
   ```

**Pronto!** Seu site estará no ar em `https://seu-projeto.vercel.app`

---

### Opção 2: Netlify

1. **Criar conta no Netlify**: https://netlify.com
2. **Instalar Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```
3. **Fazer login**:
   ```bash
   netlify login
   ```
4. **Fazer build**:
   ```bash
   cd client
   npm run build
   ```
5. **Fazer deploy**:
   ```bash
   netlify deploy --prod --dir=dist
   ```
6. **Configurar variável de ambiente**:
   - Acesse o dashboard do Netlify
   - Vá em Site settings → Environment variables
   - Adicione: `VITE_OPENAI_API_KEY` com o valor da sua chave
7. **Fazer novo deploy** para aplicar a variável

---

### Opção 3: Servidor Próprio (VPS, AWS, etc.)

#### 3.1. Build da Aplicação

```bash
cd client
npm install
npm run build
```

Isso criará uma pasta `dist/` com os arquivos estáticos.

#### 3.2. Configurar Nginx

Crie um arquivo de configuração `/etc/nginx/sites-available/gerador-anamnese`:

```nginx
server {
    listen 80;
    server_name lab-ia.med.br;
    
    root /var/www/gerador-anamnese;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Compressão
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

#### 3.3. Copiar Arquivos

```bash
sudo mkdir -p /var/www/gerador-anamnese
sudo cp -r dist/* /var/www/gerador-anamnese/
```

#### 3.4. Ativar Site

```bash
sudo ln -s /etc/nginx/sites-available/gerador-anamnese /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 3.5. Configurar SSL (Opcional mas Recomendado)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d lab-ia.med.br
```

---

## 🔐 Configuração da Chave de API

### Importante: Segurança da Chave

A chave de API da OpenAI está **exposta no frontend** (visível no código JavaScript). Isso significa:

⚠️ **Riscos:**
- Qualquer pessoa pode ver sua chave inspecionando o código
- Pode haver uso indevido e cobranças inesperadas

✅ **Recomendação: Criar Backend Proxy**

Para maior segurança, crie um backend simples que faz as chamadas à OpenAI:

```javascript
// server.js (Node.js + Express)
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/generate', async (req, res) => {
  const { messages } = req.body;
  
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 2000
    })
  });
  
  const data = await response.json();
  res.json(data);
});

app.listen(3001, () => console.log('Proxy rodando na porta 3001'));
```

Depois, atualize o frontend para chamar `/api/generate` ao invés da API da OpenAI diretamente.

---

## 🌐 Configurar Domínio Personalizado

### Para lab-ia.med.br

1. **Acesse o painel do seu provedor de domínio** (Registro.br, GoDaddy, etc.)
2. **Adicione um registro DNS**:
   - **Tipo**: A ou CNAME
   - **Nome**: lab-ia
   - **Valor**: 
     - Se Vercel/Netlify: use o domínio fornecido por eles
     - Se servidor próprio: use o IP do servidor
3. **Aguarde propagação** (pode levar até 48h, mas geralmente é rápido)

---

## 🧪 Testar Localmente Antes de Deploy

```bash
cd client
npm install
npm run dev
```

Acesse: http://localhost:5173

---

## 📞 Suporte

Se tiver problemas:
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- Nginx: https://nginx.org/en/docs/

---

## ✅ Checklist de Deploy

- [ ] Build da aplicação funcionando
- [ ] Variável de ambiente `VITE_OPENAI_API_KEY` configurada
- [ ] Site acessível via HTTPS
- [ ] Domínio personalizado configurado (opcional)
- [ ] Testado em diferentes navegadores
- [ ] Testado em dispositivos móveis
