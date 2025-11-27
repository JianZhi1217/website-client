export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class', // 回到 'class' 模式
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2560px',
    },
    extend: {
      colors: {
        primary: {
          50: '#e3f2fd',
          100: '#bbdefb',
          200: '#90caf9',
          300: '#64b5f6',
          400: '#42a5f5',
          500: '#2196f3',
          600: '#1976d2',
          700: '#1565c0',
          800: '#0d47a1',
          900: '#0a3d91',
        },
      },
      maxWidth: {
        'container-sm': '640px',
        'container-md': '768px',
        'container-lg': '1024px',
        'container-xl': '1280px',
        'container-2xl': '1536px',
        'container-3xl': '1920px',
        'container-4xl': '2560px',
      },
      fontSize: {
        'display-large': ['57px', {
          lineHeight: '64px'
        }],
        'display-medium': ['45px', {
          lineHeight: '52px'
        }],
        'display-small': ['36px', {
          lineHeight: '44px'
        }],
        'headline-large': ['32px', {
          lineHeight: '40px'
        }],
        'headline-medium': ['28px', {
          lineHeight: '36px'
        }],
        'headline-small': ['24px', {
          lineHeight: '32px'
        }],
        'title-large': ['22px', {
          lineHeight: '28px'
        }],
        'title-medium': ['16px', {
          lineHeight: '24px'
        }],
        'title-small': ['14px', {
          lineHeight: '20px'
        }],
        'body-large': ['16px', {
          lineHeight: '24px'
        }],
        'body-medium': ['14px', {
          lineHeight: '20px'
        }],
        'body-small': ['12px', {
          lineHeight: '16px'
        }],
        'label-large': ['14px', {
          lineHeight: '20px'
        }],
        'label-medium': ['12px', {
          lineHeight: '16px'
        }],
        'label-small': ['11px', {
          lineHeight: '16px'
        }],
      },
      boxShadow: {
        'elevation-0': 'none',
        'elevation-1': '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
        'elevation-2': '0px 3px 1px -2px rgba(0,0,0,0.2), 0px 2px 2px 0px rgba(0,0,0,0.14), 0px 1px 5px 0px rgba(0,0,0,0.12)',
        'elevation-3': '0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)',
        'elevation-4': '0px 2px 4px -1px rgba(0,0,0,0.2), 0px 4px 5px 0px rgba(0,0,0,0.14), 0px 1px 10px 0px rgba(0,0,0,0.12)',
        'elevation-5': '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 5px 8px 0px rgba(0,0,0,0.14), 0px 1px 14px 0px rgba(0,0,0,0.12)',
      },
      zIndex: {
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
        'toast': '1080',
      },
    },
  },
  plugins: [],
};
