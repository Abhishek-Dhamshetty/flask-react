import React, { useState } from 'react';
import { Button, Input, VerticalStackLayout } from 'frontend/components';
import { Comment } from 'frontend/api/comment.api';
import { ButtonKind } from 'frontend/types/button';

interface CommentItemProps {
  comment: Comment;
  onUpdate: (commentId: number, content: string) => Promise<void>;
  onDelete: (commentId: number) => Promise<void>;
  isUpdating: boolean;
  isDeleting: boolean;
}

const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  onUpdate,
  onDelete,
  isUpdating,
  isDeleting,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleSave = async () => {
    if (editContent.trim() === comment.content) {
      setIsEditing(false);
      return;
    }

    await onUpdate(comment.id, editContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditContent(comment.content);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      await onDelete(comment.id);
    }
  };

  return (
    <div className="bg-white dark:bg-boxdark border border-stroke dark:border-strokedark rounded-lg p-4 mb-3">
      <VerticalStackLayout gap={3}>
        {isEditing ? (
          <VerticalStackLayout gap={2}>
            <Input
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              placeholder="Enter comment..."
              disabled={isUpdating}
            />
            <div className="flex gap-2">
              <Button
                kind={ButtonKind.PRIMARY}
                onClick={handleSave}
                disabled={!editContent.trim() || isUpdating}
                isLoading={isUpdating}
              >
                Save
              </Button>
              <Button
                kind={ButtonKind.SECONDARY}
                onClick={handleCancel}
                disabled={isUpdating}
              >
                Cancel
              </Button>
            </div>
          </VerticalStackLayout>
        ) : (
          <>
            <p className="text-black dark:text-white text-base leading-relaxed">
              {comment.content}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-bodydark2 dark:text-bodydark">
                {formatDate(comment.created_at)}
              </span>
              <div className="flex gap-2">
                <Button
                  kind={ButtonKind.TERTIARY}
                  onClick={() => setIsEditing(true)}
                  disabled={isDeleting}
                >
                  Edit
                </Button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="px-3 py-1 text-sm text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </>
        )}
      </VerticalStackLayout>
    </div>
  );
};

export default CommentItem;
