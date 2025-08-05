from flask import jsonify, request
from flask.typing import ResponseReturnValue
from flask.views import MethodView

from modules.comment.comment_service import CommentService
from modules.comment.types import CreateCommentParams, DeleteCommentParams, GetCommentsParams, UpdateCommentParams


class CommentView(MethodView):
    def get(self, account_id: str, task_id: str) -> ResponseReturnValue:
        """Get all comments for a task"""
        try:
            params = GetCommentsParams(task_id=task_id, account_id=account_id)

            comments = CommentService.get_comments(params)

            result = []
            for comment in comments:
                result.append(
                    {
                        "id": comment.id,
                        "task_id": comment.task_id,
                        "account_id": comment.account_id,
                        "content": comment.content,
                        "created_at": comment.created_at.isoformat(),
                        "updated_at": comment.updated_at.isoformat(),
                    }
                )

            return jsonify(result), 200

        except Exception as e:
            print(f"Error in CommentView.get: {str(e)}")
            return jsonify({"error": str(e)}), 500

    def post(self, account_id: str, task_id: str) -> ResponseReturnValue:
        """Create a new comment"""
        try:
            data = request.get_json() or {}
            if "content" not in data:
                return jsonify({"error": "Content is required"}), 400

            params = CreateCommentParams(task_id=task_id, account_id=account_id, content=data["content"])

            comment = CommentService.create_comment(params)

            return (
                jsonify(
                    {
                        "id": comment.id,
                        "task_id": comment.task_id,
                        "account_id": comment.account_id,
                        "content": comment.content,
                        "created_at": comment.created_at.isoformat(),
                        "updated_at": comment.updated_at.isoformat(),
                    }
                ),
                201,
            )

        except Exception as e:
            print(f"Error in CommentView.post: {str(e)}")
            return jsonify({"error": str(e)}), 500

    def patch(self, account_id: str, task_id: str, comment_id: str) -> ResponseReturnValue:
        """Update a comment"""
        try:
            data = request.get_json() or {}
            if "content" not in data:
                return jsonify({"error": "Content is required"}), 400

            params = UpdateCommentParams(
                comment_id=comment_id, account_id=account_id, task_id=task_id, content=data["content"]
            )

            comment = CommentService.update_comment(params)

            return (
                jsonify(
                    {
                        "id": comment.id,
                        "task_id": comment.task_id,
                        "account_id": comment.account_id,
                        "content": comment.content,
                        "created_at": comment.created_at.isoformat(),
                        "updated_at": comment.updated_at.isoformat(),
                    }
                ),
                200,
            )

        except Exception as e:
            print(f"Error in CommentView.patch: {str(e)}")
            return jsonify({"error": str(e)}), 500

    def delete(self, account_id: str, task_id: str, comment_id: str) -> ResponseReturnValue:
        """Delete a comment"""
        try:
            params = DeleteCommentParams(comment_id=comment_id, account_id=account_id, task_id=task_id)

            CommentService.delete_comment(params)

            return "", 204

        except Exception as e:
            print(f"Error in CommentView.delete: {str(e)}")
            return jsonify({"error": str(e)}), 500
