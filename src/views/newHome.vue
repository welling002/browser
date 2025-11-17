<script setup lang="ts">
import Title from 'ant-design-vue/es/typography/Title';
import { SearchOutlined, ReloadOutlined, FireOutlined, ArrowUpOutlined } from '@ant-design/icons-vue';
import { ref, onMounted, onUnmounted } from 'vue';
const value = ref<string>('');

// 背景图片数组
const backgroundImages = [
    new URL("@/assets/recommend1.jpg", import.meta.url).href,
    new URL("@/assets/recommend2.jpg", import.meta.url).href,
    new URL("@/assets/recommend3.jpg", import.meta.url).href,
    new URL("@/assets/recommend4.jpg", import.meta.url).href,
    new URL("@/assets/recommend5.jpg", import.meta.url).href,
    new URL("@/assets/recommend6.jpg", import.meta.url).href
];

// 当前背景图片索引
const currentBackgroundIndex = ref<number>(0);

// 获取当前背景图片
const currentBackground = ref<string>(backgroundImages[currentBackgroundIndex.value]);

const onSearch = (searchValue: string) => {
    console.log('use value', searchValue);
    console.log('or use this.value', value.value);
};

// 切换背景图片
const changeBackground = () => {
    currentBackgroundIndex.value = (currentBackgroundIndex.value + 1) % backgroundImages.length;
    currentBackground.value = backgroundImages[currentBackgroundIndex.value];
};

// 标签栏数据
const tabs = ['推荐', '关注', '实时热榜', '热门', '国内', '娱乐', '汽车', '房产', '历史', '科技', '财经', '体育'];

// 当前活动标签
const activeTab = ref<string>('推荐');

// 当前活动排行榜标签
const activeRankTab = ref<string>('资讯榜');

// 切换标签
const changeTab = (tab: string) => {
    activeTab.value = tab;
    // 在实际应用中，这里可以添加路由跳转逻辑
    console.log('切换到标签:', tab);
};

// 切换排行榜标签
const changeRankTab = (tab: string) => {
    activeRankTab.value = tab;
    // 在实际应用中，这里可以添加内容切换逻辑
    console.log('切换到排行榜标签:', tab);
};

// 左侧内容数据
const articles = [
    {
        id: 1,
        title: '王爷侧妃祠堂对峙惊人真相',
        image: new URL("@/assets/recommend1.jpg", import.meta.url).href,
        author: '娱乐有年',
        category: '今日精选'
    },
    {
        id: 2,
        title: '勿忘国耻：比南京大屠杀更惨烈的悲剧，日军愣是藏了50年',
        image: new URL("@/assets/recommend2.jpg", import.meta.url).href,
        author: '鱼爱吃驴'
    },
    {
        id: 3,
        title: '微风拂动紫色花海，女孩歪头露出甜美笑容',
        image: new URL("@/assets/recommend3.jpg", import.meta.url).href,
        author: '生活要有营养'
    },
    {
        id: 4,
        title: '向太谈刘亦菲，14岁已满身名牌，张口就要造型师，是富...',
        image: new URL("@/assets/recommend4.jpg", import.meta.url).href,
        author: '娱乐侃'
    },
    {
        id: 5,
        title: '洗澡澡啦玩具车玩具动画片大全汽车玩具儿童玩具',
        image: new URL("@/assets/recommend5.jpg", import.meta.url).href,
        author: '桃子猫玩具'
    },
    {
        id: 6,
        title: '洗澡澡啦玩具车玩具动画片大全汽车玩具儿童玩具',
        image: new URL("@/assets/recommend5.jpg", import.meta.url).href,
        author: '桃子猫玩具'
    },
    {
        id: 7,
        title: '洗澡澡啦玩具车玩具动画片大全汽车玩具儿童玩具',
        image: new URL("@/assets/recommend5.jpg", import.meta.url).href,
        author: '桃子猫玩具'
    },
    {
        id: 8,
        title: '洗澡澡啦玩具车玩具动画片大全汽车玩具儿童玩具',
        image: new URL("@/assets/recommend5.jpg", import.meta.url).href,
        author: '桃子猫玩具'
    },
    {
        id: 9,
        title: '洗澡澡啦玩具车玩具动画片大全汽车玩具儿童玩具',
        image: new URL("@/assets/recommend5.jpg", import.meta.url).href,
        author: '桃子猫玩具'
    }
];

