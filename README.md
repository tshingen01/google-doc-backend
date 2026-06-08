# Google Doc Backend

A Node.js backend for a document collaboration platform with user authentication, document CRUD, sharing, and file import support.

## Project Structure

- `index.js` - App entrypoint, middleware setup, route registration, and server startup.
- `package.json` - Project dependencies and startup scripts.
- `.env` - Environment variables (not committed).
- `config/`
  - `db.js` - MongoDB connection helper.
- `controllers/`
  - `authController.js` - Handles user login and JWT token creation.
  - `documentController.js` - CRUD operations for documents and document sharing.
  - `uploadController.js` - File import logic for `.txt`, `.md`, and `.docx` files.
- `middleware/`
  - `authMiddleware.js` - Protects routes with JWT authentication.
  - `errorMiddleware.js` - Global error handler.
  - `uploadMiddleware.js` - File upload handling and extension filtering.
- `models/`
  - `User.js` - User schema with password hashing and password comparison.
  - `Document.js` - Document schema with ownership, sharing, and content fields.
- `routes/`
  - `authRoutes.js` - Authentication endpoints.
  - `documentRoutes.js` - Document-related endpoints.
  - `uploadRoutes.js` - Import/upload endpoints.
- `uploads/` - Temporary storage for uploaded files.
- `seeder.js` - Seed script to create sample users.

## Workflow

1. `index.js` loads environment variables and connects to MongoDB.
2. Express is initialized with `cors` and `express.json()` middleware.
3. Public route:
   - `GET /` returns a simple API status message.
4. Authentication:
   - `POST /api/auth/login` validates user credentials and returns a JWT.
5. Protected document API:
   - `GET /api/documents` returns documents owned by the current user and documents shared with them.
   - `GET /api/documents/:id` returns a single document if the user owns it or has been granted access.
   - `POST /api/documents` creates a new document owned by the authenticated user.
   - `PUT /api/documents/:id` updates a document when the user is the owner or has edit permission.
   - `DELETE /api/documents/:id` deletes a document when the user is the owner.
   - `POST /api/documents/:id/share` shares a document with another user by email and sets their permission (`read` or `edit`).
6. File import:
   - `POST /api/upload/import` accepts a file upload (`file`) and imports `.txt`, `.md`, or `.docx` content into a new document.
   - Uploaded files are stored temporarily in `uploads/` and deleted after import.
7. Errors are forwarded to `errorHandler` for consistent HTTP responses.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file with:

```env
MONGO_URI=<your_mongo_connection_string>
JWT_SECRET=<your_jwt_secret>
PORT=5000
```

3. Seed sample users (optional):

```bash
node seeder.js
```

4. Start the server:

```bash
npm run start
```

or for development with auto-reload:

```bash
npm run dev
```

## Notes

- The backend uses JWT authentication. Include `Authorization: Bearer <token>` on protected requests.
- The upload endpoint currently supports `.txt`, `.md`, and `.docx` file types.
- Documents include a `sharedWith` list so documents can be shared with specific users and permissions.
- The `uploads/` folder is used only for temporary file storage during imports.
