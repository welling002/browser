import service from './axios';
/**
 * 搜索内容
 * @param keyword 搜索关键词
 * @param type 搜索类型
 * @param page 页码
 * @param pageSize 每页数量
 * @returns Promise<SearchResponse>
 */
export const searchContent = async (keyword, type = 'all', page = 1, pageSize = 10) => {
    try {
        const response = await service.get('/search', {
            params: {
                keyword,
                type,
                page,
                pageSize
            }
        });
        return response.data;
    }
    catch (error) {
        console.error('搜索内容失败:', error);
        throw error;
    }
};
//# sourceMappingURL=search.js.map