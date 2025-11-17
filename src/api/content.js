import service from './axios';
/**
 * 获取推荐内容
 * @param page 页码
 * @param pageSize 每页数量
 * @returns Promise<ContentResponse>
 */
export const getRecommendContent = async (page = 1, pageSize = 10) => {
    try {
        const response = await service.get('/content/recommend', {
            params: {
                page,
                pageSize
            }
        });
        return response.data;
    }
    catch (error) {
        console.error('获取推荐内容失败:', error);
        throw error;
    }
};
/**
 * 获取分类内容
 * @param category 分类名称
 * @param page 页码
 * @param pageSize 每页数量
 * @returns Promise<ContentResponse>
 */
export const getCategoryContent = async (category, page = 1, pageSize = 10) => {
    try {
        const response = await service.get(`/content/category/${category}`, {
            params: {
                page,
                pageSize
            }
        });
        return response.data;
    }
    catch (error) {
        console.error('获取分类内容失败:', error);
        throw error;
    }
};
//# sourceMappingURL=content.js.map