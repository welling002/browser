import service from './axios';
import type { ApiResponse } from './axios';

// 内容相关接口
export interface ArticleItem {
  id: number;
  title: string;
  image: string;
  author: string;
  category: string;
  publishTime?: string;
  viewCount?: number;
  likeCount?: number;
}

export interface ContentData {
  list: ArticleItem[];
  total: number;
  page: number;
  pageSize: number;
}

export type ContentResponse = ApiResponse<ContentData>;

/**
 * 获取推荐内容
 * @param page 页码
 * @param pageSize 每页数量
 * @returns Promise<ContentResponse>
 */
export const getRecommendContent = async (page: number = 1, pageSize: number = 10): Promise<ContentResponse> => {
  try {
    const response = await service.get('/content/recommend', {
      params: {
        page,
        pageSize
      }
    });
    return response.data as ContentResponse;
  } catch (error) {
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
export const getCategoryContent = async (
  category: string,
  page: number = 1,
  pageSize: number = 10
): Promise<ContentResponse> => {
  try {
    const response = await service.get(`/content/category/${category}`, {
      params: {
        page,
        pageSize
      }
    });
    return response.data as ContentResponse;
  } catch (error) {
    console.error('获取分类内容失败:', error);
    throw error;
  }
};