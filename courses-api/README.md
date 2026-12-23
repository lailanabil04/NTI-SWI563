# Courses + Auth API (NTI Assignment)

This project now includes the required JWT + roles assignment features.

## Added assignment routes

### Teachers (logged-in users only)

- `GET /teachers`
- `GET /teachers/:id`

### Role update

- `PATCH /users/:id/role` (admin only)

Rules:

- Reject unknown roles with `400`
- Admin cannot change their own role (`400`)

### Profile

- `GET /users/me` (logged-in user without ID in URL)

### Auth helpers for testing

- `POST /auth/register`
- `POST /auth/login`

## Allowed user roles

- `student`
- `teacher`
- `admin`

## Environment

Copy from `.env.example`:

- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`

## Postman status examples

Use these requests to cover required statuses.

### 200 OK

- `GET /users/me` with valid `Authorization: Bearer <token>`

### 400 Bad Request

- `PATCH /users/:id/role` with body `{ "role": "super-admin" }`

### 401 Unauthorized

- `GET /teachers` without `Authorization` header

### 403 Forbidden

- `PATCH /users/:id/role` using a non-admin token

### 404 Not Found

- `GET /teachers/<valid_but_non_existing_object_id>`

## Notes

- Keep `Authorization` format as: `Bearer <JWT_TOKEN>`
- Role update route applies `authMiddleware`, then `allowRoles("admin")`, then `validateUserId`
