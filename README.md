# ✅ Full-Stack Serverless Todo App

A fully serverless Todo application built with **React**, **AWS Amplify**, **Lambda**, **DynamoDB**, and **GraphQL** — deployed with CI/CD on AWS Amplify Console.

🔗 **Live Demo**: [https://main.d1d8bc75x72tbp.amplifyapp.com/](https://main.d1d8bc75x72tbp.amplifyapp.com/)

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [AWS Services Used](#aws-services-used)
- [CI/CD Pipeline](#cicd-pipeline)
- [DevSecOps Practices](#devsecops-practices)
- [Security](#security)

---

## 📖 About the Project

This is a **cloud-native** Todo application built as part of a Full-Stack AWS assignment. The app follows a completely **serverless architecture** — meaning there are no servers to manage. Everything runs on AWS managed services that scale automatically.

Users can:
- Add new tasks with a name and optional description
- Mark tasks as complete or incomplete (toggle)
- Delete tasks they no longer need
- Filter tasks by status (All / Active / Completed)

---

## ✨ Features

| Feature | Description |
|---|---|
| ➕ **Add Tasks** | Create tasks with a name and optional description |
| ✔️ **Toggle Complete** | Click any task to mark it done or undo it |
| 🗑️ **Delete Tasks** | Remove tasks you no longer need |
| 🔍 **Filter Tasks** | View All, Active, or Completed tasks |
| 📊 **Stats Dashboard** | See total, active, and completed task counts at a glance |
| 🌙 **Dark Mode UI** | Premium dark theme with gradient effects and smooth animations |
| ☁️ **Cloud Sync** | All data is stored in AWS DynamoDB — accessible from anywhere |
| 🔄 **CI/CD** | Push to GitHub → auto-deploys to AWS |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Apollo Client** | GraphQL client for API communication |
| **CSS3** | Custom dark-mode design with animations |

### Backend
| Technology | Purpose |
|---|---|
| **Node.js 22** | Lambda runtime |
| **Express.js** | HTTP server framework |
| **Apollo Server v4** | GraphQL API server |
| **Serverless HTTP** | Wraps Express for Lambda compatibility |

### AWS Services
| Service | Purpose |
|---|---|
| **AWS Lambda** | Runs the backend code (serverless) |
| **Amazon DynamoDB** | NoSQL database for storing todos |
| **Amazon Cognito** | User authentication (identity pool) |
| **API Gateway** | Exposes the Lambda as a REST endpoint |
| **AWS Amplify Console** | CI/CD hosting and deployment |
| **AWS CloudFormation** | Infrastructure as Code (IaC) |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      USER (Browser)                     │
│                                                         │
│  React App ──► Apollo Client ──► GraphQL Queries        │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS
                       ▼
┌──────────────────────────────────────────────────────────┐
│                   API Gateway (REST)                     │
│           /dev/graphql endpoint                          │
└──────────────────────┬───────────────────────────────────┘
                       │ Invokes
                       ▼
┌──────────────────────────────────────────────────────────┐
│                   AWS Lambda Function                    │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Express.js + Apollo Server v4                     │  │
│  │                                                    │  │
│  │  Queries:   getTodos                               │  │
│  │  Mutations: addTodo, toggleTodo, deleteTodo        │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────┬───────────────────────────────────┘
                       │ Read/Write
                       ▼
┌──────────────────────────────────────────────────────────┐
│                  Amazon DynamoDB                         │
│                  Table: todos-dev                        │
│                                                         │
│  Fields: id (PK) | name | description | completed       │
└──────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
todo-app/
├── amplify/                    # AWS Amplify backend configuration
│   ├── backend/
│   │   ├── api/
│   │   │   └── expressapi/     # API Gateway configuration
│   │   ├── auth/
│   │   │   └── todoapp.../     # Cognito authentication setup
│   │   ├── function/
│   │   │   └── expressgraphql/ # Lambda function
│   │   │       └── src/
│   │   │           ├── app.js          # Main Lambda code (GraphQL API)
│   │   │           └── package.json    # Backend dependencies
│   │   └── storage/
│   │       └── todotable/      # DynamoDB table definition
│   └── .config/                # Amplify project settings
│
├── src/                        # React frontend
│   ├── App.js                  # Root component with ApolloProvider
│   ├── TodoList.js             # Main Todo component (add/toggle/delete/filter)
│   ├── apolloClient.js         # Apollo Client setup (connects to API)
│   ├── index.js                # React entry point
│   └── index.css               # Premium dark-mode stylesheet
│
├── public/                     # Static files
│   └── index.html
│
├── amplify.yml                 # CI/CD build configuration
├── .eslintrc.json              # ESLint configuration (code quality)
├── .gitignore                  # Security: excludes secrets from git
├── package.json                # Frontend dependencies & scripts
└── README.md                   # This file
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed:

- **Node.js** (v18 or later) — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **AWS CLI** — [Install Guide](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- **Amplify CLI** — install with: `npm install -g @aws-amplify/cli`
- **Git** — [Download](https://git-scm.com/)

### Step 1: Clone the Repository

```bash
git clone https://github.com/RanaHashir0/aws-cloud-todo-app.git
cd aws-cloud-todo-app
```

### Step 2: Install Dependencies

```bash
npm install --legacy-peer-deps
```

> **Note:** We use `--legacy-peer-deps` because React 19 has peer dependency conflicts with some packages. This flag tells npm to install them anyway — it's perfectly safe.

### Step 3: Configure Amplify

If you're setting up your own AWS backend:

```bash
amplify init        # Initialize Amplify project
amplify add auth    # Add Cognito authentication
amplify add storage # Add DynamoDB table
amplify add function # Add Lambda function
amplify add api    # Add API Gateway
amplify push       # Deploy everything to AWS
```

### Step 4: Run Locally

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## ⚙️ How It Works

### Adding a Task
1. Type a task name in the input field (e.g., "Buy groceries")
2. Optionally add a description (e.g., "Milk, eggs, bread")
3. Click **Add Task**
4. The app sends a GraphQL `addTodo` mutation to the Lambda function
5. Lambda generates a unique ID and saves the task in DynamoDB
6. The UI refreshes to show the new task

### Toggling a Task
1. Click on any task or its checkbox
2. The app sends a `toggleTodo` mutation
3. Lambda reads the current state and flips it (`true → false` or `false → true`)
4. DynamoDB is updated and the UI reflects the change

### Deleting a Task
1. Hover over a task to reveal the **✕** button
2. Click it to send a `deleteTodo` mutation
3. Lambda removes the item from DynamoDB
4. The task disappears from the UI

### Filtering Tasks
- **All** — shows every task
- **Active** — shows only incomplete tasks
- **Completed** — shows only finished tasks

---

## ☁️ AWS Services Used

| Service | What It Does in This App |
|---|---|
| **AWS Amplify CLI** | Defines all cloud resources as code (Infrastructure as Code). Runs `amplify push` to deploy everything via CloudFormation. |
| **AWS CloudFormation** | The underlying IaC engine. Takes the Amplify templates and creates/updates all AWS resources automatically. |
| **AWS Lambda** | Runs the Express.js + Apollo Server backend. No servers to manage — AWS handles scaling, patching, and availability. |
| **Amazon DynamoDB** | A fully managed NoSQL database. Stores all todo items with fields: `id`, `name`, `description`, `completed`. |
| **Amazon Cognito** | Provides user authentication. Creates an identity pool and user pool for secure access. |
| **Amazon API Gateway** | Creates the HTTPS endpoint (`/dev/graphql`) that the React frontend calls. Routes requests to the Lambda function. |
| **AWS Amplify Console** | Hosts the frontend. Connects to GitHub for CI/CD — every `git push` automatically builds and deploys the app. |

---

## 🔄 CI/CD Pipeline

Every time you push code to the `main` branch on GitHub, AWS Amplify Console automatically builds and deploys the app.

### Build Pipeline (`amplify.yml`)

```
Push to GitHub
     │
     ▼
┌─ preBuild ──────────────────────────┐
│  1. npm install --legacy-peer-deps  │  ← Install dependencies
│  2. npm run lint                    │  ← ESLint static analysis
│  3. npm audit                       │  ← Dependency vulnerability scan
└─────────────────────────────────────┘
     │
     ▼
┌─ Build ─────────────────────────────┐
│  4. npm run build                   │  ← Create production bundle
└─────────────────────────────────────┘
     │
     ▼
┌─ Deploy ────────────────────────────┐
│  5. Serve from build/ directory     │  ← Live on Amplify URL
└─────────────────────────────────────┘
```

---

## 🛡️ DevSecOps Practices

This project implements three core DevSecOps practices:

### 1. Static Code Analysis (ESLint)

- **Config file**: `.eslintrc.json`
- **Run locally**: `npm run lint`
- Uses `eslint:recommended` + `plugin:react/recommended` rules
- Catches bugs, unused variables, and bad patterns before deployment
- Runs automatically in the CI/CD pipeline

### 2. Dependency Vulnerability Scanning (npm audit)

- Runs `npm audit --audit-level=moderate` during every build
- Scans all packages for known security vulnerabilities
- Flags moderate and higher severity issues

### 3. Security Best Practices

- `.gitignore` is configured to **never commit secrets** to GitHub
- See the [Security](#security) section below for details

---

## 🔒 Security

The following sensitive files are **excluded from GitHub** via `.gitignore`:

| File | What It Contains | Why It's Excluded |
|---|---|---|
| `amplify/team-provider-info.json` | AWS Account ID, IAM Role ARNs, deployment bucket names | Could allow attackers to target your AWS account |
| `src/aws-exports.js` | Cognito Pool IDs, API Gateway endpoint URL | Auto-generated by Amplify; should not be committed |
| `src/amplifyconfiguration.json` | Cognito and DynamoDB configuration | Auto-generated; contains resource identifiers |
| `.env` / `.env.local` | Environment variables | Could contain API keys or secrets |

> **Important:** When collaborators clone this repo, they need to run `amplify pull` to generate their own `aws-exports.js` file, or set up their own Amplify backend with `amplify init`.

---

## 📝 GraphQL API Reference

### Queries

| Query | Description | Returns |
|---|---|---|
| `getTodos` | Fetches all todo items from DynamoDB | `[Todo]` |

### Mutations

| Mutation | Parameters | Description | Returns |
|---|---|---|---|
| `addTodo` | `name: String!`, `description: String` | Creates a new todo with a UUID | `Todo` |
| `toggleTodo` | `id: ID!` | Flips the `completed` boolean | `Todo` |
| `deleteTodo` | `id: ID!` | Removes a todo from the database | `Todo` |

### Todo Type

```graphql
type Todo {
  id: ID!
  name: String!
  description: String
  completed: Boolean!
}
```

---

## 👤 Author

**Rana Hashir** — [GitHub](https://github.com/RanaHashir0)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
