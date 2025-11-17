import service from './axios';
/**
 * 获取排行榜数据
 * @param type 排行榜类型
 * @param limit 返回数量
 * @returns Promise<RankResponse>
 */
export const getRankData = async (type, limit = 15) => {
    try {
        const response = await service.get(`/rank/${type}`, {
            params: {
                limit
            }
        });
        return response.data;
    }
    catch (error) {
        console.error('获取排行榜数据失败:', error);
        throw error;
    }
};
//# sourceMappingURL=rank.js.map