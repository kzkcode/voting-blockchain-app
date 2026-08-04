from fastapi import APIRouter, Depends
from collections import Counter
from typing import Dict
from sqlalchemy.orm import Session
from blockchain.shared import blockchain
from app.dependencies import get_db

router = APIRouter()

@router.get("/")
def get_chain(
    db: Session = Depends(get_db),
):
    return blockchain.get_chain(db)


@router.get("/results")
def get_results(
    db: Session = Depends(get_db),
) -> Dict[str, int]:

    chain = blockchain.get_chain(db)

    votes = []

    for block in chain:
        for tx in block["votes"]:
            vote = tx.get("vote")

            if vote:
                votes.append(vote)

    results = Counter(votes)

    return dict(results)