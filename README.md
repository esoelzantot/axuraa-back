# Structure Bootstrap

A TypeScript-based Node.js project template with a well-organized structure and modern development tools.

## 🚀 Features

- TypeScript support with strict type checking
- ESLint v9 with flat config for code linting
- Prettier for code formatting
- Path aliases for clean imports
- Modular project structure
- Source map support for debugging

## 📁 Project Structure

```
src/
├── adapters/        # External service adapters
├── config/          # Configuration files
├── constants/       # Application constants
├── controllers/     # Request handlers
├── contracts/       # Type definitions and interfaces
├── loaders/         # Application bootstrapping
├── middlewares/     # Express middlewares
├── models/          # Data models
├── routes/          # API routes
├── schemas/         # Validation schemas
├── services/        # Business logic
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
└── views/           # View templates
```

## 🛠️ Development Setup

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Development Scripts**
   - `npm run lint` - Check for linting issues
   - `npm run lint:fix` - Automatically fix linting issues
   - `npm run format` - Format code using Prettier

## 🔧 Configuration

### TypeScript

- Strict type checking enabled
- ES2022 features supported
- Path aliases configured for clean imports
- Source maps enabled for debugging

### ESLint

- Flat config format (ESLint v9)
- TypeScript-aware linting
- Prettier integration
- Custom rules for TypeScript

### Prettier

- Single quotes
- 100 character line width
- 2 spaces indentation
- Trailing commas in objects and arrays

## 📝 Path Aliases

The project uses path aliases for cleaner imports:

- `@adapters` → `src/adapters`
- `@config` → `src/config`
- `@constants` → `src/constants`
- `@controllers` → `src/controllers`
- `@contracts` → `src/contracts`
- `@loaders` → `src/loaders`
- `@middlewares` → `src/middlewares`
- `@models` → `src/models`
- `@routes` → `src/routes`
- `@schemas` → `src/schemas`
- `@services` → `src/services`
- `@utils` → `src/utils`
- `@types` → `src/types`

## 🔍 TypeScript Configuration

- Strict mode enabled
- ES2022 features
- Node.js types included
- Source maps for debugging
- Path aliases for clean imports
- CommonJS module system

## 🐳 Docker Deployment

### Build Docker Image

```bash
docker build -t axuraa-backend .
```

### Run Docker Container

```bash
docker run -p 3000:3000 --env-file .env axuraa-backend
```

## 🚀 Fly.io Deployment

### Prerequisites

1. Install [Fly CLI](https://fly.io/docs/getting-started/installing-flyctl/)
2. Sign up for a Fly.io account
3. Login: `fly auth login`

### Deploy to Fly.io

1. **Create a Fly app** (first time only):

   ```bash
   fly apps create axuraa-backend
   ```

2. **Set environment variables**:

   ```bash
   fly secrets set DATABASE_Atlas=your_mongodb_connection_string
   fly secrets set JWT_SECRET=a_long_random_value
   fly secrets set NODE_ENV=production
   # Add any other secrets you need
   ```

3. **Deploy**:
   ```bash
   fly deploy
   ```

### Useful Fly.io Commands

- View logs: `fly logs`
- SSH into machine: `fly ssh console`
- Scale: `fly scale count 2`
- View status: `fly status`
- Restart: `fly apps restart axuraa-backend`

## 🔑 Environment Variables

The server does not start without the required values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_Atlas` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Token signing key (long and random) |
| `JWT_EXPIRES_IN` | No | Token lifetime, default `7d` |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | For uploads | Image storage |
| `GROQ_API_KEY` | For the chatbot | AI provider |
| `PORT` | No | Default `3000`; must match `internal_port` in `fly.toml` |
| `GROQ_MODEL` | No | Chat model to try before the built-in list |
| `SMTP_HOST`, `MAIL_FROM`, `CONTACT_NOTIFY_TO` | For notifications | Email the team about new contact requests |
| `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | No | Mail server port (default `587`) and login |
| `LOG_LEVEL` | No | Default `info` in production, otherwise `debug` |

## 🧪 Tests

`npm test` builds the project and runs the API tests against an in-memory
MongoDB with mocked Cloudinary, Groq and SMTP servers.

## 📄 Lists and Languages

- `?page=1&limit=20` paginates any list (limit up to 100). Without them the
  whole list is returned.
- `?raw=true` returns every language instead of one.

## 👤 First Admin

Set `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run
`npm run admin:create` (or `node dist/scripts/createAdmin.js` in production).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.
