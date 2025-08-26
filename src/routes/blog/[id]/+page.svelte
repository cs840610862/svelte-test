<script>
    /** @type {import('./$types').PageData} */
    export let data;
    
    import { page } from '$app/stores';
    import { goto } from '$app/navigation';
    
    // 格式化日期
    function formatDate(dateString) {
        return new Date(dateString).toLocaleString('zh-CN');
    }
    
    // 返回博客列表
    function goBack() {
        goto('/blog');
    }
</script>

<svelte:head>
    <title>博客详情 - {data.success ? data.blog?.title : '加载失败'}</title>
    <meta name="description" content={data.success ? data.blog?.body?.substring(0, 150) : '博客详情页面'} />
</svelte:head>

<div class="max-w-4xl mx-auto p-6">
    <!-- 返回按钮 -->
    <button 
        on:click={goBack}
        class="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
        ← 返回博客列表
    </button>
    
    {#if !data.success}
        <!-- 错误状态 -->
        <div class="bg-red-50 border border-red-200 rounded-lg p-6">
            <h1 class="text-2xl font-bold text-red-800 mb-4">加载失败</h1>
            <p class="text-red-600 mb-4">无法加载博客详情：{data.error}</p>
            <p class="text-sm text-gray-600">博客ID: {$page.params.id}</p>
            <p class="text-sm text-gray-600">加载时间: {formatDate(data.loadTime)}</p>
        </div>
    {:else}
        <!-- 博客详情 -->
        <article class="bg-white rounded-lg shadow-lg overflow-hidden">
            <!-- 博客头部 -->
            <header class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
                <h1 class="text-3xl font-bold mb-4">{data.blog.title}</h1>
                <div class="flex items-center space-x-4 text-blue-100">
                    <span>博客ID: {data.blog.id}</span>
                    <span>•</span>
                    <span>作者: {data.author.name}</span>
                    <span>•</span>
                    <span>加载时间: {formatDate(data.loadTime)}</span>
                </div>
            </header>
            
            <!-- 博客内容 -->
            <div class="p-8">
                <div class="prose max-w-none mb-8">
                    <p class="text-lg leading-relaxed text-gray-700">{data.blog.body}</p>
                </div>
                
                <!-- 作者信息 -->
                <div class="bg-gray-50 rounded-lg p-6 mb-8">
                    <h3 class="text-xl font-semibold mb-4">关于作者</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p><strong>姓名:</strong> {data.author.name}</p>
                            <p><strong>用户名:</strong> {data.author.username}</p>
                            <p><strong>邮箱:</strong> {data.author.email}</p>
                            <p><strong>电话:</strong> {data.author.phone}</p>
                        </div>
                        <div>
                            <p><strong>网站:</strong> 
                                <a href="http://{data.author.website}" target="_blank" class="text-blue-600 hover:underline">
                                    {data.author.website}
                                </a>
                            </p>
                            <p><strong>公司:</strong> {data.author.company.name}</p>
                            <p><strong>地址:</strong> {data.author.address.city}, {data.author.address.street}</p>
                        </div>
                    </div>
                </div>
                
                <!-- 评论区 -->
                <div>
                    <h3 class="text-xl font-semibold mb-6">评论 ({data.comments.length})</h3>
                    {#if data.comments.length === 0}
                        <p class="text-gray-500 italic">暂无评论</p>
                    {:else}
                        <div class="space-y-4">
                            {#each data.comments as comment}
                                <div class="bg-white border border-gray-200 rounded-lg p-4">
                                    <div class="flex items-center justify-between mb-2">
                                        <h4 class="font-semibold text-gray-900">{comment.name}</h4>
                                        <span class="text-sm text-gray-500">#{comment.id}</span>
                                    </div>
                                    <p class="text-sm text-gray-600 mb-2">{comment.email}</p>
                                    <p class="text-gray-700">{comment.body}</p>
                                </div>
                            {/each}
                        </div>
                    {/if}
                </div>
            </div>
        </article>
    {/if}
</div>

<style>
    :global(body) {
        background-color: #f8fafc;
    }
</style> 