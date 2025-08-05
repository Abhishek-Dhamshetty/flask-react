import os
from datetime import datetime
from typing import List, Optional

from bson.objectid import ObjectId
from pymongo import MongoClient

from modules.comment.internal.store.comment_model import CommentModel


class CommentRepository:
    def __init__(self):
        # Simple MongoDB connection - same as used in other parts
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017")
        db_name = os.getenv("MONGO_DB_NAME", "task_management_db")

        client = MongoClient(mongo_uri)
        db = client[db_name]
        self.collection = db["comments"]

    def find_by_task_id(self, task_id: str) -> List[CommentModel]:
        """Find all comments for a specific task"""
        try:
            cursor = self.collection.find({"task_id": task_id, "active": True}).sort("created_at", -1)
            return [CommentModel.from_dict(doc) for doc in cursor]
        except Exception:
            return []

    def create(self, comment: CommentModel) -> CommentModel:
        """Create a new comment"""
        comment.created_at = datetime.utcnow()
        comment.updated_at = datetime.utcnow()
        comment.active = True

        doc = comment.to_dict()
        result = self.collection.insert_one(doc)
        comment.id = str(result.inserted_id)
        return comment

    def update(self, comment_id: str, content: str, account_id: str) -> Optional[CommentModel]:
        """Update comment content"""
        try:
            result = self.collection.find_one_and_update(
                {"_id": ObjectId(comment_id), "account_id": account_id, "active": True},
                {"$set": {"content": content, "updated_at": datetime.utcnow()}},
                return_document=True,
            )
            return CommentModel.from_dict(result) if result else None
        except Exception:
            return None

    def delete(self, comment_id: str, account_id: str) -> bool:
        """Delete a comment (soft delete)"""
        try:
            result = self.collection.update_one(
                {"_id": ObjectId(comment_id), "account_id": account_id, "active": True},
                {"$set": {"active": False, "updated_at": datetime.utcnow()}},
            )
            return result.modified_count > 0
        except Exception:
            return False
