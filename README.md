# EventFlow - Application Request Monitor
A platform that allows users to receive, track, view, and inspect information sent from other application built using MERN stack.
 

**EventFlow** is a web-based platform that allows developers to create unique webhook endpoints, capture incoming HTTP requests, and inspect their details through a simple dashboard.

Think of it as a digital mailbox for applications: every endpoint acts as a mailbox that receives information from other applications, stores it, and makes it available for inspection.

**Live Demo:** https://eventflow-nine-khaki.vercel.app/

---

## Problem & Solution

Applications use webhooks to automatically send information to other applications whenever an event occurs, such as a successful payment or a new order.

Testing these communications often requires developers to create temporary backend servers and manually inspect incoming data.

**EventFlow simplifies this process** by providing ready-to-use webhook URLs that automatically receive, store, and display incoming request information.

## Key Features

Dashboard Overview: View all created webhook URLs and get a quick overview of received information.

Create Webhook URLs: Create separate URLs for different purposes, such as payment updates, order notifications, and other application events.

Receive Information Automatically: Receive information whenever another application sends something to your generated URL.

View Received Information: See exactly what another application has sent, including its message, additional details, and sender information.

Automatic Updates: Newly received information appears automatically without manually refreshing the page.

Manage Webhook URLs: View and delete URLs that are no longer needed.

Manage Received Information: Inspect individual messages and remove unwanted entries.

Input Validation and Error Messages: Prevent invalid entries and display helpful messages when something goes wrong.


## Technology Stack


| Category          | Technologies Used                      |
| ----------------- | -------------------------------------- |
| Frontend          | React 19, JavaScript, JSX, HTML5, CSS3 |
| Build Tool        | Vite                                   |
| Routing           | React Router                           |
| API Communication | Axios                                  |
| Backend           | Node.js, Express.js                    |
| Database          | MongoDB                                |
| ODM               | Mongoose                               |
| API Testing       | Jest, Supertest                        |
| Testing Database  | MongoDB Memory Server                  |
| Development Tools | Git, GitHub, ESLint                    |
| Deployment        | Vercel (Frontend)                      |


## Project Structure
```
EventFlow/
│
├── .code0/
│   └── tasks/
│
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── index.js
│   │
│   └── tests/
│       └── api.test.js
│
├── .env.example
├── .gitignore
└── README.md
```

- **client:** Contains the React frontend and user interface.
- **server:** Contains backend APIs, webhook processing, and database operations.
- **.code0:** Contains AI-assisted development task records.
- **tests:** Contains backend API tests.

## Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd EventFlow
```

### Step 2: Configure and start the backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### Step 3: Configure and start the frontend

Open another terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, normally `http://localhost:5173`.


## Screenshots & Live Demo

**Live Application:** https://eventflow-nine-khaki.vercel.app/

### Dashboard
![EventFlow Dashboard](docs/dashboard.png)

### Create Webhook Endpoint
![Create Endpoint](docs/create-endpoint.png)

### Generated Webhook URL
![Webhook URL](docs/url-generation.png)

### Captured Request Details
![Request Details](docs/request-details.png)

## AI-Assisted Development – Code0

Code0 was used as an AI development assistant during the building of EventFlow. It helped with improving existing features, making the application easier to use, and fixing development issues.

Instead of using AI to build the entire project automatically, I used it to assist with specific tasks and reviewed and tested the changes.

### Key Tasks Completed Using Code0

1. **Improving Information Display:** Used Code0 to make the received request information easier to read and understand on the details page.

2. **Improving Navigation:** Used Code0 to improve the sidebar so users can easily move between the Dashboard and Endpoints sections.

3. **Improving Endpoint Creation:** Used Code0 to improve the endpoint creation form, including checking user input and preventing invalid submissions.

4. **Improving Endpoint Pages:** Used Code0 to improve how users navigate between their created URLs and view the information received by each one.

5. **Fixing Page Refresh Issues:** Used Code0 to resolve an issue where directly refreshing certain pages on the deployed application could result in a page-not-found error.


Code0 helped make the development process more efficient while allowing me to understand, review, and verify the implemented features.

## Limitations & Future Improvements

### Current Limitations

- No user authentication or authorization.
- Only the latest 100 captured requests are returned.
- Binary request payloads are not preserved in their original format.
- Request bodies are limited to 1 MB.

### Future Improvements

- Implement user authentication and private endpoint management.
- Add request search, filtering, and pagination.
- Introduce sensitive-data masking for request headers and bodies.
- Improve production security, monitoring, and logging.

---
