# 🧶 Enlace - Loja de Crochê (Fullstack)

## 📌 Sobre o projeto
O **Enlace** é um projeto fullstack de uma loja de crochê, desenvolvido para cadastro e visualização de produtos artesanais.

---

## ✨ Funcionalidades
- 🧵 Cadastro de produtos de crochê  
- 📋 Visualização de produtos em lista (enfileirados)  
- 🔍 Visualização de detalhes do produto  
- 🖼️ Upload de imagem do produto  

> ⚠️ **Observação:**
> - Não possui edição de produtos  
> - Não possui exclusão pelo sistema (apenas pelo banco de dados)

---

## 🛠️ Tecnologias utilizadas

### 🔹 Backend
- Node.js  
- Express  
- Prisma ORM  
- MySQL  
- Multer  
- CORS  

### 🔹 Frontend
- HTML  
- CSS  
- JavaScript  

---

## 📁 Estrutura do projeto

```
ENLACE/
│
├── BACKEND/
│   ├── prisma/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── data/
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── FRONTEND/
│   ├── index.html
│   ├── style.css
│   └── script.js
```

---

## ⚙️ Configuração do ambiente

Crie um arquivo `.env` dentro da pasta **BACKEND**:

```env
DATABASE_URL="mysql://root:@localhost:3306/mydb"
```

> ⚠️ Ajuste usuário e senha conforme seu MySQL.

---

## 🚀 Como rodar o projeto

### 🔹 Backend

```bash
cd BACKEND
npm install
npx prisma generate
npx prisma migrate dev
node server.js
```

📍 Servidor disponível em: http://localhost:3000

---

### 🔹 Frontend

Abra o arquivo:

```
FRONTEND/index.html
```

---

## 🔗 Rotas disponíveis

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/produtos` | Listar produtos |
| GET | `/produtos/:id` | Ver detalhes |
| POST | `/produtos` | Cadastrar produto |

---

## 🧠 Sobre o projeto

O Enlace foi desenvolvido com foco em:
- Integração entre frontend e backend  
- Organização de código em camadas  
- Manipulação de banco de dados com Prisma  
- Upload de imagens com Multer  

---

## 👩‍💻 Desenvolvido por

Gabrielly Souza 💙
