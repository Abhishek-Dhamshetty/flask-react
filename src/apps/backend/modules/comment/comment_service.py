from datetime import datetime
from typing import List

from modules.comment.errors import CommentBadRequestError, CommentNotFoundError
from modules.comment.internal.store.comment_model import CommentModel
from modules.comment.internal.store.comment_repository import CommentRepository
from modules.comment.types import (
    Comment,
    CreateCommentParams,
    DeleteCommentParams,
    GetCommentsParams,
    UpdateCommentParams,
)


class CommentService:
    @staticmethod
    def get_comments(params: GetCommentsParams) -> List[Comment]:
        """Get all comments for a task"""
        repository = CommentRepository()
        comment_models = repository.find_by_task_id(params.task_id)

        return [
            Comment(
                id=model.id,
                task_id=model.task_id,
                account_id=model.account_id,
                content=model.content,
                created_at=model.created_at or datetime.utcnow(),
                updated_at=model.updated_at or datetime.utcnow(),
            )
            for model in comment_models
        ]

    @staticmethod
    def create_comment(params: CreateCommentParams) -> Comment:
        """Create a new comment"""
        if not params.content.strip():
            raise CommentBadRequestError("Comment content cannot be empty")

        repository = CommentRepository()
        comment_model = CommentModel(
            task_id=params.task_id, account_id=params.account_id, content=params.content.strip()
        )

        created_model = repository.create(comment_model)

        return Comment(
            id=created_model.id,
            task_id=created_model.task_id,
            account_id=created_model.account_id,
            content=created_model.content,
            created_at=created_model.created_at or datetime.utcnow(),
            updated_at=created_model.updated_at or datetime.utcnow(),
        )

    @staticmethod
    def update_comment(params: UpdateCommentParams) -> Comment:
        """Update a comment"""
        if not params.content.strip():
            raise CommentBadRequestError("Comment content cannot be empty")

        repository = CommentRepository()
        updated_model = repository.update(params.comment_id, params.content.strip(), params.account_id)

        if not updated_model:
            raise CommentNotFoundError(params.comment_id)

        return Comment(
            id=updated_model.id,
            task_id=updated_model.task_id,
            account_id=updated_model.account_id,
            content=updated_model.content,
            created_at=updated_model.created_at or datetime.utcnow(),
            updated_at=updated_model.updated_at or datetime.utcnow(),
        )

    @staticmethod
    def delete_comment(params: DeleteCommentParams) -> None:
        """Delete a comment"""
        repository = CommentRepository()
        deleted = repository.delete(params.comment_id, params.account_id)

        if not deleted:
            raise CommentNotFoundError(params.comment_id)
