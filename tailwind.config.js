/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}', './node_modules/@skeletonlabs/skeleton/**/*.{html,js,svelte,ts}'],
	darkMode: 'class',
	theme: {
		extend: {},
	},
	plugins: [
		require('@skeletonlabs/skeleton/tailwind/skeleton.cjs')()
	],
} 