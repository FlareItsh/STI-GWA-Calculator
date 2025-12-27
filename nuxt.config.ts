// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	css: ['./app/assets/css/main.css'],
	vite: {
		plugins: [tailwindcss()],
	},
	modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon', '@nuxt/image'],
	app: {
		head: {
			title: 'STI GWA Calculator',
			meta: [
				{
					name: 'GWA Calculator for STI Students',
					content: 'GWA Calculator applicable only for the current STI Grading Systems',
				},
			],
			link: [
				{ rel: 'icon', type: 'image/x-icon', href: '/graduation-cap.png' },
				{ rel: 'icon', type: 'image/png', href: '/graduation-cap.png', sizes: '32x32' },
			],
		},
	},
})
