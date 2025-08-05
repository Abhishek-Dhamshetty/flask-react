from flask import Blueprint, jsonify

from modules.comment.rest_api.comment_view import CommentView


class CommentRestApiServer:
    @staticmethod
    def create() -> Blueprint:
        comment_blueprint = Blueprint("comments", __name__)

        # Debug route
        @comment_blueprint.route("/comments/test")
        def test():
            return jsonify({"message": "Comment module is working!", "status": "ok"})

        # Main comment routes
        comment_blueprint.add_url_rule(
            "/accounts/<account_id>/tasks/<task_id>/comments",
            view_func=CommentView.as_view("comments_list"),
            methods=["GET", "POST"],
        )

        comment_blueprint.add_url_rule(
            "/accounts/<account_id>/tasks/<task_id>/comments/<comment_id>",
            view_func=CommentView.as_view("comment_detail"),
            methods=["PATCH", "DELETE"],
        )

        return comment_blueprint
