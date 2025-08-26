// 博客列表页服务端数据加载
export async function load({ fetch }) {
    console.log('-------------- 博客列表页 load');
    
    try {
        // 获取博客列表
        const blogsResponse = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
        const blogs = await blogsResponse.json();
        
        // 获取用户列表（用于显示作者信息）
        const usersResponse = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await usersResponse.json();
        
        // 创建用户映射
        const userMap = {};
        users.forEach(user => {
            userMap[user.id] = user;
        });
        
        // 获取加载时间
        const loadTime = new Date().toISOString();
        
        return {
            blogs,
            userMap,
            loadTime,
            success: true
        };
    } catch (error) {
        console.error('获取博客列表失败:', error);
        
        return {
            blogs: [],
            userMap: {},
            loadTime: new Date().toISOString(),
            success: false,
            error: error.message
        };
    }
} 