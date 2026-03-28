# NestJS GraphQL API 🚀

Production-ready NestJS GraphQL API with JWT authentication, real-time subscriptions, and Docker support.

## Architecture

```
src/
├── main.ts                          # Bootstrap
├── app.module.ts                    # Root module
├── common/
│   ├── decorators/current-user.ts   # @CurrentUser param decorator
│   ├── guards/gql-auth.guard.ts     # JWT auth guard for GraphQL
│   └── scalars/date.scalar.ts       # Custom Date scalar
├── modules/
│   ├── auth/                        # JWT Authentication (register/login)
│   ├── users/                       # User CRUD (in-memory store)
│   ├── posts/                       # Posts CRUD + Subscriptions
│   └── comments/                    # Comments per post
```

## Features

- ✅ **Code-First** GraphQL with auto-generated schema
- ✅ **JWT Authentication** (register, login, protected routes)
- ✅ **Real-time Subscriptions** via `graphql-ws` (postCreated)
- ✅ **Input Validation** with class-validator
- ✅ **CRUD** for Users, Posts, and Comments
- ✅ **Relational fields** (Post → Author, Comment → Author)
- ✅ **Docker** multi-stage build
- ✅ **GraphQL Playground** enabled

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | NestJS 10 |
| GraphQL | Apollo Server 4 + @nestjs/graphql 12 |
| Auth | Passport JWT + bcryptjs |
| Subscriptions | graphql-subscriptions + graphql-ws |
| Validation | class-validator + class-transformer |
| Language | TypeScript 5 |

## Quick Start

```bash
# Install
npm install

# Development
npm run start:dev

# Open playground
open http://localhost:4000/graphql
```

## Docker

```bash
docker build -t nestjs-graphql-api .
docker run -p 4000:4000 -e JWT_SECRET=my-secret nestjs-graphql-api
```

## API Reference

### Queries

| Query | Auth | Description |
|-------|------|-------------|
| `me` | ✅ | Current authenticated user |
| `users` | ✅ | List all users |
| `user(id)` | ✅ | Get user by ID |
| `posts` | ❌ | List all posts |
| `post(id)` | ❌ | Get post by ID |
| `comments(postId)` | ❌ | List comments for a post |

### Mutations

| Mutation | Auth | Description |
|----------|------|-------------|
| `register(input)` | ❌ | Create account, returns token |
| `login(input)` | ❌ | Login, returns token |
| `updateUser(id, input)` | ✅ | Update user |
| `deleteUser(id)` | ✅ | Delete user |
| `createPost(input)` | ✅ | Create post |
| `updatePost(id, input)` | ✅ | Update post |
| `deletePost(id)` | ✅ | Delete post |
| `createComment(input)` | ✅ | Create comment |
| `deleteComment(id)` | ✅ | Delete comment |

### Subscriptions

| Subscription | Description |
|-------------|-------------|
| `postCreated` | Real-time notification on new post |

## Example Queries

### Register
```graphql
mutation {
  register(input: { name: "Pablo", email: "pablo@pablov.dev", password: "secret123" }) {
    token
    user { id name email }
  }
}
```

### Login
```graphql
mutation {
  login(input: { email: "pablo@pablov.dev", password: "secret123" }) {
    token
    user { id name email }
  }
}
```

### Create Post (with auth header)
```graphql
mutation {
  createPost(input: { title: "Hello World", content: "My first GraphQL post!" }) {
    id title content createdAt
    author { name }
  }
}
```

### Query Posts with Author
```graphql
query {
  posts {
    id title content
    author { id name email }
    createdAt updatedAt
  }
}
```

### Subscription
```graphql
subscription {
  postCreated {
    id title content
    author { name }
  }
}
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 4000 | Server port |
| `JWT_SECRET` | default-secret | JWT signing key |
| `JWT_EXPIRATION` | 3600s | Token TTL |

## Author

**Pablo Valverde** — [pablov.dev](https://pablov.dev)
