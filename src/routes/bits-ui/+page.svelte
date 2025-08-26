<script>
	import { Button } from 'bits-ui';
	import { Dialog } from 'bits-ui';
	import { Tooltip } from 'bits-ui';
	import { Switch } from 'bits-ui';
	import { Checkbox } from 'bits-ui';
	import { Select } from 'bits-ui';
	import { DropdownMenu } from 'bits-ui';
	import { Avatar } from 'bits-ui';
	import { Progress } from 'bits-ui';
	import { Slider } from 'bits-ui';
	import { Tabs } from 'bits-ui';
	import { Accordion } from 'bits-ui';
	import { Popover } from 'bits-ui';
	import { Toggle } from 'bits-ui';

	let isDialogOpen = false;
	let switchChecked = false;
	let checkboxChecked = false;
	let selectedValue = '';
	let progressValue = 65;
	let sliderValue = 50;
	let activeTab = 'tab1';
	let togglePressed = false;

	const selectOptions = [
		{ value: 'option1', label: '选项 1' },
		{ value: 'option2', label: '选项 2' },
		{ value: 'option3', label: '选项 3' }
	];
</script>

<svelte:head>
	<title>Bits UI 组件示例</title>
</svelte:head>

<!-- Tooltip Provider 包装整个页面 -->
<Tooltip.Provider>
	<div class="container mx-auto p-8 max-w-6xl">
		<h1 class="text-4xl font-bold mb-8 text-center">Bits UI 组件库示例</h1>

		<div class="grid gap-8">
			<!-- 按钮组件 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">按钮 (Button)</h2>
				<div class="flex gap-4 flex-wrap">
					<Button.Root class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">默认按钮</Button.Root>
					<Button.Root class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">危险按钮</Button.Root>
					<Button.Root class="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">轮廓按钮</Button.Root>
					<Button.Root class="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">次要按钮</Button.Root>
					<Button.Root class="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded">幽灵按钮</Button.Root>
					<Button.Root class="px-4 py-2 text-blue-600 underline hover:text-blue-800">链接按钮</Button.Root>
				</div>
			</section>

			<!-- 对话框组件 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">对话框 (Dialog)</h2>
				<Button.Root class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onclick={() => (isDialogOpen = true)}>打开对话框</Button.Root>
				
				<Dialog.Root bind:open={isDialogOpen}>
					<Dialog.Portal>
						<Dialog.Overlay class="fixed inset-0 bg-black/50" />
						<Dialog.Content class="fixed left-1/2 top-1/2 max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg">
							<Dialog.Title class="text-lg font-semibold">对话框标题</Dialog.Title>
							<Dialog.Description class="mt-2 text-gray-600">
								这是一个示例对话框，展示了如何使用 bits-ui 的 Dialog 组件。
							</Dialog.Description>
							<div class="mt-4 flex justify-end gap-2">
								<Button.Root class="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50" onclick={() => (isDialogOpen = false)}>取消</Button.Root>
								<Button.Root class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onclick={() => (isDialogOpen = false)}>确认</Button.Root>
							</div>
						</Dialog.Content>
					</Dialog.Portal>
				</Dialog.Root>
			</section>

			<!-- 表单控件 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">表单控件</h2>
				<div class="space-y-6">
					<!-- 开关 -->
					<div>
						<h3 class="block text-sm font-medium mb-2">开关 (Switch)</h3>
						<div class="flex items-center space-x-3">
							<Switch.Root bind:checked={switchChecked} class="peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-blue-600 data-[state=unchecked]:bg-gray-200">
								<Switch.Thumb class="pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0" />
							</Switch.Root>
							<span class="text-sm font-medium">{switchChecked ? '开启' : '关闭'}</span>
						</div>
					</div>

					<!-- 复选框 -->
					<div>
						<h3 class="block text-sm font-medium mb-2">复选框 (Checkbox)</h3>
						<div class="flex items-center space-x-2">
							<Checkbox.Root bind:checked={checkboxChecked} class="peer h-4 w-4 shrink-0 rounded-sm border border-gray-300 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white">
								{#if checkboxChecked}
									<div class="flex items-center justify-center text-current">
										<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
										</svg>
									</div>
								{/if}
							</Checkbox.Root>
							<span class="text-sm font-medium">我同意服务条款</span>
						</div>
					</div>

					<!-- 切换按钮 -->
					<div>
						<h3 class="block text-sm font-medium mb-2">切换按钮 (Toggle)</h3>
						<Toggle.Root bind:pressed={togglePressed} class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-blue-100 data-[state=on]:text-blue-900 h-10 px-3">
							<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
							</svg>
							<span class="ml-2">{togglePressed ? '已按下' : '未按下'}</span>
						</Toggle.Root>
					</div>
				</div>
			</section>

			<!-- 选择器 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">选择器 (Select)</h2>
				<Select.Root type="single" bind:value={selectedValue}>
					<Select.Trigger class="flex w-48 items-center justify-between rounded border border-gray-300 px-3 py-2 text-left hover:border-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
						{selectedValue ? selectOptions.find(opt => opt.value === selectedValue)?.label || '请选择选项' : '请选择选项'}
						<svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
						</svg>
					</Select.Trigger>
					<Select.Portal>
						<Select.Content class="max-h-60 w-48 overflow-auto rounded border border-gray-300 bg-white py-1 shadow-lg z-50">
							<Select.Viewport>
								{#each selectOptions as option}
									<Select.Item value={option.value} label={option.label} class="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 data-[highlighted]:bg-gray-100">
										{#snippet children({ selected })}
											{option.label}
											{#if selected}
												<span class="ml-auto">✓</span>
											{/if}
										{/snippet}
									</Select.Item>
								{/each}
							</Select.Viewport>
						</Select.Content>
					</Select.Portal>
				</Select.Root>
				<p class="text-sm text-gray-600 mt-2">选中值: {selectedValue || '未选择'}</p>
			</section>

			<!-- 下拉菜单 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">下拉菜单 (DropdownMenu)</h2>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
						打开菜单
					</DropdownMenu.Trigger>
					<DropdownMenu.Portal>
						<DropdownMenu.Content class="w-48 rounded border border-gray-300 bg-white p-1 shadow-lg z-50">
							<DropdownMenu.Item class="cursor-pointer rounded px-2 py-1 text-sm hover:bg-gray-100 data-[highlighted]:bg-gray-100">
								菜单项 1
							</DropdownMenu.Item>
							<DropdownMenu.Item class="cursor-pointer rounded px-2 py-1 text-sm hover:bg-gray-100 data-[highlighted]:bg-gray-100">
								菜单项 2
							</DropdownMenu.Item>
							<DropdownMenu.Separator class="my-1 h-px bg-gray-200" />
							<DropdownMenu.Item class="cursor-pointer rounded px-2 py-1 text-sm hover:bg-gray-100 data-[highlighted]:bg-gray-100">
								菜单项 3
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Portal>
				</DropdownMenu.Root>
			</section>

			<!-- 工具提示 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">工具提示 (Tooltip)</h2>
				<Tooltip.Root>
					<Tooltip.Trigger class="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
						悬停查看提示
					</Tooltip.Trigger>
					<Tooltip.Portal>
						<Tooltip.Content class="rounded bg-gray-900 px-2 py-1 text-white text-sm shadow-lg z-50">
							这是一个工具提示
						</Tooltip.Content>
					</Tooltip.Portal>
				</Tooltip.Root>
			</section>

			<!-- 进度条和滑块 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">进度条和滑块</h2>
				<div class="space-y-6">
					<!-- 进度条 -->
					<section class="card p-6 bg-white rounded-lg shadow-lg">
						<h2 class="text-2xl font-semibold mb-4">进度条 (Progress)</h2>
						<div class="space-y-4">
							<div class="flex items-center justify-between text-sm">
								<span>完成进度</span>
								<span>{progressValue}%</span>
							</div>
							<Progress.Root 
								value={progressValue} 
								max={100}
								class="bg-gray-200 relative h-3 w-full overflow-hidden rounded-full"
							>
								<div
									class="bg-blue-500 h-full transition-all duration-300 ease-in-out rounded-full"
									style="width: {progressValue}%"
								></div>
							</Progress.Root>
							<button 
								onclick={() => progressValue = Math.min(100, progressValue + 10)}
								class="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
							>
								增加进度
							</button>
						</div>
					</section>

					<!-- 滑块 -->
					<section class="card p-6 bg-white rounded-lg shadow-lg">
						<h2 class="text-2xl font-semibold mb-4">滑块 (Slider)</h2>
						<div class="space-y-4">
							<div class="flex items-center justify-between text-sm">
								<span>数值选择</span>
								<span>{sliderValue}</span>
							</div>
							<Slider.Root 
								type="single"
								bind:value={sliderValue}
								min={0}
								max={100}
								step={1}
								class="relative flex w-full touch-none select-none items-center"
							>
								<div class="bg-gray-200 relative h-2 w-full grow rounded-full overflow-hidden">
									<Slider.Range class="bg-blue-500 absolute h-full rounded-full" />
								</div>
								<Slider.Thumb 
									index={0}
									class="border-2 border-blue-500 bg-white block h-5 w-5 rounded-full shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
								/>
							</Slider.Root>
							<div class="flex justify-between text-xs text-gray-500">
								<span>0</span>
								<span>50</span>
								<span>100</span>
							</div>
						</div>
					</section>
				</div>
			</section>

			<!-- 标签页 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">标签页 (Tabs)</h2>
				<Tabs.Root bind:value={activeTab}>
					<Tabs.List class="flex border-b border-gray-200">
						<Tabs.Trigger value="tab1" class="px-4 py-2 -mb-px border-b-2 border-transparent hover:border-gray-300 data-[state=active]:border-blue-500 data-[state=active]:text-blue-600 focus:outline-none">
							标签页 1
						</Tabs.Trigger>
						<Tabs.Trigger value="tab2" class="px-4 py-2 -mb-px border-b-2 border-transparent hover:border-gray-300 data-[state=active]:border-blue-500 data-[state=active]:text-blue-600 focus:outline-none">
							标签页 2
						</Tabs.Trigger>
						<Tabs.Trigger value="tab3" class="px-4 py-2 -mb-px border-b-2 border-transparent hover:border-gray-300 data-[state=active]:border-blue-500 data-[state=active]:text-blue-600 focus:outline-none">
							标签页 3
						</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="tab1" class="mt-4 p-4 border border-gray-200 rounded">
						<p>这是第一个标签页的内容。您可以在这里放置任何内容，比如表单、文本或其他组件。</p>
					</Tabs.Content>
					<Tabs.Content value="tab2" class="mt-4 p-4 border border-gray-200 rounded">
						<p>这是第二个标签页的内容。标签页组件非常适合组织相关但不同的内容区域。</p>
					</Tabs.Content>
					<Tabs.Content value="tab3" class="mt-4 p-4 border border-gray-200 rounded">
						<p>这是第三个标签页的内容。您可以添加任意数量的标签页来满足您的需求。</p>
					</Tabs.Content>
				</Tabs.Root>
			</section>

			<!-- 手风琴 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">手风琴 (Accordion)</h2>
				<Accordion.Root class="space-y-2" type="single" collapsible>
					<Accordion.Item value="item-1" class="border border-gray-200 rounded">
						<Accordion.Trigger class="flex w-full items-center justify-between p-4 text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset">
							<span>手风琴项目 1</span>
							<svg class="h-4 w-4 transform transition-transform data-[state=open]:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
							</svg>
						</Accordion.Trigger>
						<Accordion.Content class="px-4 pb-4 text-gray-600">
							这是第一个手风琴项目的内容。您可以在这里放置任何内容，比如详细说明、表单或其他组件。
						</Accordion.Content>
					</Accordion.Item>
					<Accordion.Item value="item-2" class="border border-gray-200 rounded">
						<Accordion.Trigger class="flex w-full items-center justify-between p-4 text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset">
							<span>手风琴项目 2</span>
							<svg class="h-4 w-4 transform transition-transform data-[state=open]:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
							</svg>
						</Accordion.Trigger>
						<Accordion.Content class="px-4 pb-4 text-gray-600">
							这是第二个手风琴项目的内容。手风琴组件非常适合FAQ页面或需要节省空间的内容展示。
						</Accordion.Content>
					</Accordion.Item>
				</Accordion.Root>
			</section>

			<!-- 弹出框 -->
			<section class="card p-6 bg-white rounded-lg shadow-lg">
				<h2 class="text-2xl font-semibold mb-4">弹出框 (Popover)</h2>
				<Popover.Root>
					<Popover.Trigger class="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
						打开弹出框
					</Popover.Trigger>
					<Popover.Portal>
						<Popover.Content class="w-80 rounded border border-gray-300 bg-white p-4 shadow-lg z-50">
							<h3 class="font-semibold mb-2">弹出框标题</h3>
							<p class="text-sm text-gray-600 mb-3">
								这是一个弹出框的示例内容。您可以在这里放置表单、信息或其他交互元素。
							</p>
							<div class="flex justify-end">
								<Button.Root class="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">操作按钮</Button.Root>
							</div>
						</Popover.Content>
					</Popover.Portal>
				</Popover.Root>
			</section>

		</div>
	</div>
</Tooltip.Provider>

<style>
	.container {
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}
	
	.card {
		transition: transform 0.2s, box-shadow 0.2s;
	}
	
	.card:hover {
		transform: translateY(-2px);
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
	}
</style>
