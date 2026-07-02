# BlockVote

A full-stack blockchain voting application that demonstrates secure digital voting through cryptographic signatures, immutable vote storage, and transparent blockchain inspection.

Built with **React, TypeScript, FastAPI, Docker, and a custom blockchain implementation**, the project focuses on transparency, tamper resistance, and a product-oriented user experience.

# Screenshots

## Vote

<img src="./screenshots/vote.png" width="600">

## Results

<img src="./screenshots/results.png" width="600">

## Blockchain Explorer

<img src="./screenshots/blockchain.png" width="600">

## About

<img src="./screenshots/about.png" width="600">

# Concept

This project explores how blockchain technology can improve transparency and integrity in electronic voting systems.

Rather than relying on centralized vote storage, votes are grouped into cryptographically linked blocks, allowing users to inspect the complete voting history and verify the immutability of recorded data.

The application demonstrates:

- Digital signature verification
- Public key-based vote identification
- Immutable blockchain storage
- Transparent vote inspection
- Real-time voting analytics

# Features

## Secure Voting

The application uses ECDSA digital signatures to ensure vote authenticity.

Features include:

- Client-side key generation
- Digital signature creation
- Server-side signature verification
- Public key-based voter identification

## One Vote Per User

Currently, duplicate voting prevention is implemented using public key tracking and local storage.

Features include:

- One vote per public key
- Duplicate vote detection
- Client-side vote state management

Future versions will migrate this mechanism to server-side authentication and database management.

## Blockchain Storage

Votes are stored in a custom blockchain implementation.

Features include:

- Block-based vote storage
- SHA-256 hash linking
- Immutable vote history
- Blockchain persistence
- Chain validation

## Results Dashboard

The Results page provides real-time voting analytics.

Features include:

- Total vote statistics
- Candidate rankings
- Interactive charts
- Automatic leader detection

## Blockchain Explorer

Users can inspect every block and transaction through a dedicated explorer interface.

Features include:

- Block visualization
- Transaction inspection
- Hash verification
- Genesis block identification
- Blockchain navigation

## About Page

The project includes a dedicated overview page describing the architecture and technology stack.

# Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

## Backend

- FastAPI
- Python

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

1. The frontend generates an ECDSA key pair for the user.
2. The user selects a programming language and submits a vote.
3. The vote is digitally signed on the client side.
4. FastAPI verifies the signature using the public key.
5. Valid votes are stored inside a blockchain.
6. Users can inspect blocks and transactions through the Blockchain Explorer.

# Future Improvements

- Google OAuth authentication
- PostgreSQL-based vote management
- Server-side one-vote enforcement
- Production deployment
- Unit tests
- Improved error handling
- Vote history and analytics enhancements