// 设备检测函数
function detectDevice(userAgent) {
    const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i;
    return mobileRegex.test(userAgent) ? 'mobile' : 'desktop';
}

export async function load({ request }) {
    // 获取User-Agent
    const userAgent = request.headers.get('user-agent') || '';
    
    // 检测设备类型
    const deviceType = detectDevice(userAgent);
    
    return {
        deviceType,
        // 可以根据设备类型返回不同的数据
        templateData: {
            title: deviceType === 'mobile' ? '移动端首页' : 'PC端首页',
            layout: deviceType === 'mobile' ? 'mobile' : 'desktop'
        }
    };
} 