
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			// Animation delay utilities
			animationDelay: {
				'100': '100ms',
				'200': '200ms',
				'300': '300ms',
				'400': '400ms',
				'500': '500ms',
				'600': '600ms',
				'700': '700ms',
				'800': '800ms',
				'900': '900ms',
				'1000': '1000ms',
				'1500': '1500ms',
				'2000': '2000ms',
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
			// ReelFace brand colors — "Book me for your brand" theme (black / red / off-white)
			reelred: {
				50: '#FDF2F3',
				100: '#FBE3E5',
				200: '#F6C6CA',
				300: '#EF9AA1',
				400: '#E6606C',
				500: '#E32636', // theme red
				600: '#BD1726',
				700: '#9C1220',
				800: '#7A0E19',
				900: '#5C0B13',
				DEFAULT: '#E32636',
				light: '#E6606C',
				dark: '#BD1726',
			},
			reelblack: {
				50: '#2A2A2A',
				100: '#242424',
				200: '#1E1E1E',
				300: '#191919',
				400: '#161616',
				500: '#131313',
				600: '#101010',
				700: '#0D0D0D',
				800: '#090909', // theme black
				900: '#050505',
				DEFAULT: '#090909',
				light: '#131313',
				dark: '#000000',
			},
			reelwhite: {
				50: '#FFFFFF',
				100: '#FBFBFA',
				200: '#F7F7F5', // theme off-white
				300: '#F0F0EE',
				400: '#E6E6E4',
				500: '#DCDCD9',
				600: '#C9C9C6',
				700: '#B3B3B0',
				800: '#9C9C99',
				900: '#858582',
				DEFAULT: '#F7F7F5',
				light: '#FFFFFF',
				dark: '#E6E6E4',
			},
			reelgradient: {
				start: '#E32636',
				middle: '#090909',
				end: '#F7F7F5',
			},
			reeldark: {
				50: '#2A2A2A',
				100: '#242424',
				200: '#1E1E1E',
				300: '#191919',
				400: '#161616',
				500: '#131313',
				600: '#101010',
				700: '#0D0D0D',
				800: '#090909',
				900: '#050505',
				DEFAULT: '#090909',
			},
			reelgray: {
				50: '#A5A5A5', // theme muted
				100: '#9A9A9A',
				200: '#8F8F8F',
				300: '#848484',
				400: '#797979',
				500: '#6E6E6E',
				600: '#636363',
				700: '#585858',
				800: '#4D4D4D',
				900: '#424242',
				DEFAULT: '#A5A5A5',
			},
			// Legacy accent names, pointed at the theme palette
			cyberpink: '#E32636',
			cyberpurple: '#E6606C',
			cyberblue: '#4D4D4D',
			aiblue: {
				light: '#C9C9C6',
				DEFAULT: '#A5A5A5',
				dark: '#8F8F8F',
			},
			aipurple: {
				light: '#E6606C',
				DEFAULT: '#BD1726',
				dark: '#9C1220',
			},
			aigreen: {
				light: '#C9C9C6',
				DEFAULT: '#A5A5A5',
				dark: '#8F8F8F',
			},
			aiorange: {
				light: '#E6606C',
				DEFAULT: '#E32636',
				dark: '#BD1726',
			},
			aicyan: {
				light: '#C9C9C6',
				DEFAULT: '#A5A5A5',
				dark: '#8F8F8F',
			}
			},
		fontFamily: {
			sans: ['Arial', 'Helvetica', 'sans-serif'],
		},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'gradient-flow': {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' },
				},
				'pulse-slow': {
					'0%, 100%': { opacity: '0.6' },
					'50%': { opacity: '0.3' },
				},
				'scale-slow': {
					'0%, 100%': { transform: 'scale(1)' },
					'50%': { transform: 'scale(1.05)' },
				},
				'spin-slow': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' },
				},
				'bounce-horizontal': {
					'0%, 100%': { transform: 'translateX(0)' },
					'50%': { transform: 'translateX(10px)' },
				},
				'fade': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				'slide-up': {
					'0%': { transform: 'translateY(20px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
				'slide-down': {
					'0%': { transform: 'translateY(-20px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
				'slide-left': {
					'0%': { transform: 'translateX(20px)', opacity: '0' },
					'100%': { transform: 'translateX(0)', opacity: '1' },
				},
				'slide-right': {
					'0%': { transform: 'translateX(-20px)', opacity: '0' },
					'100%': { transform: 'translateX(0)', opacity: '1' },
				},
				'rotate': {
					'0%': { transform: 'rotate(0deg)' },
					'25%': { transform: 'rotate(3deg)' },
					'75%': { transform: 'rotate(-3deg)' },
					'100%': { transform: 'rotate(0deg)' },
				},
				'bounce-vertical': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-15px)' },
				},
				'shimmer': {
					'0%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '200% 0' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'gradient-flow': 'gradient-flow 3s ease infinite',
				'float': 'float 4s ease-in-out infinite',
				'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
				'scale-slow': 'scale-slow 6s ease-in-out infinite',
				'spin-slow': 'spin-slow 12s linear infinite',
				'bounce-horizontal': 'bounce-horizontal 2s ease-in-out infinite',
				'fade': 'fade 0.5s ease-out',
				'slide-up': 'slide-up 0.5s ease-out',
				'slide-down': 'slide-down 0.5s ease-out',
				'slide-left': 'slide-left 0.5s ease-out',
				'slide-right': 'slide-right 0.5s ease-out',
				'rotate': 'rotate 6s ease-in-out infinite',
				'bounce-vertical': 'bounce-vertical 2s ease-in-out infinite',
				'shimmer': 'shimmer 2s linear infinite',
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		function({ addUtilities, theme }) {
			const animationDelayUtilities = Object.entries(theme('animationDelay')).map(([key, value]) => {
				return {
					[`.animation-delay-${key}`]: {
						'animation-delay': value
					}
				};
			});
			addUtilities(animationDelayUtilities);
		}
	],
} satisfies Config;
