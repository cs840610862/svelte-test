// 博客详情页服务端数据加载
export async function load({ params, fetch }) {
    console.log('-------------- 博客详情页 load, ID value:', params.id);
    
    try {
        // 使用URL参数中的id获取博客详情
        const blogResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
        
        if (!blogResponse.ok) {
            throw new Error(`HTTP ${blogResponse.status}: 博客不存在`);
        }
        
        const blog = await blogResponse.json();
        
        // 获取博客的评论
        const commentsResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`);
        const comments = await commentsResponse.json();
        
        // 获取作者信息
        const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${blog.userId}`);
        const author = await userResponse.json();
        
        // 获取加载时间
        const loadTime = new Date().toISOString();
        
        return {
            blog,
            comments,
            author,
            loadTime,
            success: true
        };
    } catch (error) {
        console.error('获取博客详情失败:', error);
        
        return {
            blog: null,
            comments: [],
            author: null,
            loadTime: new Date().toISOString(),
            success: false,
            error: error.message
        };
    }
} 