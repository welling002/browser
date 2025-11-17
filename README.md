# Browser Vue 前端项目

## 项目简介

这是一个基于 Vue 3 和 TypeScript 的浏览器前端项目，提供了内容推荐、搜索、排行榜等功能。

## 项目技术栈

- Vue 3
- TypeScript
- Ant Design Vue
- Vue Router

## 后端接口文档

### 1. 内容相关接口

#### 1.1 获取推荐内容

- **URL**: `/api/content/recommend`
- **Method**: `GET`
- **Parameters**:
  - `page` (optional): 页码，默认为 1
  - `pageSize` (optional): 每页数量，默认为 10
- **Response**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "文章标题",
        "image": "文章图片URL",
        "author": "作者名称",
        "category": "文章分类",
        "publishTime": "发布时间",
        "viewCount": 1000,
        "likeCount": 50
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

#### 1.2 获取分类内容

- **URL**: `/api/content/category/:category`
- **Method**: `GET`
- **Parameters**:
  - `category`: 分类名称（如：推荐、关注、实时热榜、热门等）
  - `page` (optional): 页码，默认为 1
  - `pageSize` (optional): 每页数量，默认为 10
- **Response**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "文章标题",
        "image": "文章图片URL",
        "author": "作者名称",
        "category": "文章分类",
        "publishTime": "发布时间",
        "viewCount": 1000,
        "likeCount": 50
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 10
  }
}
```

### 2. 搜索相关接口

#### 2.1 搜索内容

- **URL**: `/api/search`
- **Method**: `GET`
- **Parameters**:
  - `keyword`: 搜索关键词
  - `type` (optional): 搜索类型（all、article、video 等），默认为 all
  - `page` (optional): 页码，默认为 1
  - `pageSize` (optional): 每页数量，默认为 10
- **Response**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "搜索结果标题",
        "image": "图片URL",
        "author": "作者名称",
        "category": "分类",
        "type": "article/video"
      }
    ],
    "total": 50,
    "page": 1,
    "pageSize": 10
  }
}
```

### 3. 排行榜相关接口

#### 3.1 获取排行榜数据

- **URL**: `/api/rank/:type`
- **Method**: `GET`
- **Parameters**:
  - `type`: 排行榜类型（资讯榜、影视榜等）
  - `limit` (optional): 返回数量，默认为 15
- **Response**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "排行榜项标题",
        "hot": true, // 是否热门
        "change": 0, // 排名变化，正数上升，负数下降，0不变
        "hotValue": 10000 // 热度值
      }
    ]
  }
}
```

### 4. 用户相关接口

#### 4.1 关注作者

- **URL**: `/api/user/follow`
- **Method**: `POST`
- **Parameters**:
  - `authorId`: 作者 ID
- **Response**:

```json
{
  "code": 200,
  "message": "关注成功",
  "data": {
    "followed": true
  }
}
```

#### 4.2 取消关注

- **URL**: `/api/user/unfollow`
- **Method**: `POST`
- **Parameters**:
  - `authorId`: 作者 ID
- **Response**:

```json
{
  "code": 200,
  "message": "取消关注成功",
  "data": {
    "followed": false
  }
}
```

### 5. 系统相关接口

#### 5.1 获取背景图片

- **URL**: `/api/system/background`
- **Method**: `GET`
- **Parameters**: 无
- **Response**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "images": ["背景图片URL1", "背景图片URL2", "背景图片URL3"]
  }
}
```

## 项目结构

```
src/
├── api/           # API接口定义
├── assets/        # 静态资源
├── components/    # 公共组件
├── router/        # 路由配置
├── utils/         # 工具函数
├── views/         # 页面视图
│   └── newHome.vue # 首页
├── App.vue        # 根组件
└── main.ts        # 入口文件
```

## 开发说明

1. 安装依赖：`npm install`
2. 开发模式运行：`npm run serve`
3. 构建生产版本：`npm run build`
