<script>
    let { data } = $props();
</script>

<div class="mobile-container">
    <div class="mobile-header">
        <h1 class="mobile-title">SvelteKit 移动端</h1>
    </div>
    
    <div class="mobile-content">
        <div class="mobile-grid">
            <!-- 移动端卡片列表 -->
            <a href="/bits-ui" class="mobile-card">
                <div class="mobile-card-icon">B</div>
                <div class="mobile-card-content">
                    <h3>Bits UI</h3>
                    <p>无样式组件库</p>
                </div>
            </a>
            
            <a href="/skeleton-ui" class="mobile-card">
                <div class="mobile-card-icon">S</div>
                <div class="mobile-card-content">
                    <h3>Skeleton UI</h3>
                    <p>设计系统工具包</p>
                </div>
            </a>
            
            <a href="/demo" class="mobile-card">
                <div class="mobile-card-icon">D</div>
                <div class="mobile-card-content">
                    <h3>演示页面</h3>
                    <p>查看示例和教程</p>
                </div>
            </a>
        </div>
    </div>
</div>

<style>
    .mobile-container {
        padding: 16px;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    }
    
    .mobile-header {
        text-align: center;
        margin-bottom: 24px;
    }
    
    .mobile-title {
        font-size: 24px;
        font-weight: bold;
        color: #1f2937;
        margin: 0;
    }
    
    .mobile-grid {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
    
    .mobile-card {
        display: flex;
        align-items: center;
        padding: 16px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        text-decoration: none;
        color: inherit;
        border: 1px solid #e5e7eb;
    }
    
    .mobile-card:active {
        transform: scale(0.98);
        background: #f9fafb;
    }
    
    .mobile-card-icon {
        width: 40px;
        height: 40px;
        border-radius: 8px;
        background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        margin-right: 16px;
    }
    
    .mobile-card-content h3 {
        margin: 0 0 4px 0;
        font-size: 16px;
        font-weight: 600;
    }
    
    .mobile-card-content p {
        margin: 0;
        font-size: 14px;
        color: #6b7280;
    }
</style> 