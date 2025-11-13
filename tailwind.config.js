/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
  	extend: {
  		colors: {
  			brand: {
  				primary: '#094d88',
  				secondary: '#10ac8b',
  				accent: '#0a7d64',
  				light: '#e6f3ff',
  				dark: '#063456'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		backgroundImage: {
  			'gradient-brand': 'linear-gradient(to right, var(--tw-gradient-stops))',
  			'gradient-brand-vertical': 'linear-gradient(to bottom, var(--tw-gradient-stops))'
  		},
  		animation: {
  			'spin-slow': 'spin 3s linear infinite',
  			float: 'float 3s ease-in-out infinite',
  			glow: 'glow 2s ease-in-out infinite'
  		},
  		keyframes: {
  			float: {
  				'0%, 100%': {
  					transform: 'translateY(0)'
  				},
  				'50%': {
  					transform: 'translateY(-10px)'
  				}
  			},
  			glow: {
  				'0%, 100%': {
  					boxShadow: '0 0 5px rgba(9, 77, 136, 0.2)'
  				},
  				'50%': {
  					boxShadow: '0 0 20px rgba(9, 77, 136, 0.4)'
  				}
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
  safelist: [
    'from-brand-primary',
    'to-brand-secondary',
    'via-brand-accent',
    'to-brand-dark',
    'bg-brand-primary',
    'text-brand-primary',
    'border-brand-primary',
    'bg-brand-secondary',
    'text-brand-secondary',
    'border-brand-secondary',
    'bg-brand-accent',
    'text-brand-accent',
    'border-brand-accent',
    'bg-brand-dark',
    'text-brand-dark',
    'border-brand-dark',
    'bg-brand-light',
    'text-brand-light',
    'border-brand-light'
  ]
};