import service from './axios';
/**
 * 获取背景图片
 * @returns Promise<BackgroundResponse>
 */
export const getBackgroundImages = async () => {
    try {
        const response = await service.get('/system/background');
        return response.data;
    }
    catch (error) {
        console.error('获取背景图片失败:', error);
        throw error;
    }
};
//# sourceMappingURL=system.js.map