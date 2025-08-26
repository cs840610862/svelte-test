<script>
    // 接收从服务端传递的数据
    export let data;
    
    // 在客户端也记录时间，用于对比
    import { onMount } from 'svelte';
    let clientTime = '';
    
    onMount(() => {
        clientTime = new Date().toISOString();
    });
</script>

<svelte:head>
    <title>SSR 测试页面</title>
    <meta name="description" content="SvelteKit SSR 服务端渲染示例" />
</svelte:head>

<div class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold text-center mb-8 text-gray-800">
        🚀 SvelteKit SSR 测试页面
    </h1>
    
    <div class="grid gap-6">
        <!-- 渲染时间对比 -->
        <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h2 class="text-2xl font-semibold mb-4 text-blue-800">⏰ 渲染时间对比</h2>
            <div class="grid md:grid-cols-2 gap-4">
                <div class="bg-white p-4 rounded border">
                    <h3 class="font-semibold text-gray-700">服务端渲染时间</h3>
                    <p class="text-sm text-gray-600">{data.serverTime}</p>
                </div>
                <div class="bg-white p-4 rounded border">
                    <h3 class="font-semibold text-gray-700">客户端加载时间</h3>
                    <p class="text-sm text-gray-600">{clientTime || '加载中...'}</p>
                </div>
            </div>
            <p class="text-sm text-blue-600 mt-2">
                💡 服务端渲染的数据在页面加载时就已经存在，无需等待客户端请求
            </p>
        </div>

        <!-- API状态 -->
        <div class="bg-white p-6 rounded-lg border shadow-sm">
            <h2 class="text-2xl font-semibold mb-4 text-gray-800">📡 API 调用状态</h2>
            {#if data.success}
                <div class="flex items-center gap-2 text-green-600">
                    <span class="text-xl">✅</span>
                    <span>API 调用成功</span>
                </div>
            {:else}
                <div class="flex items-center gap-2 text-red-600">
                    <span class="text-xl">❌</span>
                    <span>API 调用失败: {data.error}</span>
                </div>
            {/if}
        </div>

        <!-- 用户数据展示 -->
        {#if data.users.length > 0}
            <div class="bg-white p-6 rounded-lg border shadow-sm">
                <h2 class="text-2xl font-semibold mb-4 text-gray-800">👥 用户数据 (SSR)</h2>
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {#each data.users as user}
                        <div class="p-4 border rounded-lg hover:shadow-md transition-shadow">
                            <h3 class="font-semibold text-lg text-gray-800">{user.name}</h3>
                            <p class="text-gray-600">@{user.username}</p>
                            <p class="text-sm text-gray-500">{user.email}</p>
                            <p class="text-sm text-gray-500">{user.phone}</p>
                            <div class="mt-2">
                                <p class="text-xs text-gray-400">公司: {user.company.name}</p>
                                <p class="text-xs text-gray-400">网站: {user.website}</p>
                            </div>
                        </div>
                    {/each}
                </div>
            </div>
        {/if}

        <!-- 帖子数据展示 -->
        {#if data.posts.length > 0}
            <div class="bg-white p-6 rounded-lg border shadow-sm">
                <h2 class="text-2xl font-semibold mb-4 text-gray-800">📝 最新帖子 (SSR)</h2>
                <div class="space-y-4">
                    {#each data.posts as post}
                        <article class="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                            <h3 class="font-semibold text-lg text-gray-800 mb-2">
                                {post.title}
                            </h3>
                            <p class="text-gray-600 text-sm leading-relaxed">
                                {post.body}
                            </p>
                            <div class="mt-2 flex items-center gap-2 text-xs text-gray-400">
                                <span>ID: {post.id}</span>
                                <span>•</span>
                                <span>用户ID: {post.userId}</span>
                            </div>
                        </article>
                    {/each}
                </div>
            </div>
        {/if}

        <!-- SSR 说明 -->
        <div class="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
            <h2 class="text-2xl font-semibold mb-4 text-purple-800">🔍 SSR 工作原理</h2>
            <div class="space-y-3 text-sm text-gray-700">
                <p>
                    <strong>1. 服务端预渲染:</strong> 在服务器上执行 +page.server.js 中的 load 函数
                </p>
                <p>
                    <strong>2. API 调用:</strong> 服务端直接调用外部 API，获取数据
                </p>
                <p>
                    <strong>3. HTML 生成:</strong> 将数据注入到 Svelte 组件中，生成完整的 HTML
                </p>
                <p>
                    <strong>4. 客户端接收:</strong> 浏览器接收到已包含数据的完整页面
                </p>
                <p>
                    <strong>5. 水合(Hydration):</strong> 客户端 JavaScript 接管页面交互功能
                </p>
            </div>
        </div>

        <!-- 技术特点 -->
        <div class="bg-green-50 p-6 rounded-lg border border-green-200">
            <h2 class="text-2xl font-semibold mb-4 text-green-800">✨ SSR 优势</h2>
            <ul class="space-y-2 text-sm text-gray-700">
                <li class="flex items-start gap-2">
                    <span class="text-green-600 mt-0.5">✓</span>
                    <span><strong>更快的首屏加载:</strong> 用户看到内容更快</span>
                </li>
                <li class="flex items-start gap-2">
                    <span class="text-green-600 mt-0.5">✓</span>
                    <span><strong>更好的 SEO:</strong> 搜索引擎可以直接抓取内容</span>
                </li>
                <li class="flex items-start gap-2">
                    <span class="text-green-600 mt-0.5">✓</span>
                    <span><strong>减少 API 调用:</strong> 避免客户端重复请求</span>
                </li>
                <li class="flex items-start gap-2">
                    <span class="text-green-600 mt-0.5">✓</span>
                    <span><strong>渐进增强:</strong> 即使 JavaScript 禁用也能显示内容</span>
                </li>
            </ul>
        </div>
    </div>
</div>

<style>
    :global(body) {
        background-color: #f8fafc;
    }
</style>
