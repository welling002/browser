import axios from 'axios';

// 创建axios实例
const service = axios.create({
  baseURL: '/api', // api的base_url
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
});

// 自定义API响应类型
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么，比如添加token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    // 对请求错误做些什么
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    const res = response.data;
    
    // 如果返回的code不是200，则视为错误
    if (res.code !== 200) {
      console.error('API错误:', res.message);
      return Promise.reject(new Error(res.message || 'Error'));
    } else {
      return response;
    }
  },
  (error) => {
    // 对响应错误做点什么
    console.error('响应错误:', error);
    return Promise.reject(error);
  }
);

export default service;