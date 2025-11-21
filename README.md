# SmartRecco - AI-Powered Recommendation Engine

SmartRecco is a full-stack web application that provides personalized recommendations using AI. It features a modern, responsive frontend built with Next.js and a robust backend powered by Django.

## 🚀 Features

*   **AI Recommendations:** Get personalized suggestions based on your queries.
*   **Secure Authentication:** User registration and login with JWT-based authentication.
*   **Responsive Design:** A beautiful, dark-themed UI that works seamlessly on desktop and mobile.
*   **Protected Routes:** Secure access to recommendation features for logged-in users only.

## 🛠️ Tech Stack

### Frontend
*   **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
*   **Styling:** Tailwind CSS
*   **State Management:** React Hooks (Context API)

### Backend
*   **Framework:** [Django](https://www.djangoproject.com/) & Django REST Framework
*   **Database:** SQLite (Development)
*   **Authentication:** Token-based (SimpleJWT)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
*   [Node.js](https://nodejs.org/) (v18 or higher)
*   [Python](https://www.python.org/) (v3.8 or higher)

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd skillcaptain
```

### 2. Backend Setup
Navigate to the backend directory and set up the Python environment.

```bash
cd smartrecco-backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start the server
python manage.py runserver
```
The backend will start at `http://localhost:8000`.

### 3. Frontend Setup
Open a new terminal, navigate to the frontend directory, and install dependencies.

```bash
cd smartreco-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```
The frontend will start at `http://localhost:3000`.

## 📖 Usage

1.  Open your browser and go to `http://localhost:3000`.
2.  **Register** a new account or **Sign In** if you already have one.
3.  Once logged in, type a query into the search bar (e.g., "Best sci-fi books from the 90s") and hit Enter.
4.  View the AI-generated recommendations instantly!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
