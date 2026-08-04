import time

from sqlalchemy.orm import Session

from .block import Block as BlockObject

from app.models.block import Block
from app.models.vote import Vote


class Blockchain:

    def __init__(self):
        pass

    def create_genesis_block(self, db: Session):
        timestamp = int(time.time())

        genesis_object = BlockObject(
            0,
            "0",
            timestamp,
            [],
        )

        genesis = Block(
            index=0,
            previous_hash="0",
            timestamp=timestamp,
            nonce=0,
            hash=genesis_object.hash,
        )

        db.add(genesis)
        db.commit()
        db.refresh(genesis)

        return genesis

    def get_latest_block(self, db: Session):
        block = (
            db.query(Block)
            .order_by(Block.index.desc())
            .first()
        )

        if not block:
            block = self.create_genesis_block(db)

        return block

    def add_block(
        self,
        votes,
        db: Session,
    ):
        print("ADD_BLOCK START")
        print(votes)
        
        previous_block = self.get_latest_block(db)

        block_votes = [
            {
                "user_id": vote["user_id"],
                "voter_public_key": vote["voter_public_key"],
                "vote_data": vote["vote_data"],
                "signature": vote["signature"],
            }
            for vote in votes
        ]

        block_object = BlockObject(
            index=previous_block.index + 1,
            previous_hash=previous_block.hash,
            timestamp=int(time.time()),
            votes=block_votes,
        )

        new_block = Block(
            index=block_object.index,
            previous_hash=block_object.previous_hash,
            timestamp=block_object.timestamp,
            nonce=block_object.nonce,
            hash=block_object.hash,
        )

        db.add(new_block)
        db.commit()
        db.refresh(new_block)

        for vote in votes:
            vote_record = Vote(
                user_id=vote["user_id"],
                block_id=new_block.id,
                vote_data=vote["vote_data"],
                voter_public_key=vote["voter_public_key"],
                signature=vote["signature"],
            )

            db.add(vote_record)

        db.commit()

        return new_block

    def get_chain(self, db: Session):

        blocks = (
            db.query(Block)
            .order_by(Block.index)
            .all()
        )

        chain = []

        for block in blocks:

            votes = (
                db.query(Vote)
                .filter(
                    Vote.block_id == block.id
                )
                .all()
            )

            chain.append(
                {
                    "index": block.index,
                    "previous_hash": block.previous_hash,
                    "timestamp": block.timestamp,
                    "nonce": block.nonce,
                    "hash": block.hash,
                    "votes": [
                        {
                            "voter": vote.voter_public_key,
                            "vote": vote.vote_data,
                            "signature": vote.signature,
                        }
                        for vote in votes
                    ],
                }
            )

        return chain

    def has_voted(
        self,
        public_key: str,
        db: Session,
    ):
        vote = (
            db.query(Vote)
            .filter(
                Vote.voter_public_key == public_key
            )
            .first()
        )

        return vote is not None