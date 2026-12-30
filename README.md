# Campusly – College Student Community Platform

Campusly is a full-stack college community platform designed to connect students, encourage collaboration, and create a shared digital campus experience.

Students can interact through posts, discover other students, join study groups, and stay updated with campus activities.

## Features

- **Authentication:** Student registration and login with JWT-based authentication.
- **Student Profiles:** View and update student profile information.
- **Social Feed:** Create, edit, and delete posts.
- **Interactions:** Like and comment on posts.
- **Student Discovery:** Search for other students and follow them.
- **Saved Posts:** Bookmark posts for later.
- **Notifications:** Receive activity notifications.
- **Study Groups:** Create, edit, delete, join, and leave study groups.
- **Group Messaging:** Communicate within study groups.
- **Security:** Password hashing and authenticated API access.

## Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
campusly/
├── backend/
│   └── campusly-backend/
│       ├── src/
│       ├── pom.xml
│       ├── mvnw
│       └── mvnw.cmd
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── database/
├── docs/
├── .gitignore
└── README.md
```

## Running the Project Locally

### Prerequisites

- Java 25 or compatible configured JDK
- Node.js and npm
- MySQL 8
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/campusly.git
cd campusly
```

### 2. Set up the database

Create a MySQL database:

```sql
CREATE DATABASE campusly_db;
```

Configure your local database credentials and JWT secret in:

`backend/campusly-backend/src/main/resources/application.properties`

Do not commit real credentials or secrets.

### 3. Run the backend

```bash
cd backend/campusly-backend
```

Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Security

- Passwords are hashed before storage.
- Protected API endpoints use JWT authentication.
- Private configuration files and local database backups are excluded from Git.

## Project Status

Core frontend and backend functionality has been implemented. Production builds have been tested successfully.

## Author

**Gopireddy Venkata Aravind Kumar Reddy**

- GitHub: [@aravindgopireddy](https://github.com/aravindgopireddy)
- LinkedIn: [aravindgopireddy000](https://www.linkedin.com/in/aravindgopireddy000/)

---

*Built as a full-stack learning and portfolio project.*