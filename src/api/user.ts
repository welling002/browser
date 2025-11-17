import service from './axios';
import type { ApiResponse } from './axios';

// 用户相关接口
export interface FollowData {
  followed: boolean;
}

export type FollowResponse = ApiResponse<FollowData>;

/**
 * 关注作者
 * @param authorId 作者ID
 * @returns Promise<FollowResponse>
 */
export const followAuthor = async (authorId: number): Promise<FollowResponse> => {
  try {
    const response = await service.post(`/user/follow/${authorId}`);
    return response.data as FollowResponse;
  } catch (error) {
    console.error('关注作者失败:', error);
    throw error;
  }
};

/**
 * 取消关注
 * @param authorId 作者ID
 * @returns Promise<FollowResponse>
 */
export const unfollowAuthor = async (authorId: number): Promise<FollowResponse> => {
  try {
    const response = await service.post(`/user/unfollow/${authorId}`);
    return response.data as FollowResponse;
  } catch (error) {
    console.error('取消关注失败:', error);
    throw error;
  }
};