import APIService from 'frontend/services/api.service';
import { ApiResponse } from 'frontend/types';

interface Comment {
  id: string;
  task_id: string;
  account_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

interface CreateCommentData {
  content: string;
}

interface UpdateCommentData {
  content: string;
}

export default class CommentService extends APIService {
  // Get all comments for a task
  getComments = async (
    accountId: string,
    taskId: string,
  ): Promise<ApiResponse<Comment[]>> =>
    this.apiClient.get(`/accounts/${accountId}/tasks/${taskId}/comments`);

  // Create a new comment
  createComment = async (
    accountId: string,
    taskId: string,
    data: CreateCommentData,
  ): Promise<ApiResponse<Comment>> =>
    this.apiClient.post(
      `/accounts/${accountId}/tasks/${taskId}/comments`,
      data,
    );

  // Update a comment
  updateComment = async (
    accountId: string,
    taskId: string,
    commentId: string,
    data: UpdateCommentData,
  ): Promise<ApiResponse<Comment>> =>
    this.apiClient.patch(
      `/accounts/${accountId}/tasks/${taskId}/comments/${commentId}`,
      data,
    );

  // Delete a comment
  deleteComment = async (
    accountId: string,
    taskId: string,
    commentId: string,
  ): Promise<ApiResponse<void>> =>
    this.apiClient.delete(
      `/accounts/${accountId}/tasks/${taskId}/comments/${commentId}`,
    );
}
