<script>
	// Modal 控制状态
	let showInfoModal = false;
	let showConfirmModal = false;
	let showFormModal = false;
	let userName = '';
	let userEmail = '';

	// 按钮点击事件处理函数
	function handleClick() {
		alert('Skeleton UI 按钮被点击了！');
	}

	// 简单的提示函数（替代 Toast）
	function showToast(type = 'default') {
		let message = '这是一个示例消息！';
		
		switch (type) {
			case 'success':
				message = '✅ 操作成功完成！';
				break;
			case 'warning':
				message = '⚠️ 这是一个警告消息！';
				break;
			case 'error':
				message = '❌ 发生了一个错误！';
				break;
			default:
				message = 'ℹ️ 这是一个默认消息！';
		}
		
		alert(message);
	}

	// Modal 控制函数
	function openInfoModal() {
		showInfoModal = true;
	}

	function closeInfoModal() {
		showInfoModal = false;
	}

	function openConfirmModal() {
		showConfirmModal = true;
	}

	function closeConfirmModal() {
		showConfirmModal = false;
	}

	function openFormModal() {
		showFormModal = true;
	}

	function closeFormModal() {
		showFormModal = false;
		// 重置表单
		userName = '';
		userEmail = '';
	}

	function handleConfirm() {
		showToast('success');
		closeConfirmModal();
	}

	function handleFormSubmit() {
		if (userName.trim() && userEmail.trim()) {
			showToast('success');
			closeFormModal();
		} else {
			showToast('error');
		}
	}

	// 简单的模态框函数（保留用于对比）
	function showModal() {
		const result = confirm('你确定要执行这个操作吗？');
		if (result) {
			showToast('success');
		}
	}

	function showPromptModal() {
		const result = prompt('请输入你的名字：');
		if (result && result.trim()) {
			showToast('success');
		}
	}

	// Tags 数据
	let tags = ['SvelteKit', 'Skeleton UI', 'Tailwind CSS', 'JavaScript', 'TypeScript'];
	
	function removeTag(index) {
		tags = tags.filter((_, i) => i !== index);
	}

	function addTag() {
		const newTag = prompt('输入新标签:');
		if (newTag && newTag.trim()) {
			tags = [...tags, newTag.trim()];
		}
	}
</script>

