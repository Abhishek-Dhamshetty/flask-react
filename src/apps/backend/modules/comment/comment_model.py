from datetime import datetime
from typing import Optional


class Comment:
    def __init__(
        self, id: Optional[int] = None, task_id: int = 0, content: str = "", created_at: Optional[datetime] = None
    ):
        self.id = id
        self.task_id = task_id
        self.content = content
        self.created_at = created_at or datetime.utcnow()

    def to_dict(self) -> dict:
        """Convert comment to dictionary for JSON serialization"""
        return {
            "id": self.id,
            "task_id": self.task_id,
            "content": self.content,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }

    @classmethod
    def from_dict(cls, data: dict) -> "Comment":
        """Create Comment instance from dictionary"""
        created_at = None
        if data.get("created_at"):
            if isinstance(data["created_at"], str):
                created_at = datetime.fromisoformat(data["created_at"].replace("Z", "+00:00"))
            else:
                created_at = data["created_at"]

        return cls(
            id=data.get("id"), task_id=data.get("task_id", 0), content=data.get("content", ""), created_at=created_at
        )
