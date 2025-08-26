// SSR 服务端数据加载
export async function load({ fetch }) {
    console.log('-------------- load');
    try {
        // 模拟调用外部API获取用户数据
        const usersResponse = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await usersResponse.json();

        // 模拟调用另一个API获取帖子数据
        const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        const posts = await postsResponse.json();

        // 获取当前时间（服务端渲染时间）
        const serverTime = new Date().toISOString();

        return {
            users: users.slice(0, 5), // 只取前5个用户
            posts,
            serverTime,
            success: true
        };
    } catch (error) {
        console.error('API 调用失败:', error);
        
        return {
            users: [],
            posts: [],
            serverTime: new Date().toISOString(),
            success: false,
            error: error.message
        };
    }
} 