// 排行榜数据
const hotRanks = [
    {
        id: 1,
        title: '汕头兄妹赚近160亿',
        hot: true
    },
    {
        id: 2,
        title: '上海环卫工带新护脸',
        hot: true
    },
    {
        id: 3,
        title: '金鸡奖提名公布'
    },
    {
        id: 4,
        title: '尹悦枕头发花白受审'
    },
    {
        id: 5,
        title: '特朗普又加征关税'
    },
    {
        id: 6,
        title: '跑马作弊酿成黑产'
    },
    {
        id: 7,
        title: '台风天高楼外修空调'
    },
    {
        id: 8,
        title: '要求父母刘晓庆陪餐'
    },
    {
        id: 9,
        title: '刘备演员大学校长'
    },
    {
        id: 10,
        title: '俄方警告北约'
    },
    {
        id: 11,
        title: '冰箱藏女尸体20年'
    },
    {
        id: 12,
        title: '日女市长与下属开房'
    },
    {
        id: 13,
        title: '禁器已丧失语言能力'
    },
    {
        id: 14,
        title: '禁器已丧失语言能力'
    },
    {
        id: 15,
        title: '禁器已丧失语言能力'
    }
    , {
        id: 16,
        title: '禁器已丧失语言能力'
    }
    , {
        id: 17,
        title: '禁器已丧失语言能力'
    }

];

const Img = [
    {
        cover: new URL("@/assets/recommend5.jpg", import.meta.url).href, title: '推荐1'
    },
    {
        cover: new URL("@/assets/recommend6.jpg", import.meta.url).href, title: '推荐2'
    },
    {
        cover: new URL("@/assets/recommend3.jpg", import.meta.url).href, title: '推荐3'
    },
    {
        cover: new URL("@/assets/recommend4.jpg", import.meta.url).href, title: '推荐4'
    },
    {
        cover: new URL("@/assets/recommend5.jpg", import.meta.url).href, title: '推荐1'
    },
    {
        cover: new URL("@/assets/recommend6.jpg", import.meta.url).href, title: '推荐2'
    },
    {
        cover: new URL("@/assets/recommend3.jpg", import.meta.url).href, title: '推荐3'
    },
    {
        cover: new URL("@/assets/recommend4.jpg", import.meta.url).href, title: '推荐4'
    }

]

// 返回顶部相关数据和方法
const showBackToTop = ref(false);

// 监听滚动事件
onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});

// 处理滚动事件
function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const searchContainer = document.querySelector('.search-container');

    if (searchContainer) {
        const searchBoxBottom = searchContainer.getBoundingClientRect().bottom;
        showBackToTop.value = scrollTop > 100 || searchBoxBottom < 0;
    } else {
        // 如果找不到搜索框元素，使用滚动距离作为备用条件
        showBackToTop.value = scrollTop > 100;
    }
}

// 返回顶部函数
function backToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
</script>

