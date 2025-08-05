import React, { useEffect, useState } from 'react';
import { useAccountContext } from '../../contexts';
import CommentService from '../../services/comment.api';

interface Comment {
  id: string;
  task_id: string;
  account_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

interface CommentsProps {
  taskId: string;
}

const Comments: React.FC<CommentsProps> = ({ taskId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { accountDetails } = useAccountContext();
  const commentService = new CommentService();

  // Fetch comments when component mounts or taskId changes
  useEffect(() => {
    if (accountDetails?.id && taskId) {
      fetchComments();
    }
  }, [accountDetails?.id, taskId]);

  const fetchComments = async () => {
    if (!accountDetails?.id) return;

    try {
      setLoading(true);
      setError(null);

      const response = await commentService.getComments(
        accountDetails.id,
        taskId,
      );

      if (response.data) {
        setComments(response.data);
      }
    } catch (err: any) {
      console.error('Error fetching comments:', err);
      if (err.response?.status === 404) {
        // Comments API not implemented yet - show a friendly message
        setError('Comments feature is coming soon!');
        setComments([]); // Set empty array to show "No comments" message
      } else {
        setError('Failed to load comments');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountDetails?.id || !newComment.trim()) return;

    try {
      const response = await commentService.createComment(
        accountDetails.id,
        taskId,
        { content: newComment.trim() },
      );

      if (response.data) {
        setComments((prev) => [response.data!, ...prev]);
        setNewComment('');
      }
    } catch (err: any) {
      console.error('Error creating comment:', err);
      setError('Failed to create comment');
    }
  };

  const handleUpdateComment = async (commentId: string) => {
    if (!accountDetails?.id || !editContent.trim()) return;

    try {
      const response = await commentService.updateComment(
        accountDetails.id,
        taskId,
        commentId,
        { content: editContent.trim() },
      );

      if (response.data) {
        setComments((prev) =>
          prev.map((comment) =>
            comment.id === commentId ? response.data! : comment,
          ),
        );
        setEditingComment(null);
        setEditContent('');
      }
    } catch (err: any) {
      console.error('Error updating comment:', err);
      setError('Failed to update comment');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!accountDetails?.id) return;

    try {
      await commentService.deleteComment(accountDetails.id, taskId, commentId);
      setComments((prev) => prev.filter((comment) => comment.id !== commentId));
    } catch (err: any) {
      console.error('Error deleting comment:', err);
      setError('Failed to delete comment');
    }
  };

  const startEditing = (comment: Comment) => {
    setEditingComment(comment.id);
    setEditContent(comment.content);
  };

  const cancelEditing = () => {
    setEditingComment(null);
    setEditContent('');
  };

  if (!accountDetails?.id) {
    return (
      <div className="text-center py-4">
        <p className="text-gray-500">Please log in to view comments</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-4">
        <p className="text-gray-500">Loading comments...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-red-600 text-sm">{error}</p>
          <button
            onClick={() => setError(null)}
            className="text-red-500 hover:text-red-700 text-xs mt-1"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Create Comment Form */}
      <form onSubmit={handleCreateComment} className="space-y-3">
        <div>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>
        <button
          type="submit"
          disabled={!newComment.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Add Comment
        </button>
      </form>

      {/* Comments List */}
      <div className="space-y-3">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-center py-4">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="bg-gray-50 p-4 rounded-md">
              {editingComment === comment.id ? (
                <div className="space-y-3">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateComment(comment.id)}
                      className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-gray-800 mb-2">{comment.content}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                      {new Date(comment.created_at).toLocaleString()}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditing(comment)}
                        className="text-blue-600 hover:text-blue-800 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="text-red-600 hover:text-red-800 text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Comments;
