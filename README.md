# HireSync

HireSync is a full-stack MERN job application tracker that helps users organize and monitor their job search in one place. Users can manage applications, track hiring stages, and view application progress through an intuitive dashboard.

## Features

- User Authentication (JWT)
- Add, update, and delete job applications
- Track application status
- Dashboard with application statistics
- Search and filter applications
- Responsive user interface
- Secure REST API
- MongoDB database integration

## Tech Stack

### Frontend
- React.js
- React Router
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Folder Structure

```
HireSync
│
├── client
│   ├── src
│   └── public
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   └── server.js
│
└── README.md
```

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/hiresync.git
cd HireSync
```

### Install dependencies

Backend

```bash
cd server
npm install
```

Frontend

```bash
cd client
npm install
```

## Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Run the Project

Start Backend

```bash
cd server
npm run dev
```

Start Frontend

```bash
cd client
npm run dev
```

## Application Status

Applications can move through the following stages:

- Applied
- Assessment
- Interview
- Offer
- Rejected
- Ghosted

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| GET | /api/applications | Get Applications |
| POST | /api/applications | Add Application |
| PUT | /api/applications/:id | Update Application |
| DELETE | /api/applications/:id | Delete Application |

## Screenshots

Add screenshots or GIFs here.

## Future Improvements

- Email reminders
- Resume parsing
- Gmail integration
- Analytics dashboard
- Interview scheduling

## License

This project is licensed under the MIT License.
