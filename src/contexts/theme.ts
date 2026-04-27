import IconSun from '/images/icon-sun.svg';
import MoonIcon from '/images/icon-moon.svg';

export const themeConfig = {
    light: {
        name: 'light',
        layout: {
            heroClass: 'theme-light',
            backgroundImage: "bg-[url('/images/bg-desktop-light.jpg')]",
            backgroundColor: 'bg-[var(--light-purple-300)]',
            textColor: 'text-[var(--dark-gray-600)]'
        },
        todo: {
            backgroundColor: 'bg-[var(--light-gray-50)]',
            borderColor: 'border-[var(--light-purple-300)]',
            textColor: 'text-[var(--dark-purple-700)]'
        },
        icon: MoonIcon,
    },
    dark: {
        name: 'dark',
        layout: {
            heroClass: 'theme-dark',
            backgroundImage: "bg-[url('/images/bg-desktop-dark.jpg')]",
            backgroundColor: 'bg-[var(--dark-navy-950)]',
            textColor: 'text-[var(--light-gray-600)]'
        },
        todo: {
            backgroundColor: 'bg-[var(--dark-navy-900)]',
            borderColor: 'border-[var(--dark-purple-800)]',
            textColor: 'text-[var(--dark-purple-300)]'
        },
        icon: IconSun,
    }
}
