import service from './axios';
/**
 * 关注作者
 * @param authorId 作者ID
 * @returns Promise<FollowResponse>
 */
export const followAuthor = async (authorId) => {
    try {
        const response = await service.post(`/user/follow/${authorId}`);
        return response.data;
    }
    catch (error) {
        console.error('关注作者失败:', error);
        throw error;
    }
};
/**
 * 取消关注
 * @param authorId 作者ID
 * @returns Promise<FollowResponse>
 */
export const unfollowAuthor = async (authorId) => {
    try {
        const response = await service.post(`/user/unfollow/${authorId}`);
        return response.data;
    }
    catch (error) {
        console.error('取消关注失败:', error);
        throw error;
    }
};
//# sourceMappingURL=user.js.map