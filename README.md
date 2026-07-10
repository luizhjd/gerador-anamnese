# 🎓 TribeMD Digimed Academy

Plataforma de treinamento para representantes da indústria farmacêutica, com trilhas de hard skills e soft skills por função e cenários de simulação prontos para integração com os avatares de treinamento TribeMD.

![Logo TribeMD](client/public/tribemd-logo.png)

---

## 🧭 Trilhas de formação

| Trilha | Função | Módulos |
| --- | --- | --- |
| Fundamentos da Indústria Farmacêutica | Todas as funções | 5 |
| Representante Rx — Visita Médica | Consultórios / Prescritores | 6 |
| Representante de PDV | Ponto de Venda / Trade | 6 |
| Representante Hospitalar | Área Hospitalar / Institucional | 5 |
| MSL — Medical Science Liaison | Medical Affairs / Campo Científico | 5 |
| Gerente Médico | Medical Affairs / Liderança | 5 |
| Selling Skills | Todas as funções comerciais | 6 |
| Soft Skills Transversais | Todas as funções | 5 |

Cada módulo traz objetivos de aprendizagem, lições estruturadas e um **cenário de simulação com avatar** (persona, contexto, objetivo, desafios e critérios de avaliação), exportável em JSON pelos botões "Copiar cenário" e "Baixar .json" na página do módulo — pronto para plugar na área de avatares de treinamento TribeMD.

**Rotas principais:** `/` (trilhas), `/trilha/:id`, `/trilha/:id/modulo/:id`, `/competencias` (matriz de competências) e `/anamnese` (gerador de anamnese original, preservado abaixo).

---

# 🏥 Gerador de Anamnese Médica - Beta

Aplicação web para gerar anamneses médicas detalhadas usando Inteligência Artificial. Disponível na rota `/anamnese`.

---

## 🎯 Funcionalidades

✅ **42 Especialidades Médicas** - Desde Alergologia até Urologia
✅ **Geração com IA** - Powered by OpenAI GPT-4o-mini
✅ **Prompt Personalizado** - Customize as instruções para a IA
✅ **Edição em Tempo Real** - Edite a anamnese gerada
✅ **Exportação** - Copie ou baixe em formato .txt
✅ **Design Profissional** - Interface inspirada no TribeMD Assist

---

## 🚀 Como Usar

1. **Selecione a especialidade médica**
2. **Cole a transcrição da consulta**
3. **(Opcional) Ative e personalize o prompt**
4. **Clique em "Gerar Anamnese"**
5. **Edite, copie ou baixe o resultado**

---

## 🛠️ Tecnologias

- **Frontend**: React 19 + Vite
- **Estilização**: Tailwind CSS 4
- **Componentes**: shadcn/ui
- **IA**: OpenAI API (GPT-4o-mini)
- **Linguagem**: TypeScript

---

## 📦 Instalação Local

```bash
# Instalar dependências
cd client
npm install

# Configurar variável de ambiente
# Crie um arquivo .env na pasta client:
echo "VITE_OPENAI_API_KEY=sua-chave-aqui" > .env

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

---

## 🌐 Deploy

Veja o guia completo em [DEPLOY.md](./DEPLOY.md)

**Opções recomendadas:**
- Vercel (mais fácil)
- Netlify
- Servidor próprio com Nginx

---

## 📋 Especialidades Disponíveis

- Alergologia e Imunologia
- Anestesiologia
- Angiologia
- Cardiologia
- Cirurgia Geral
- Cirurgia Plástica
- Cirurgia Vascular
- Clínica Médica
- Coloproctologia
- Comportamental e Plano Terapêutico
- Dermatologia
- Endocrinologia
- Enfermagem
- Gastroenterologia
- Genética Médica
- Geriatria
- Ginecologia e Obstetrícia
- Hematologia
- Infectologia
- Mastologia
- Medicina de Família e Comunidade
- Medicina do Esporte
- Medicina do Trabalho
- Medicina Intensiva
- Nefrologia
- Neonatologia
- Neurologia
- Nutrologia
- Oftalmologia
- Oncologia
- Ortopedia e Traumatologia
- Otorrinolaringologia
- Patologia
- Pediatria
- Pneumologia
- Pós-Cirurgia
- Psiquiatria
- Reumatologia
- SOAP
- Urologia
- Consulta de Retorno

---

## 🎓 Sobre o IA Prime

**IA Prime - Ensinando IA para Médicos**
Do básico ao avançado

Aprenda a dominar Inteligência Artificial aplicada à medicina com nosso programa completo.

🌐 **Site**: https://cursoia.med.br
📱 **Instagram**: [@cursoia.med.br](https://instagram.com/cursoia.med.br)

---

## 📄 Licença

Este projeto foi desenvolvido para uso educacional e profissional.

---

## 🤝 Contribuições

Desenvolvido com ❤️ para a comunidade médica brasileira.

**Grupo TribeMD** | **Grupo BIPP**
