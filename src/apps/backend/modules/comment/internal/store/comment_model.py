from dataclasses import dataclass
from datetime import datetime
from typing import Optional

from bson import ObjectId


@dataclass
class CommentModel:
    task_id: str
    account_id: str
    content: str
    id: Optional[str] = None
    active: Optional[bool] = True
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    def to_dict(self) -> dict:
        """Convert model to dictionary for MongoDB"""
        result = {
            "task_id": self.task_id,
            "account_id": self.account_id,
            "content": self.content,
            "active": self.active,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
        }

        if self.id:
            result["_id"] = ObjectId(self.id)

        # Remove None values
        return {k: v for k, v in result.items() if v is not None}

    @classmethod
    def from_dict(cls, data: dict) -> "CommentModel":
        """Create model from dictionary"""
        if data is None:
            return None

        # Convert MongoDB _id to string id
        if "_id" in data:
            data["id"] = str(data["_id"])
            del data["_id"]

        # Filter only valid fields
        valid_fields = ["task_id", "account_id", "content", "id", "active", "created_at", "updated_at"]
        filtered_data = {k: v for k, v in data.items() if k in valid_fields}

        return cls(**filtered_data)

    @staticmethod
    def get_collection_name() -> str:
        return "comments"