<div class="container mx-auto p-8 space-y-12">
	<h1 class="h1 mb-8">Skeleton UI 组件演示</h1>
	
	<!-- 按钮演示 -->
	<section>
		<h2 class="h2 mb-6">按钮组件 (Buttons)</h2>
		<div class="space-y-4">
			<!-- 基础按钮 -->
			<div class="space-x-4">
				<button class="btn preset-filled">默认按钮</button>
				<button class="btn preset-filled-primary-500">主要按钮</button>
				<button class="btn preset-filled-secondary-500">次要按钮</button>
				<button class="btn preset-filled-tertiary-500">第三按钮</button>
			</div>
			
			<!-- 轮廓按钮 -->
			<div class="space-x-4">
				<button class="btn preset-ghost-primary-500">幽灵按钮</button>
				<button class="btn preset-ghost-secondary-500">幽灵次要</button>
				<button class="btn preset-ghost-tertiary-500">幽灵第三</button>
			</div>
			
			<!-- 带点击事件的按钮 -->
			<div class="space-x-4">
				<button class="btn preset-filled-primary-500" onclick={handleClick}>
					点击我
				</button>
				<button class="btn preset-filled-warning-500">警告按钮</button>
				<button class="btn preset-filled-error-500">错误按钮</button>
				<button class="btn preset-filled-success-500">成功按钮</button>
			</div>
			
			<!-- 不同尺寸的按钮 -->
			<div class="space-x-4 items-center flex">
				<button class="btn preset-filled-primary-500 btn-sm">小按钮</button>
				<button class="btn preset-filled-primary-500">默认尺寸</button>
				<button class="btn preset-filled-primary-500 btn-lg">大按钮</button>
			</div>
			
			<!-- 禁用状态 -->
			<div class="space-x-4">
				<button class="btn preset-filled-primary-500" disabled>禁用按钮</button>
				<button class="btn preset-ghost-primary-500" disabled>禁用幽灵</button>
			</div>
		</div>
	</section>

	<!-- Accordion 演示 -->
	<section>
		<h2 class="h2 mb-6">手风琴组件 (Accordion)</h2>
		<div class="space-y-2">
			<details class="accordion">
				<summary class="accordion-summary">
					<div class="accordion-label">什么是 SvelteKit？</div>
					<div class="accordion-control">▼</div>
				</summary>
				<div class="accordion-content">
					<p class="p">
						SvelteKit 是一个用于构建 Web 应用程序的框架，它基于 Svelte 构建。它提供了路由、服务器端渲染、静态站点生成等功能，让开发者能够快速构建现代化的 Web 应用。
					</p>
				</div>
			</details>

			<details class="accordion">
				<summary class="accordion-summary">
					<div class="accordion-label">Skeleton UI 的特点</div>
					<div class="accordion-control">▼</div>
				</summary>
				<div class="accordion-content">
					<p class="p">
						Skeleton UI 是一个功能强大的 UI 组件库，专为 Svelte 和 SvelteKit 设计。它提供了丰富的组件、主题系统、响应式设计支持，并且与 Tailwind CSS 完美集成。
					</p>
				</div>
			</details>

			<details class="accordion">
				<summary class="accordion-summary">
					<div class="accordion-label">如何安装和配置？</div>
					<div class="accordion-control">▼</div>
				</summary>
				<div class="accordion-content">
					<div class="space-y-2">
						<p class="p">通过以下命令安装 Skeleton UI：</p>
						<pre class="pre"><code>npm install @skeletonlabs/skeleton @skeletonlabs/skeleton-svelte</code></pre>
						<p class="p">然后在你的项目中配置主题和样式。</p>
					</div>
				</div>
			</details>
		</div>
	</section>

	<!-- Tags 演示 -->
	<section>
		<h2 class="h2 mb-6">标签组件 (Tags)</h2>
		<div class="space-y-4">
			<div class="space-y-2">
				<h3 class="h3">技术标签</h3>
				<div class="flex flex-wrap gap-2">
					{#each tags as tag, index}
						<span class="chip preset-filled-primary-500">
							{tag}
							<button 
								class="ml-1 text-sm hover:text-error-500" 
								onclick={() => removeTag(index)}
								aria-label="删除标签"
							>
								✕
							</button>
						</span>
					{/each}
					<button class="chip preset-ghost-primary-500" onclick={addTag}>
						+ 添加标签
					</button>
				</div>
			</div>

			<div class="space-y-2">
				<h3 class="h3">不同颜色的标签</h3>
				<div class="flex flex-wrap gap-2">
					<span class="chip preset-filled-primary-500">主要</span>
					<span class="chip preset-filled-secondary-500">次要</span>
					<span class="chip preset-filled-tertiary-500">第三</span>
					<span class="chip preset-filled-success-500">成功</span>
					<span class="chip preset-filled-warning-500">警告</span>
					<span class="chip preset-filled-error-500">错误</span>
				</div>
			</div>

			<div class="space-y-2">
				<h3 class="h3">轮廓标签</h3>
				<div class="flex flex-wrap gap-2">
					<span class="chip preset-ghost-primary-500">轮廓主要</span>
					<span class="chip preset-ghost-secondary-500">轮廓次要</span>
					<span class="chip preset-ghost-success-500">轮廓成功</span>
					<span class="chip preset-ghost-warning-500">轮廓警告</span>
				</div>
			</div>
		</div>
	</section>

	<!-- 卡片演示 -->
	<section>
		<h2 class="h2 mb-6">卡片组件 (Cards)</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			<div class="card preset-filled-primary-500 p-6">
				<h3 class="h3 mb-3">主要卡片</h3>
				<p class="p">这是一个使用主要颜色的卡片示例。</p>
				<div class="mt-4">
					<button class="btn preset-ghost-surface-500">了解更多</button>
				</div>
			</div>
			
			<div class="card preset-filled-secondary-500 p-6">
				<h3 class="h3 mb-3">次要卡片</h3>
				<p class="p">这是一个使用次要颜色的卡片示例。</p>
				<div class="mt-4">
					<button class="btn preset-ghost-surface-500">了解更多</button>
				</div>
			</div>
			
			<div class="card preset-tonal-tertiary-500 p-6">
				<h3 class="h3 mb-3">第三卡片</h3>
				<p class="p">这是一个使用第三色调的卡片示例。</p>
				<div class="mt-4">
					<button class="btn preset-filled-tertiary-500">了解更多</button>
				</div>
			</div>
		</div>
	</section>

	<!-- 提示演示 -->
	<section>
		<h2 class="h2 mb-6">提示消息演示 (Toast Demo)</h2>
		<div class="space-y-4">
			<div class="space-x-4">
				<button class="btn preset-filled" onclick={() => showToast()}>
					默认提示
				</button>
				<button class="btn preset-filled-success-500" onclick={() => showToast('success')}>
					成功提示
				</button>
				<button class="btn preset-filled-warning-500" onclick={() => showToast('warning')}>
					警告提示
				</button>
				<button class="btn preset-filled-error-500" onclick={() => showToast('error')}>
					错误提示
				</button>
			</div>
			<p class="text-sm text-gray-500">点击按钮查看不同类型的提示消息（使用原生 alert 演示）</p>
		</div>
	</section>

	<!-- 模态框演示 -->
	<section>
		<h2 class="h2 mb-6">模态框演示 (Modal Demo)</h2>
		<div class="space-y-6">
			<!-- Skeleton UI Modal 按钮 -->
			<div>
				<h3 class="h3 mb-4">Skeleton UI Modal</h3>
				<div class="space-x-4">
					<button class="btn preset-filled-primary-500" onclick={openInfoModal}>
						信息弹窗
					</button>
					<button class="btn preset-filled-warning-500" onclick={openConfirmModal}>
						确认弹窗
					</button>
					<button class="btn preset-filled-secondary-500" onclick={openFormModal}>
						表单弹窗
					</button>
				</div>
				<p class="text-sm text-gray-500 mt-2">点击按钮打开不同类型的 Skeleton UI Modal 弹窗</p>
			</div>

			<!-- 原生对话框（对比用） -->
			<div>
				<h3 class="h3 mb-4">原生对话框（对比）</h3>
				<div class="space-x-4">
					<button class="btn preset-ghost-primary-500" onclick={showModal}>
						原生确认框
					</button>
					<button class="btn preset-ghost-secondary-500" onclick={showPromptModal}>
						原生输入框
					</button>
				</div>
				<p class="text-sm text-gray-500 mt-2">点击按钮打开原生 confirm/prompt 对话框</p>
			</div>
		</div>
	</section>

	<!-- 综合示例 -->
	<section>
		<h2 class="h2 mb-6">综合示例</h2>
		<div class="card preset-tonal-surface-500 p-6 space-y-4">
			<h3 class="h3">用户操作面板</h3>
			<p class="p">这是一个综合示例，展示了多个组件的组合使用。</p>
			
			<div class="space-x-4">
				<button class="btn preset-filled-primary-500" onclick={() => showToast('success')}>
					保存设置
				</button>
				<button class="btn preset-filled-warning-500" onclick={showModal}>
					重置设置
				</button>
				<button class="btn preset-ghost-primary-500" onclick={addTag}>
					添加技能标签
				</button>
			</div>

			<details class="accordion">
				<summary class="accordion-summary">
					<div class="accordion-label">高级设置</div>
					<div class="accordion-control">▼</div>
				</summary>
				<div class="accordion-content space-y-2">
					<p class="p">这里可以放置一些高级配置选项。</p>
					<div class="flex flex-wrap gap-2">
						<span class="chip preset-filled-tertiary-500">开发模式</span>
						<span class="chip preset-filled-warning-500">调试日志</span>
						<span class="chip preset-ghost-primary-500">性能监控</span>
					</div>
				</div>
			</details>
		</div>
	</section>
	
	<!-- 表单组件演示 -->
	<section>
		<h2 class="h2 mb-6">表单组件 (Form Elements)</h2>
		<div class="space-y-6">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div class="space-y-4">
					<h3 class="h3">输入框</h3>
					<input class="input preset-filled" type="text" placeholder="标准输入框" />
					<input class="input preset-tonal-primary-500" type="email" placeholder="邮箱输入框" />
					<textarea class="textarea preset-filled" placeholder="文本域"></textarea>
				</div>
				
				<div class="space-y-4">
					<h3 class="h3">选择器</h3>
					<select class="select preset-filled">
						<option>选项 1</option>
						<option>选项 2</option>
						<option>选项 3</option>
					</select>
					
					<div class="space-y-2">
						<label class="flex items-center space-x-2">
							<input class="checkbox" type="checkbox" />
							<span>复选框选项</span>
						</label>
						<label class="flex items-center space-x-2">
							<input class="radio" type="radio" name="demo" />
							<span>单选框选项 1</span>
						</label>
						<label class="flex items-center space-x-2">
							<input class="radio" type="radio" name="demo" />
							<span>单选框选项 2</span>
						</label>
					</div>
				</div>
			</div>
		</div>
	</section>
</div>

<!-- Modal 组件 -->
<!-- 信息弹窗 -->
{#if showInfoModal}
	<div class="modal-backdrop">
		<div class="modal preset-filled-surface-500 p-6 rounded-lg shadow-xl max-w-md mx-auto">
			<div class="modal-header mb-4">
				<h3 class="h3">信息提示</h3>
			</div>
			<div class="modal-body mb-6">
				<p class="p">这是一个使用 Skeleton UI 样式的信息弹窗。您可以在这里显示重要的信息给用户。</p>
			</div>
			<div class="modal-footer flex justify-end space-x-2">
				<button class="btn preset-filled-primary-500" onclick={closeInfoModal}>
					确定
				</button>
			</div>
		</div>
	</div>
{/if}

<!-- 确认弹窗 -->
{#if showConfirmModal}
	<div class="modal-backdrop">
		<div class="modal preset-filled-surface-500 p-6 rounded-lg shadow-xl max-w-md mx-auto">
			<div class="modal-header mb-4">
				<h3 class="h3">确认操作</h3>
			</div>
			<div class="modal-body mb-6">
				<p class="p">您确定要执行这个操作吗？此操作无法撤销。</p>
			</div>
			<div class="modal-footer flex justify-end space-x-2">
				<button class="btn preset-ghost-surface-500" onclick={closeConfirmModal}>
					取消
				</button>
				<button class="btn preset-filled-primary-500" onclick={handleConfirm}>
					确认
				</button>
			</div>
		</div>
	</div>
{/if}

<!-- 表单弹窗 -->
{#if showFormModal}
	<div class="modal-backdrop">
		<div class="modal preset-filled-surface-500 p-6 rounded-lg shadow-xl max-w-md mx-auto">
			<div class="modal-header mb-4">
				<h3 class="h3">用户信息</h3>
			</div>
			<div class="modal-body mb-6 space-y-4">
				<div>
					<label for="userName" class="block text-sm font-medium mb-1">姓名</label>
					<input 
						id="userName"
						class="input preset-filled w-full" 
						type="text" 
						placeholder="请输入您的姓名"
						bind:value={userName}
					/>
				</div>
				<div>
					<label for="userEmail" class="block text-sm font-medium mb-1">邮箱</label>
					<input 
						id="userEmail"
						class="input preset-filled w-full" 
						type="email" 
						placeholder="请输入您的邮箱"
						bind:value={userEmail}
					/>
				</div>
			</div>
			<div class="modal-footer flex justify-end space-x-2">
				<button class="btn preset-ghost-surface-500" onclick={closeFormModal}>
					取消
				</button>
				<button class="btn preset-filled-primary-500" onclick={handleFormSubmit}>
					提交
				</button>
			</div>
		</div>
	</div>
{/if}

<style>
	@reference "tailwindcss";
    
	.accordion {
		@apply border border-gray-300 rounded-lg overflow-hidden;
	}
	
	.accordion-summary {
		@apply flex justify-between items-center p-4 cursor-pointer bg-gray-100 hover:bg-gray-200 transition-colors;
	}
	
	.accordion-label {
		@apply font-medium;
	}
	
	.accordion-control {
		@apply transition-transform;
	}
	
	details[open] .accordion-control {
		@apply rotate-180;
	}
	
	.accordion-content {
		@apply p-4 bg-gray-50;
	}

	/* Modal 样式 */
	.modal-backdrop {
		@apply fixed inset-0 z-50 flex items-center justify-center;
		background-color: rgba(0, 0, 0, 0.5);
		backdrop-filter: blur(2px);
	}

	.modal {
		@apply relative z-10 min-w-80 max-w-full;
		animation: modalFadeIn 0.3s ease-out;
	}

	@keyframes modalFadeIn {
		from {
			opacity: 0;
			transform: translateY(-20px) scale(0.95);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}
</style>
