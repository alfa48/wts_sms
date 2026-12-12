<div align="center">

# wts_sms

**Transforma uma conta de WhatsApp numa API REST de mensagens.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000?style=flat-square&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)

</div>

---

## Sobre

Pequenas empresas querem enviar notificações (códigos, confirmações, lembretes) pelo canal que os clientes já usam. O **wts_sms** liga uma conta de WhatsApp por QR Code e expõe endpoints HTTP para enviar mensagens a partir de qualquer sistema.

## Funcionalidades

- Ligação de contas por **QR Code** (terminal ou imagem)
- Vários clientes / sessões em simultâneo
- **Fila em Redis** para controlar o envio e evitar bloqueios
- Persistência de clientes e mensagens com **Prisma**
- API REST com CORS, pronta a integrar em backends e apps

## Arquitetura

```
App externa ──HTTP──► Express API ──► Fila (Redis) ──► whatsapp-web.js ──► WhatsApp
                           │
                           └──► Prisma (BD)
```

## Executar

**Pré-requisitos:** Node.js 18+, Redis

```bash
# Redis (Ubuntu)
sudo apt install redis-server -y
sudo systemctl enable --now redis-server
redis-cli ping   # PONG

# Projeto
git clone https://github.com/alfa48/wts_sms.git
cd wts_sms
npm install
npx prisma generate
npm start
```

## Uso

Criar um cliente e obter o QR Code:

```http
POST http://localhost:3000/api/clients/create
```

Leia o QR Code com o WhatsApp e a sessão fica ativa.

## Aviso

Projeto educativo. Respeite os termos de utilização do WhatsApp e não o use para spam.

---

<p align="center">Feito por <a href="https://github.com/alfa48">Manuel André</a></p>
