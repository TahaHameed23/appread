import { fontFamily } from 'tailwindcss/defaultTheme';
import typography from '@tailwindcss/typography';
/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				background: '#000',
				surface: '#181818',
				accent: '#ff8800',
				text: '#fff',
				muted: '#888'
			},
			fontFamily: {
				grotesk: ['"Space Grotesk"', ...fontFamily.sans]
			}
		}
	},
	plugins: [typography]
};