<template>
    <!-- 背景层 -->
    <div class="background-layer" :style="{ backgroundImage: `url(${currentBackground})` }"></div>

    <!-- 返回顶部按钮 -->
    <button v-if="showBackToTop" class="back-to-top-button" @click="backToTop" aria-label="返回顶部">
        <ArrowUpOutlined />
    </button>

    <div class="head">
        <a-row>
            <a-col :span="6"></a-col>
            <a-col :span="12" class="search-container">
                <h2>
                    浏览器搜索
                </h2>
            </a-col>
            <a-col :span="6"></a-col>
            <a-col :span="6"></a-col>
            <a-col :span="12">
                <div class="input-container">
                    <input type="text" placeholder="搜索" class="input-search">
                    <div class="search-icon-container">
                        <SearchOutlined class="search-icon" />
                    </div>
                </div>
            </a-col>
            <a-col :span="6"></a-col>
            <a-col :span="7"></a-col>
            <a-col :span="10">
                <div class="image-grid">
                    <div v-for="item in Img" :key="item.title" class="image-item">
                        <a :href="'#' + item.title" class="image-link">
                            <img :src="item.cover" alt="{{ item.title }}" class="image" />
                        </a>
                        <Title :level="4" class="image-title">{{ item.title }}</Title>
                    </div>
                </div>
            </a-col>
            <a-col :span="7"></a-col>
        </a-row>
    </div>
    <div class="content">
        <a-row>
            <a-col :span="4"></a-col>
            <a-col :span="16">
                <div class="content-container">
                    <!-- 标签栏 -->
                    <div class="tabs-container">
                        <div v-for="tab in tabs" :key="tab" class="tab-item" @click="changeTab(tab)">
                            <span :class="{ 'active-tab': activeTab === tab }">
                                {{ tab }}
                            </span>
                        </div>
                    </div>

                    <!-- 主内容区域 -->
                    <div class="main-content">
                        <!-- 左侧内容 -->
                        <div class="left-content">
                            <div v-for="article in articles" :key="article.id" class="article-item">
                                <div class="article-header" v-if="article.category">
                                    <span class="category-tag">{{ article.category }}</span>
                                </div>
                                <div class="article-main">
                                    <h3 class="article-title">{{ article.title }}</h3>
                                    <div class="article-image-container">
                                        <img :src="article.image" alt="{{ article.title }}" class="article-image">
                                    </div>
                                    <div class="article-footer">
                                        <span class="article-author">{{ article.author }}</span>
                                        <button class="follow-button">关注</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 右侧排行榜 -->
                        <div class="right-content">
                            <div class="hot-rank-container">
                                <div class="rank-header">
                                    <h3 class="rank-title">全网热搜榜</h3>
                                    <div class="rank-tabs">
                                        <span class="rank-tab" :class="{ 'active': activeRankTab === '资讯榜' }" @click="changeRankTab('资讯榜')">资讯榜</span>
                                        <span class="rank-tab" :class="{ 'active': activeRankTab === '影视榜' }" @click="changeRankTab('影视榜')">影视榜</span>
                                    </div>
                                </div>
                                <div class="rank-list">
                                    <div v-for="item in hotRanks" :key="item.id" class="rank-item">
                                        <span class="rank-number" :class="{ 'top3': item.id <= 3 }">
                                            {{ item.id }}
                                        </span>
                                        <span class="rank-title">{{ item.title }}</span>
                                        <span v-if="item.hot" class="hot-tag">热</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a-col>
            <a-col :span="4"></a-col>
        </a-row>
    </div>



    <!-- 更换背景按钮 -->
    <button class="change-bg-button" @click="changeBackground">
        <ReloadOutlined />
        <span>更换背景</span>
    </button>
</template>

<style scoped>
body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    overflow-x: hidden;
}

/* 背景层样式 */
.background-layer {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    z-index: -1;
    opacity: 0.3;
    filter: blur(4px);
    transition: background-image 1s ease-in-out;
}

.head {
    padding: 20px;
    margin-top: 50px;
    position: relative;
    z-index: 1;
}

.search-container {
    text-align: center;
    margin-bottom: 10px;
}

.input-container {
    height: 60px;
    width: 100%;
    background-color: rgba(255, 255, 255);
    border-radius: 30px;
    display: flex;
    align-items: center;
}

.input-search {
    height: 50px;
    width: 100%;
    border: none;
    background-color: transparent;
    outline: none;
    padding-left: 30px;
    padding-right: 50px;
    font-size: 16px;
}

.search-icon-container {
    position: absolute;
    right: 20px;
    cursor: pointer;
    color: #999;
    transition: color 0.3s ease;
    font-size: 20px;
}

.search-icon-container:hover {
    color: #1890ff;
}

.image-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin-top: 20px;
}

.image-item {
    text-align: center;
}

.image {
    width: 100%;
    height: auto;
    max-width: 60px;
    border-radius: 4px;
    transition: transform 0.3s ease;
}

.image-link {
    display: inline-block;
    text-decoration: none;
}

.image-link:hover .image {
    transform: scale(1.1);
}

.image-title {
    font-size: 20px;
    font-weight: 350;
}


/* 标签栏样式 */
.tabs-container {
    display: flex;
    gap: 20px;
    padding: 20px 20px 0 20px;
    border-bottom: 1px solid #f0f0f0;
}

.tab-item {
    font-size: 16px;
    color: #666;
    cursor: pointer;
    padding-bottom: 15px;
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;
}

.tab-item:hover {
    color: #333;
}

