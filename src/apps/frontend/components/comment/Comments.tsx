import React from 'react';
import toast from 'react-hot-toast';
import { VerticalStackLayout } from 'frontend/components';
import CommentItem from 'frontend/components/comment/comment-item';
import AddCommentForm from 'frontend/components/comment/add-comment-form';
import { useComments } from 'frontend/hooks/useComments';

interface CommentsProps {
  taskId: number;
}

const Comments: React.FC<CommentsProps> = ({ taskId }) => {
  const {
    comments,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    error,
    createComment,
    updateComment,
    deleteComment,
  } = useComments(taskId);

  const handleCreateComment = async (content: string) => {
    try {
      await createComment(content);
      toast.success('Comment added successfully!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to add comment');
    }
  };

  const handleUpdateComment = async (commentId: number, content: string) => {
    try {
      await updateComment(commentId, content);
      toast.success('Comment updated successfully!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update comment');
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    try {
      await deleteComment(commentId);
      toast.success('Comment deleted successfully!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete comment');
    }
  };

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <p className="text-red-600 dark:text-red-400">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-stroke dark:border-strokedark">
      <VerticalStackLayout gap={4}>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-black dark:text-white">
            Comments ({comments.length})
          </h3>
          {isLoading && (
            <div className="text-sm text-bodydark2 dark:text-bodydark">
              Loading...
            </div>
          )}
        </div>

        <AddCommentForm
          onSubmit={handleCreateComment}
          isCreating={isCreating}
        />

        {comments.length === 0 && !isLoading ? (
          <div className="text-center py-8">
            <p className="text-bodydark2 dark:text-bodydark">
              No comments yet. Be the first to comment!
            </p>
          </div>
        ) : (
          <VerticalStackLayout gap={2}>
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                onUpdate={handleUpdateComment}
                onDelete={handleDeleteComment}
                isUpdating={isUpdating}
                isDeleting={isDeleting}
              />
            ))}
          </VerticalStackLayout>
        )}
      </VerticalStackLayout>
    </div>
  );
};

export default Comments;
