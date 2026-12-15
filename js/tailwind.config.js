tailwind.config = {
    theme: {
        extend: {
            colors: {
                sand: {
                    50: '#FAF8F5',
                    100: '#F6F2EC',
                    200: '#EFE9E0',
                    300: '#E2D9CC',
                },
                moss: {
                    DEFAULT: '#4A553D',
                    dark: '#38412E',
                    light: '#647254',
                },
                clay: {
                    DEFAULT: '#A65A38',
                    dark: '#8C482A',
                    light: '#C47755',
                },
                lavender: {
                    DEFAULT: '#DDD6E4',
                    light: '#ECE7F1',
                    dark: '#B8ACC4',
                },
                espresso: {
                    DEFAULT: '#2C241E',
                    muted: '#5E534A',
                    subtle: '#8A7E74',
                }
            },
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            }
        }
    }
}
