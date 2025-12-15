# 🏢 [Cowork - Sistema de Gerenciamento de salas]

![Status do Projeto](https://img.shields.io/badge/STATUS-EM_DESENVOLVIMENTO-yellow)
![Java](https://img.shields.io/badge/Java-17%2B-orange)
![Spring Boot](https://img.shields.io/badge/Spring-Boot-green)
![React](https://img.shields.io/badge/React-18-blue)

## Sobre o Projeto

O **[Cowork - Sistema de Gerenciamento de salas]** é uma aplicação web desenvolvida para gerenciar o aluguel e reserva de espaços de coworking. O sistema funciona como um "Airbnb de escritórios", permitindo que usuários encontrem mesas, salas de reunião e escritórios privativos.

Este projeto está sendo desenvolvido como parte da disciplina de **[Desenvolvimento de Software 1]** da **[Jala University]**.

---

## Tecnologias Utilizadas

### Backend
* **Java 17+**
* **Spring Boot** (Web, Data JPA, Validation)
* **Maven** (Gerenciamento de dependências)
* **Banco de Dados:** [PostgreSQL/MySQL]
* **Hibernate:** Para ORM

### Frontend
* **React.js**
* **Vite** (Build tool)
* **Axios** (Integração com API)
* **CSS/Styled Components**

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
* [Java JDK 17 ou superior](https://www.oracle.com/java/technologies/downloads/)
* [Node.js](https://nodejs.org/) (versão 18 ou superior)
* [Git](https://git-scm.com/)
* Um banco de dados [PostgreSQL/MySQL] instalado e rodando.

---

## Como Rodar o Projeto

Siga o passo a passo abaixo para configurar o ambiente localmente.

### 1. Clonar o Repositório

```bash
git clone git@gitlab.com:capydevs/rentapp.git
cd [NOME_DA_PASTA_DO_PROJETO]
### 2. Configurar o Banco de Dados
Antes de rodar o código, crie um banco de dados vazio no seu gerenciador (PostgreSQL/MySQL).

* **Nome do Banco:** `cowork_db` (ou o nome que estiver no seu `application.properties`)

> ⚠️ **Atenção:** O projeto está configurado como `create`. Isso significa que **toda vez que você reiniciar o Backend, as tabelas serão apagadas e recriadas do zero**.

---

### 3. Rodando o Backend (API)
Abra o terminal na pasta raiz do projeto.

1. Navegue até a pasta do backend:
   ```bash
   cd backend
2. Instale as dependências e compile o projeto:
    ```bash
    mvn clean install
3. Execute a aplicação:
    ```bash
    mvn spring-boot:run
    ou dê run direto na IDE
Se der certo, você verá a mensagem "Started Application" e o servidor estará rodando em: http://localhost:8080

4. Rodando o Frontend (Interface)
Abra um NOVO terminal na pasta raiz do projeto (não feche o do backend).

Navegue até a pasta do frontend:
    ```bash
    cd frontend

Instale as dependências do Node (necessário apenas na primeira vez):
    ```bash
    npm install

Execute o servidor de desenvolvimento:
    ```bash
    npm run dev 
O terminal mostrará um link (geralmente http://localhost:5173). Clique nele (ou segure Ctrl + Clique) para abrir o site no navegador.