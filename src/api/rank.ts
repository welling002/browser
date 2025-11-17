import service from './axios';
import type { ApiResponse } from './axios';

// 排行榜相关接口
export interface RankItem {
  id: number;
  title: string;
  hot?: boolean;
  change?: number;
  hotValue?: number;
}

export interface RankData {
  list: RankItem[];
}

export type RankResponse = ApiResponse<RankData>;

/**
 * 获取排行榜数据
 * @param type 排行榜类型
 * @param limit 返回数量
 * @returns Promise<RankResponse>
 */
export const getRankData = async (
  type: string,
  limit: number = 15
): Promise<RankResponse> => {
  try {
    const response = await service.get(`/rank/${type}`, {
      params: {
        limit
      }
    });
    return response.data as RankResponse;
  } catch (error) {
    console.error('获取排行榜数据失败:', error);
    throw error;
  }
};