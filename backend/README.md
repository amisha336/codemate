# CodeMate Backend (Node + Express + MongoDB Atlas)

## Run in VS Code (Windows)

1. Open your project folder in VS Code: `codemate`
2. Open a terminal in VS Code (Terminal → New Terminal)
3. Go to backend:

```bash
cd backend
```

4. Install dependencies:

```bash
npm install
```

5. Create `.env` file (copy from `.env.example`):

```bash
copy .env.example .env
```

6. Edit `.env` and set:
- `MONGO_URI=...` (MongoDB Atlas connection string)
- `JWT_SECRET=...` (any strong secret)

7. Start backend:

```bash
npm run dev
```

Backend runs on `http://localhost:5000`

Health check:
- `GET /api/health`

Uploads served from:
- `http://localhost:5000/uploads/<filename>`

## MongoDB Atlas Setup (Step-by-step)

1. Go to MongoDB Atlas and create an account
2. Create a **Project**
3. Create a **Cluster** (free tier is OK)
4. Go to **Database Access**:
   - Create a DB user (username + password)
5. Go to **Network Access**:
   - Add IP address
   - For development you can allow `0.0.0.0/0` (not recommended for production)
6. Go to **Clusters** → **Connect** → **Connect your application**
7. Copy the connection string, it looks like:
   - `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/<dbName>?retryWrites=true&w=majority`
8. Replace:
   - `<user>` with your DB user
   - `<password>` with your DB password
   - `<dbName>` with something like `codemate`
9. Paste into your backend `.env`:
   - `MONGO_URI=your_connection_string_here`

When the backend starts, it will auto-create collections when you hit APIs.

## API List Implemented

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password` (returns reset token for testing)
- `POST /api/auth/reset-password` (needed to finish forgot-password flow)
- `POST /api/auth/change-password` (JWT required)

### Users
- `GET /api/users/:id` (JWT required) → returns `user + posts + certificates`
- `PUT /api/users/:id` (JWT required) → supports profile image upload via `multipart/form-data` (`profileImage`)
- `GET /api/users` (Admin only)
- `DELETE /api/users/:id` (Admin only)

### Posts
- `POST /api/posts` (JWT required) → supports post image upload via `multipart/form-data` (`image`)
- `GET /api/posts` (JWT required)
- `GET /api/posts/:id` (JWT required)
- `PUT /api/posts/:id` (JWT required)
- `DELETE /api/posts/:id` (JWT required)

### Likes & Comments
- `POST /api/posts/:id/like` (JWT required) toggle like
- `POST /api/posts/:id/comment` (JWT required)
- `GET /api/posts/:id/likes` (JWT required)
- `GET /api/posts/:id/comments` (JWT required)

### Messages
- `POST /api/messages` (JWT required)
- `GET /api/messages/:userId` (JWT required) → fetch chat with that user

### Certificates
- `POST /api/certificates` (JWT required) → `multipart/form-data` (`image`)
- `GET /api/certificates/:userId` (JWT required)
- `DELETE /api/certificates/:id` (JWT required)

