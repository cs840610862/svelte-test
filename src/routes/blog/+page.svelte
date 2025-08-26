<script>
    /** @type {import('./$types').PageData} */
    export let data;
    
    import { goto } from '$app/navigation';
    
    // 格式化日期
    function formatDate(dateString) {
        return new Date(dateString).toLocaleString('zh-CN');
    }
    
    // 跳转到博客详情页
    function viewBlog(id) {
        // goto(`/blog/${id}`);
        window.location.href = `/blog/${id}`;
    }
    
    // 截取博客摘要
    function getExcerpt(body, maxLength = 100) {
        return body.length > maxLength ? body.substring(0, maxLength) + '...' : body;
    }
</script>

<svelte:head>
    <title>博客列表</title>
    <meta name="description" content="浏览所有博客文章" />
</svelte:head>

<div class="max-w-6xl mx-auto p-6">
    <header class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">博客列表</h1>
        <p class="text-gray-600">点击任意博客查看详情</p>
        {#if data.success}
            <p class="text-sm text-gray-500 mt-2">加载时间: {formatDate(data.loadTime)}</p>
        {/if}
    </header>
    
    {#if !data.success}
        <!-- 错误状态 -->
        <div class="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 class="text-xl font-bold text-red-800 mb-4">加载失败</h2>
            <p class="text-red-600">无法加载博客列表：{data.error}</p>
        </div>
    {:else if data.blogs.length === 0}
        <!-- 空状态 -->
        <div class="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <p class="text-gray-500 text-lg">暂无博客文章</p>
        </div>
    {:else}
        <!-- 博客列表 -->
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {#each data.blogs as blog}
                {@const author = data.userMap[blog.userId]}
                <article class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                    <div class="p-6" on:click={() => viewBlog(blog.id)} on:keydown={(e) => e.key === 'Enter' && viewBlog(blog.id)} role="button" tabindex="0">
                        <!-- 博客标题 -->
                        <h2 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                            {blog.title}
                        </h2>
                        
                        <!-- 博客摘要 -->
                        <p class="text-gray-600 mb-4 line-clamp-3">
                            {getExcerpt(blog.body)}
                        </p>
                        
                        <!-- 作者和ID信息 -->
                        <div class="flex items-center justify-between text-sm text-gray-500">
                            <div class="flex items-center space-x-2">
                                <span class="font-medium">{author?.name || '未知作者'}</span>
                                <span>•</span>
                                <span>ID: {blog.id}</span>
                            </div>
                            <button 
                                class="text-blue-600 hover:text-blue-800 font-medium"
                                on:click|stopPropagation={() => viewBlog(blog.id)}
                            >
                                查看详情 →
                            </button>
                        </div>
                    </div>
                </article>
            {/each}
        </div>
        
        <!-- 示例链接 -->
        <div class="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-blue-900 mb-4">快速测试链接</h3>
            <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                {#each [1, 2, 3, 4, 5] as id}
                    <button 
                        on:click={() => viewBlog(id)}
                        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center"
                    >
                        博客 {id}
                    </button>
                {/each}
            </div>
        </div>
    {/if}
</div>

<style>
    :global(body) {
        background-color: #f8fafc;
    }
    
    .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    
    .line-clamp-3 {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
</style> 