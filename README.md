# 🌐 Site do Grupo Ravanello

Site institucional do Grupo Ravanello, no ar em **[gruporavanello.com.br](https://gruporavanello.com.br)**.

Frontend em React com um backend Express que cuida dos formulários e, em produção, também entrega o site. Roda tudo como **um único app Node**.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

## O que tem no site

- Páginas de postos, TRR, lubrificantes, hotel, história do grupo e mapa das unidades (Google Maps).
- **Contato, Canal de Comunicação e Trabalhe Conosco**, com envio de currículo por e-mail. O botão de cada página já abre o formulário com o assunto e a unidade certos.
- **Vagas abertas:** um carrossel com as vagas do [Portal de Vagas](https://github.com/DEVLuisz/portal-vagas). A vaga sai do ar sozinha quando o prazo acaba.
- **Área do Cliente** com comunicados em PDF (prévia na própria página) e um aviso piscando no menu enquanto tem novidade.

## Por trás

- **Rápido:** imagens em AVIF/WebP em vários tamanhos (`vite-imagetools`), páginas em lazy load e pré-carregadas em segundo plano, cache de 1 ano nos assets.
- **Seguro:** helmet com CSP, CORS só no `/api`, rate limit, conferência das origens e checagem do conteúdo real do arquivo de currículo (não só da extensão).
- **Log pro suporte:** cada currículo enviado gera um OK ou ERRO por e-mail pro suporte, sem dados pessoais (LGPD).

## Estrutura

```
site/
├── package.json  scripts de deploy (build + start)
├── frontend/     React + Vite + Tailwind + shadcn/ui
└── backend/      Express: /api/contact, /api/vagas e, em produção, o site pronto (frontend/dist)
```

> A fonte Frutiger Next é paga e não vem no repositório: veja `frontend/src/assets/fonts/LEIA-ME.md`.

## Variáveis de ambiente

Modelos em `frontend/.env.example` e `backend/.env.example`.

### Frontend

| Variável | Uso |
|---|---|
| `VITE_GOOGLE_MAPS_API_KEY` | Mapa da página "Onde estamos". **Precisa existir no momento do build** e vai para o navegador — restrinja a chave por HTTP referrer (`gruporavanello.com.br/*`) no Google Cloud. |
| `API_PROXY_TARGET` | Só desenvolvimento: endereço do backend usado pelo proxy `/api` do Vite (padrão `http://127.0.0.1:5000`). |

### Backend

| Variável | Uso |
|---|---|
| `PORT` | Porta (a Hostinger define sozinha; local padrão 5000). |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS` | SMTP. TLS é obrigatório (`MAIL_REQUIRE_TLS=false` desliga — não recomendado). |
| `MAIL_TO_TRABALHE_CONOSCO`, `MAIL_TO_CANAL`, `MAIL_TO_CANAL_NOTIFY` | Destinatários dos formulários. |
| `FRONTEND_URL` / `ALLOWED_ORIGINS` | Origens autorizadas a enviar formulários (ALLOWED_ORIGINS separado por vírgula). |
| `ALLOW_NO_ORIGIN` | `true` só para testes com Postman. Em produção: `false`. |
| `TRUST_PROXY` | Proxies confiáveis para ler o IP real do visitante (rate limit). Hostinger: `1`. |
| `API_TOKEN` | Opcional. Se definido, `/api/contact` exige o header `x-api-key` (útil só quando um proxy injeta o header, como o do Vite). **Na Hostinger deixe vazio.** |
| `FRONTEND_DIST` | Opcional. Caminho alternativo da pasta `dist` do frontend. |

## Desenvolvimento

```bash
# backend
cd backend && npm install && npm run dev     # reinicia ao salvar

# frontend
cd frontend && npm install && npm run dev    # http://localhost:8080 (proxy /api → backend)
```

## Deploy na Hostinger (app Node.js)

Requer plano com **Node.js Web Apps** (Business, Cloud) ou VPS.
Nos planos sem Node.js os formulários não funcionam — veja o fim desta seção.

### 1. Enviar o código

Pelo GitHub (recomendado: cada push pode gerar novo deploy) ou por upload de `.zip`.
O zip deve ter o conteúdo de `site/` **sem** `node_modules`, `dist` e `.env`. No PowerShell:

```powershell
cd site
tar -a -c -f ..\ravanello-site.zip --exclude=node_modules --exclude=dist --exclude=.env package.json README.md .gitignore frontend backend
```

### 2. Configurar o app no hPanel

Em **Sites → Adicionar site → Node.js Apps** (ou na tela de configurações do app):

| Campo | Valor |
|---|---|
| Framework | Express (ou "Outro") |
| Versão do Node | 20 ou superior (22 recomendado) |
| Diretório raiz | `/` (onde está o `package.json` da raiz) |
| Comando de build | `npm run build` |
| Arquivo de entrada / start | `backend/server/src/app.js` (ou `npm start`) |

### 3. Variáveis de ambiente (no painel)

Cadastre as variáveis de `backend/.env.example` com os valores reais e mais
`VITE_GOOGLE_MAPS_API_KEY`. Valores de produção importantes:

```
FRONTEND_URL=https://gruporavanello.com.br
ALLOWED_ORIGINS=https://gruporavanello.com.br,https://www.gruporavanello.com.br
ALLOW_NO_ORIGIN=false
TRUST_PROXY=1
API_TOKEN=            (vazio)
```

Se for testar pelo domínio temporário da Hostinger, inclua-o também em `ALLOWED_ORIGINS`,
senão os formulários respondem "Origem não permitida".

### 4. Conferir

- `https://gruporavanello.com.br/api/health` → `{"success":true,...}`
- Abrir `/postos` e apertar F5 (deve carregar a página, não um 404)
- Enviar um teste em "Trabalhe Conosco" e no "Canal de Comunicação"

### Alternativa: hospedagem só estática (sem Node.js)

Rode `npm run build` dentro de `frontend/` e envie o conteúdo de `frontend/dist`
(inclui `.htaccess` para as rotas do React) para `public_html`. O site abre,
mas **os formulários não funcionam**, pois dependem do backend.

## Verificações

```bash
cd frontend
npm run lint
npx tsc -p tsconfig.app.json --noEmit
npm test
npm run build
```

Teste local da versão de produção (igual à Hostinger), na raiz `site/`, com o
`npm run dev` **parado** (o `npm run build` da raiz reinstala o `node_modules`):

```bash
npm run build && npm start     # http://localhost:5000
```

---

Feito por [Luís Felipe](https://github.com/DEVLuisz).
