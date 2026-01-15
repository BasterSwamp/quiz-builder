# Quiz Builder

A full-stack web application for creating and managing custom quizzes with support for multiple question types.

## Tech Stack

### Backend
- **Node.js** with **NestJS** framework
- **TypeScript**
- **PostgreSQL** database with **Prisma** ORM

### Frontend
- **React.js** with **Next.js** framework
- **TypeScript**
- **Tailwind CSS** for styling

## Features

- ✅ Create quizzes with multiple question types
- ✅ View all quizzes in a dashboard
- ✅ View detailed quiz information
- ✅ Delete quizzes
- ✅ Support for three question types:
  - **Boolean**: True/False questions
  - **Input**: Short text answer questions
  - **Checkbox**: Multiple choice questions with multiple correct answers
- ✅ Mobile-responsive design
- ✅ ESLint and Prettier configured for code quality

## Project Structure

```
quiz-builder/
├── backend/          # NestJS backend application
│   ├── prisma/       # Prisma schema and migrations
│   └── src/          # Source code
│       ├── quiz/     # Quiz module (controller, service, DTOs)
│       └── prisma/   # Prisma service and module
├── frontend/         # Next.js frontend application
│   ├── pages/        # Next.js pages
│   ├── services/     # API service layer
│   └── styles/       # Global styles
└── README.md
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v12 or higher)
- **Git**

## Setup Instructions

### 1. Database Setup

1. Install PostgreSQL if you haven't already
2. Create a new database for the application:

```sql
CREATE DATABASE quiz_builder;
```

3. Note your database connection details (host, port, username, password)

### 2. Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

4. Update the `.env` file with your database credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/quiz_builder?schema=public"
PORT=3001
FRONTEND_URL=http://localhost:3000
```

5. Generate Prisma Client:

```bash
npm run prisma:generate
```

6. Run database migrations:

```bash
npm run prisma:migrate
```

7. Start the backend server:

```bash
npm run start:dev
```

The backend API will be running on `http://localhost:3001`

### 3. Frontend Setup

1. Navigate to the frontend directory (in a new terminal):

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the `frontend` directory:

```bash
cp .env.example .env.local
```

4. Update `.env.local` with the backend API URL (if different from default):

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

5. Start the development server:

```bash
npm run dev
```

The frontend application will be running on `http://localhost:3000`

## Usage

### Creating a Quiz

1. Navigate to `http://localhost:3000`
2. Click on "Create New Quiz" or go to `/create`
3. Enter a quiz title
4. Add questions:
   - Click "+ Add Question" to add more questions
   - Select question type (Boolean, Input, or Checkbox)
   - Enter question text
   - Provide the correct answer(s):
     - **Boolean**: Select True or False
     - **Input**: Enter the expected text answer
     - **Checkbox**: Add multiple options and specify correct answer indices (e.g., "0,2" for first and third options)
5. Click "Create Quiz" to save

### Viewing All Quizzes

1. Navigate to `/quizzes` or click "View All Quizzes" from the home page
2. You'll see a list of all quizzes with their titles and question counts
3. Click "View Details" to see the full quiz
4. Click the delete icon (trash) to remove a quiz

### Viewing Quiz Details

1. From the quiz list, click "View Details" on any quiz
2. You'll see the complete quiz structure with all questions and their correct answers
3. Questions are displayed in read-only mode showing the structure

## API Endpoints

### Backend API (Base URL: `http://localhost:3001`)

- `POST /quizzes` - Create a new quiz
  - Request body:
    ```json
    {
      "title": "Quiz Title",
      "questions": [
        {
          "text": "Question text",
          "type": "BOOLEAN" | "INPUT" | "CHECKBOX",
          "options": ["Option 1", "Option 2"], // Only for CHECKBOX
          "correctAnswer": "true" | "answer text" | "0,2"
        }
      ]
    }
    ```

- `GET /quizzes` - Get all quizzes (returns id, title, questionCount)

- `GET /quizzes/:id` - Get quiz details by ID (includes all questions)

- `DELETE /quizzes/:id` - Delete a quiz by ID

## Code Quality

Both backend and frontend are configured with:

- **ESLint** for code linting
- **Prettier** for code formatting

### Running Linters

**Backend:**
```bash
cd backend
npm run lint
npm run format
```

**Frontend:**
```bash
cd frontend
npm run lint
npm run format
```

### Port Already in Use

- Backend default port: 3001 (change in `.env`)
- Frontend default port: 3000 (change by editing `package.json` scripts)

### Prisma Issues

- Run `npm run prisma:generate` after schema changes
- Run `npm run prisma:migrate` to apply migrations

## Development

### Backend Development

- Watch mode: `npm run start:dev`
- Build: `npm run build`
- Production: `npm run start:prod`

### Frontend Development

- Development: `npm run dev`
- Build: `npm run build`
- Production: `npm start`

## License

This project is private and proprietary.
