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
    
    # Check one vote per user
    if current_user.has_voted:
        raise HTTPException(
            status_code=403,
            detail="Already voted"
        )

    try:
        blockchain.add_block(
            [
                {
                    "user_id": current_user.id,
                    "vote_data": vote.vote_data,
                    "voter_public_key": vote.voter_public_key,
                    "signature": vote.signature,
                }
            ],
            db
        )
    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e),
        )
    
    # Update user status
    current_user.has_voted = True

    db.commit()
    db.refresh(current_user)
    
    return {
        "message": "Vote added to blockchain"
    }