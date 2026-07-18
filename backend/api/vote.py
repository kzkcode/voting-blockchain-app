from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from crypto.keys import verify_vote
from blockchain.shared import blockchain

from app.dependencies import get_current_user, get_db
from app.models.user import User

router = APIRouter()


class VoteRequest(BaseModel):
    voter_public_key: str
    vote_data: str
    signature: str


@router.post("/")
def submit_vote(
    vote: VoteRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    print(f"Current User: {current_user.email}")

    # Verify the signature
    if not verify_vote(
        vote.voter_public_key,
        vote.vote_data,
        vote.signature,
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid signature",
        )

    # Check one vote per public key
    if blockchain.has_voted(vote.voter_public_key):
        raise HTTPException(
            status_code=400,
            detail="This public key has already voted",
        )

    try:
        blockchain.add_block(
            [
                {
                    "voter": vote.voter_public_key,
                    "vote": vote.vote_data,
                    "signature": vote.signature,
                }
            ]
        )
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )

    return {
        "message": "Vote added to blockchain"
    }