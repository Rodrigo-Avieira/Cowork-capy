# CoworkCapy - Plataforma de Reserva de Espaços

<div align="center">

![Status](https://img.shields.io/badge/STATUS-MVP_FINALIZADO-green?style=for-the-badge)

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

## Sobre o Projeto

O **CoworkCapy** é uma aplicação web desenvolvida para gerenciar o aluguel e reserva de espaços de coworking. O sistema funciona como um "Airbnb de escritórios", conectando profissionais que buscam mesas ou salas de reunião com anfitriões que desejam rentabilizar seus espaços ociosos.

Este projeto foi desenvolvido como MVP (Produto Mínimo Viável) para a disciplina de **Desenvolvimento de Software** da **Jala University**.

---

## Funcionalidades

O sistema conta com fluxos completos para dois perfis de usuários (Cliente e Anfitrião):

### Usuários & Autenticação
* **Login Seguro:** Autenticação de usuários cadastrados.
* **Gestão de Sessão:** Persistência de login (o usuário não precisa logar toda vez que atualiza a página).

### Explorar & Reservar (Cliente)
* **Catálogo Visual:** Listagem de espaços com fotos, preços por hora e capacidade.
* **Busca Inteligente:** Filtro em tempo real por **Nome da Sala** ou **Cidade/Endereço**.
* **Detalhes do Espaço:** Visualização completa das comodidades e localização.
* **Favoritos (Wishlist):** Possibilidade de salvar/desfavoritar espaços preferidos.

### Gestão de Reservas
* **Agendamento:** Reserva de salas por data e horário específico.
* **Dashboard:** Visualização clara das **Próximas Reservas** (Confirmadas).
* **Histórico:** Aba separada para reservas passadas (já concluídas).
* **Cancelamento:** Funcionalidade para cancelar agendamentos futuros.

### Área do Anfitrião (Proprietário)
* **Anunciar Sala:** Formulário para cadastro de novos espaços com URL de foto, descrição, preço e capacidade.

---

## Tecnologias Utilizadas

### Backend (API REST)
* **Java 17**
* **Spring Boot 3** (Web, Data JPA, Validation)
* **Maven** (Gerenciamento de dependências)
* **PostgreSQL** (Banco de Dados Relacional)
* **Hibernate** (ORM)

### Frontend (SPA)
* **React.js** (Vite)
* **Axios** (Comunicação HTTP com API)
* **React Router DOM** (Navegação entre páginas)
* **CSS Modules** (Estilização moderna e responsiva)

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

* **[Java JDK 17 ou superior](https://www.oracle.com/java/technologies/downloads/)**
* **[Node.js](https://nodejs.org/)** (versão 18 ou superior)
* **[Git](https://git-scm.com/)**
* **[PostgreSQL](https://www.postgresql.org/download/)** instalado e rodando.

---

## Como Rodar o Projeto

Siga o passo a passo abaixo para configurar o ambiente localmente.

### 1. Clonar o Repositório

```bash
git clone [https://gitlab.com/seu-usuario/cowork-capy.git](https://gitlab.com/seu-usuario/cowork-capy.git)
cd cowork-capy
```
### 2. Configurar o Banco de Dados

Crie um banco de dados vazio no seu PostgreSQL (pgAdmin ou terminal):

* **Nome do Banco:** `cowork_db`

> **Atenção:** O projeto está configurado por padrão como `update`, (para testes pode mudar para `create`). Isso significa que **toda vez que você reiniciar o Backend, as tabelas serão recriadas limpas**.

### 3. Rodando o Backend (API)

Abra um terminal na pasta raiz do projeto e navegue até a pasta `backend` (ou `cowork-api`):

```bash
cd backend
```
# Limpa builds antigos e instala dependências
mvn clean install

# Inicia o servidor Spring Boot
mvn spring-boot:run

Se der certo, o servidor iniciará na porta `http://localhost:8080`.

### 4. Rodando o Frontend (Interface)

Abra um **NOVO terminal** (mantenha o backend rodando) e navegue até a pasta `frontend`:

```bash
cd frontend
```
# Instala as dependências (apenas na primeira vez)
npm install

# Inicia o servidor de desenvolvimento
npm run dev

O terminal mostrará um link (geralmente `http://localhost:5173`). Clique para abrir no navegador.

---

## Desenvolvedores

Projeto desenvolvido por **Acsa Gomes** / **Beatriz Bernini** / **Maycon Rodrigues**/ **Robson Carrilho** / **Rodrigo Vieira**.