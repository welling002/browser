import service from './axios';
import type { ApiResponse } from './axios';

// 系统相关接口
export interface BackgroundData {
  images: string[];
}

export type BackgroundResponse = ApiResponse<BackgroundData>;

/**
 * 获取背景图片
 * @returns Promise<BackgroundResponse>
 */
export const getBackgroundImages = async (): Promise<BackgroundResponse> => {
  try {
    const response = await service.get('/system/background');
    return response.data as BackgroundResponse;
  } catch (error) {
    console.error('获取背景图片失败:', error);
    throw error;
  }
};