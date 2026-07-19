# BlockVote

A full-stack blockchain voting application demonstrating secure digital voting through authenticated users, cryptographic signatures, immutable blockchain storage, and transparent vote inspection.

Built with **React, TypeScript, FastAPI, PostgreSQL, Docker, and a custom blockchain implementation**, the project combines modern authentication and blockchain technology to build a transparent electronic voting system.

# Screenshots

## Vote

<img src="./screenshots/vote.png" width="600">

## Results

<img src="./screenshots/results.png" width="600">

## Blockchain Explorer

<img src="./screenshots/blockchain.png" width="600">

## About

<img src="./screenshots/about.png" width="600">

# Features

## Authentication

Google OAuth and JWT are used to authenticate users and protect voting APIs.

- Google account authentication
- Google ID token verification
- JWT access token issuance
- Protected voting API endpoints
- PostgreSQL user management

## Secure Voting

Votes are digitally signed using ECDSA and verified before being accepted.

- Client-side key generation
- Digital signature creation
- Server-side signature verification
- Public key-based vote verification

## One Vote Per User

Duplicate voting is prevented on the server side using authenticated user accounts.

- One vote per authenticated user
- Duplicate vote detection
- Persistent voting status management

## Blockchain Storage

Validated votes are stored in a custom blockchain.

- Block-based vote storage
- SHA-256 hash linking
- Immutable vote history
- Persistent blockchain storage
- Chain validation

## Results Dashboard

The Results page provides real-time voting analytics.

- Total vote statistics
- Candidate rankings
- Interactive charts
- Automatic leader detection

## Blockchain Explorer

Every block and vote can be inspected through the Blockchain Explorer.

- Block visualization
- Transaction inspection
- Hash verification
- Genesis block identification
- Blockchain navigation

## About Page

Provides an overview of the project architecture and technology stack.

# Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

## Backend

- FastAPI
- Python
- SQLAlchemy
- PostgreSQL

## Authentication

- Google OAuth
- JWT

## Cryptography

- ECDSA Digital Signatures
- SHA-256 Hashing

## Infrastructure

- Docker

# Setup

## Install Dependencies

```bash
npm install

cd frontend
npm install
```

## Run Backend

```bash
docker compose build
docker compose up -d
```

## Run Frontend

```bash
cd frontend
npm run dev
```

# How It Works

1. Users authenticate with Google OAuth.
2. FastAPI verifies the Google ID token and issues a JWT.
3. The frontend generates an ECDSA key pair and signs the selected vote.
4. FastAPI verifies both the JWT and the digital signature.
5. The server enforces one vote per authenticated user.
6. Valid votes are stored in the blockchain.
7. Users can inspect votes through the Blockchain Explorer and Results Dashboard.

# Future Improvements

- PostgreSQL-based vote history management
- Store vote records alongside the blockchain
- Refresh token authentication
- Production deployment
- Unit tests
- Improved error handling
- Enhanced vote analytics