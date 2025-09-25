# Projeto API de Alunos

Este projeto implementa uma API REST para cadastro de **alunos** utilizando **Node.js** e **Express**, seguindo os requisitos:

- Cada aluno possui: **RA, Nome, Turma**
- Cada aluno pode ter vários **cursos de aperfeiçoamento** (armazenados em um vetor)

---

## 📂 Estrutura de Pastas
```
alunos-api/
├─ app.js
├─ models/
│  └─ studentModel.js
├─ controllers/
│  └─ studentController.js
└─ routes/
   └─ studentRoutes.js
```

---

## 🚀 Funcionalidades

### Alunos
- **POST /students** → adicionar aluno (RA, Nome, Turma)
- **PUT /students/:ra** → alterar dados do aluno
- **DELETE /students/:ra** → remover aluno
- **GET /students** → listar todos (RA, Nome, Turma)
- **GET /students/:ra** → listar aluno específico (Nome, Turma, Cursos)

### Cursos do aluno
- **POST /students/:ra/courses** → adicionar curso ao aluno
- **PUT /students/:ra/courses/:index** → alterar curso (por índice)
- **DELETE /students/:ra/courses/:index** → remover curso

---

## 🔧 Instalação e Execução

### 1. Criar projeto e instalar dependências
```bash
mkdir alunos-api && cd alunos-api
npm init -y
npm install express
```

### 2. (Opcional) Instalar nodemon para auto-reload
```bash
npm install --save-dev nodemon
```

### 3. Executar servidor
```bash
node app.js
# ou com nodemon
npx nodemon app.js
```

O servidor ficará disponível em:  
👉 [http://localhost:3001](http://localhost:3001)

---

## 🛠 Tecnologias Utilizadas
- [Node.js](https://nodejs.org/)  
- [Express](https://expressjs.com/)  

---

## 📌 Observações
- Os dados estão em **memória** (array no `studentModel.js`)  
- Reiniciando o servidor, os dados são resetados  
- Pode ser estendido facilmente para persistência em banco de dados (SQLite, MongoDB, etc.)

---

## 📝 Exemplo de uso via CURL

```bash
# Criar aluno
curl -X POST http://localhost:3001/students   -H "Content-Type: application/json"   -d '{"ra":"1003","nome":"Carla","turma":"C"}'

# Adicionar curso
curl -X POST http://localhost:3001/students/1003/courses   -H "Content-Type: application/json"   -d '{"curso":"Node.js"}'

# Listar todos os alunos
curl http://localhost:3001/students

# Obter aluno específico
curl http://localhost:3001/students/1003
```

---

## 📄 Licença
Projeto acadêmico para fins de estudo.
