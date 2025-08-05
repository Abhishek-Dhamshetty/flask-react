import React, { useState } from 'react';
import { Button, Input, VerticalStackLayout } from 'frontend/components';
import { ButtonKind } from 'frontend/types/button';

interface AddCommentFormProps {
  onSubmit: (content: string) => Promise<void>;
  isCreating: boolean;
}

const AddCommentForm: React.FC<AddCommentFormProps> = ({
  onSubmit,
  isCreating,
}) => {
  const [content, setContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      return;
    }

    await onSubmit(content);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <VerticalStackLayout gap={3}>
        <Input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a comment..."
          disabled={isCreating}
        />
        <Button
          kind={ButtonKind.PRIMARY}
          disabled={!content.trim() || isCreating}
          isLoading={isCreating}
          onClick={handleSubmit}
        >
          Add Comment
        </Button>
      </VerticalStackLayout>
    </form>
  );
};

export default AddCommentForm;
