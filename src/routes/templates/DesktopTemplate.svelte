<script>
    let { data } = $props();
</script>

<div class="container mx-auto p-8 max-w-4xl">
    <h1 class="text-5xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        SvelteKit 组件库示例 - pc
    </h1>
    
    <p class="text-xl text-gray-600 text-center mb-12">
        探索各种现代化的 Svelte 组件库，提升您的开发体验
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- PC端的完整卡片布局 -->
        <a href="/bits-ui" class="card group block p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
            <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    B
                </div>
                <h2 class="text-2xl font-bold ml-3 group-hover:text-blue-600 transition-colors">Bits UI</h2>
            </div>
            <p class="text-gray-600 mb-4">
                无样式、可访问的 Svelte 组件库，提供构建高质量用户界面的基础组件。
            </p>
            <div class="flex flex-wrap gap-2">
                <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">无样式</span>
                <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">可访问性</span>
                <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">TypeScript</span>
            </div>
        </a>

        <!-- 其他卡片... -->
        <a href="/skeleton-ui" class="card group block p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200">
            <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    S
                </div>
                <h2 class="text-2xl font-bold ml-3 group-hover:text-purple-600 transition-colors">Skeleton UI</h2>
            </div>
            <p class="text-gray-600 mb-4">
                现代化的 Svelte UI 工具包，提供完整的设计系统和丰富的组件集合。
            </p>
            <div class="flex flex-wrap gap-2">
                <span class="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">设计系统</span>
                <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">主题化</span>
                <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">响应式</span>
            </div>
        </a>

        <a href="/demo" class="card group block p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200">
            <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    D
                </div>
                <h2 class="text-2xl font-bold ml-3 group-hover:text-green-600 transition-colors">演示页面</h2>
            </div>
            <p class="text-gray-600 mb-4">
                查看各种实用的演示和示例，了解如何在实际项目中使用这些组件库。
            </p>
            <div class="flex flex-wrap gap-2">
                <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">示例</span>
                <span class="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">最佳实践</span>
                <span class="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">教程</span>
            </div>
        </a>
    </div>

    <div class="mt-16 text-center">
        <h3 class="text-2xl font-bold mb-4">开始使用</h3>
        <p class="text-gray-600 mb-6">
            选择一个组件库开始探索，每个页面都包含了详细的使用示例和交互演示。
        </p>
        <div class="flex justify-center space-x-4">
            <a href="https://svelte.dev/docs/kit" 
               class="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                📚 SvelteKit 文档
            </a>
            <a href="https://www.bits-ui.com/" 
               class="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                🔗 Bits UI 官网
            </a>
        </div>
    </div>
</div>

<style>
    .container {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    .card {
        transition: transform 0.2s, box-shadow 0.2s;
    }
    
    .card:hover {
        transform: translateY(-4px);
    }
</style> 