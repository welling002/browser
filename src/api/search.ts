import service from './axios';
import type { ApiResponse } from './axios';

// 搜索相关接口
export interface SearchResultItem {
  id: number;
  title: string;
  image: string;
  author: string;
  category: string;
  type: 'article' | 'video' | string;
}

export interface SearchData {
  list: SearchResultItem[];
  total: number;
  page: number;
  pageSize: number;
}

export type SearchResponse = ApiResponse<SearchData>;

/**
 * 搜索内容
 * @param keyword 搜索关键词
 * @param type 搜索类型
 * @param page 页码
 * @param pageSize 每页数量
 * @returns Promise<SearchResponse>
 */
export const searchContent = async (
  keyword: string,
  type: string = 'all',
  page: number = 1,
  pageSize: number = 10
): Promise<SearchResponse> => {
  try {
    const response = await service.get('/search', {
      params: {
        keyword,
        type,
        page,
        pageSize
      }
    });
    return response.data as SearchResponse;
  } catch (error) {
    console.error('搜索内容失败:', error);
    throw error;
  }
};