.tab-item:hover::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #ff4d4f;
    transition: all 0.3s ease;
}

.active-tab {
    color: #ff4d4f;
    font-weight: 500;
}

.active-tab::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #ff4d4f;
}

.hot-tab {
    color: #ff4d4f;
}

/* 主内容区域样式 */
.main-content {
    display: flex;
    padding: 20px;
    gap: 20px;
}

/* 左侧内容样式 */
.left-content {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    height: 700px;
    overflow-y: auto;
}

.article-item {
    background-color: #fff;
    border-radius: 8px;
    padding: 16px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
}

.article-main {
    display: flex;
    flex-direction: column;
    flex: 1;
}

.article-header {
    margin-bottom: 8px;
}

.category-tag {
    background-color: #fff2f0;
    color: #ff4d4f;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
    display: inline-block;
}

.article-title {
    font-size: 16px;
    font-weight: 500;
    color: #333;
    margin-bottom: 10px;
    line-height: 1.4;
    flex: 1;
}

.article-image-container {
    margin-bottom: 10px;
    height: 180px;
    overflow: hidden;
    border-radius: 4px;
    position: relative;
    transition: box-shadow 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.article-image-container:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.article-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 4px;
    transition: transform 0.3s ease;
}

.article-image:hover {
    transform: scale(1.05);
}

.article-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.article-author {
    font-size: 14px;
    color: #999;
}

.follow-button {
    background-color: #fff;
    border: 1px solid #d9d9d9;
    color: #666;
    padding: 4px 12px;
    border-radius: 16px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.follow-button:hover {
    border-color: #1890ff;
    color: #1890ff;
}

/* 右侧排行榜样式 */
.right-content {
    width: 300px;
}

.hot-rank-container {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    height: 700px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.rank-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #f0f0f0;
    flex-shrink: 0;
}

.rank-title {
    font-size: 18px;
    font-weight: 500;
    margin: 0;
}

.rank-tabs {
    display: flex;
    gap: 16px;
}

.rank-tab {
    font-size: 14px;
    color: #999;
    cursor: pointer;
    transition: color 0.3s ease;
}

.rank-tab:hover {
    color: #1890ff;
}

.rank-tab.active {
    color: #1890ff;
    font-weight: 500;
}

.rank-list {
    padding: 8px 0;
    overflow-y: auto;
    flex: 1;
}

/* 自定义滚动条样式 */
.rank-list::-webkit-scrollbar {
    width: 4px;
}

.rank-list::-webkit-scrollbar-track {
    background: #f1f1f1;
}

.rank-list::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 2px;
}

.rank-list::-webkit-scrollbar-thumb:hover {
    background: #999;
}

.rank-item {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    position: relative;
}

.rank-item:hover {
    background-color: #f5f5f5;
}

.rank-number {
    font-size: 16px;
    font-weight: 500;
    color: #999;
    margin-right: 12px;
    width: 24px;
    text-align: center;
}

.rank-number.top3 {
    color: #ff4d4f;
}

.rank-item .rank-title {
    flex: 1;
    font-size: 14px;
    font-weight: normal;
    color: #333;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.hot-tag {
    background-color: #ff4d4f;
    color: #fff;
    font-size: 12px;
    padding: 2px 4px;
    border-radius: 2px;
    margin-left: 8px;
}

/* 返回顶部按钮样式 */
.back-to-top-button {
    position: fixed;
    bottom: 80px;
    right: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 45px;
    height: 45px;
    background-color: rgba(255, 255, 255, 0.8);
    border: 1px solid #d9d9d9;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 16px;
    color: #333;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 1000;
}

.back-to-top-button:hover {
    background-color: #fff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
}

.back-to-top-button:active {
    transform: translateY(0);
}

/* 更换背景按钮样式 */
.change-bg-button {
    position: fixed;
    bottom: 20px;
    right: 20px;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 10px 15px;
    background-color: rgba(255, 255, 255, 0.8);
    border: 1px solid #d9d9d9;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 14px;
    color: #333;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.change-bg-button:hover {
    background-color: #fff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
}

.change-bg-button:active {
    transform: translateY(0);
}

.content-container {
    width: 100%;
    background-color: rgba(255, 255, 255);
    border-radius: 30px;
    display: flex;
    flex-direction: column;
    min-height: 800px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>
