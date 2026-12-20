from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import vote, chain, user, auth

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173",
                   "http://localhost:3000",
                   "https://voting-blockchain-app.vercel.app",
                   "https://voting-blockchain-nextjs.vercel.app",],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(vote.router, prefix="/vote")
app.include_router(chain.router, prefix="/chain")
app.include_router(user.router, prefix="/users")
app.include_router(auth.router, prefix="/auth")


@app.get("/")
def root():
    return {"message": "Blockchain-based Voting System API"}