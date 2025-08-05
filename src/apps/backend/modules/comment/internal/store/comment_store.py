from datetime import datetime
from typing import Dict, List, Optional

from modules.comment.comment_model import Comment


class CommentStore:
    """In-memory storage for comments. In production, this would be replaced with a database."""

    _comments: Dict[int, Comment] = {}
    _next_id = 1

    @classmethod
    def create(cls, comment: Comment) -> Comment:
        """Create a new comment"""
        comment.id = cls._next_id
        comment.created_at = datetime.utcnow()
        cls._comments[cls._next_id] = comment
        cls._next_id += 1
        return comment

    @classmethod
    def get_by_id(cls, comment_id: int) -> Optional[Comment]:
        """Get comment by ID"""
        return cls._comments.get(comment_id)

    @classmethod
    def get_by_task_id(cls, task_id: int) -> List[Comment]:
        """Get all comments for a specific task"""
        return [comment for comment in cls._comments.values() if comment.task_id == task_id]

    @classmethod
    def update(cls, comment_id: int, content: str) -> Optional[Comment]:
        """Update comment content"""
        comment = cls._comments.get(comment_id)
        if comment:
            comment.content = content
            return comment
        return None

    @classmethod
    def delete(cls, comment_id: int) -> bool:
        """Delete comment by ID"""
        if comment_id in cls._comments:
            del cls._comments[comment_id]
            return True
        return False

    @classmethod
    def clear_all(cls):
        """Clear all comments (for testing)"""
        cls._comments.clear()
        cls._next_id = 1
