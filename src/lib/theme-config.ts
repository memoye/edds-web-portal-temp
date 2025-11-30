export const themeConfig = {
    colors: {
        // Backgrounds
        background: 'bg-white dark:bg-gray-950',
        backgroundSecondary: 'bg-gray-50 dark:bg-gray-900',

        // Text
        text: 'text-gray-900 dark:text-gray-100',
        textSecondary: 'text-gray-600 dark:text-gray-400',
        textMuted: 'text-gray-500 dark:text-gray-500',

        // Borders
        border: 'border-gray-200 dark:border-gray-800',
        borderSecondary: 'border-gray-300 dark:border-gray-700',

        // Cards
        card: 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800',

        // Inputs
        input: 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100',
        inputFocus: 'focus:border-primary-500 dark:focus:border-primary-400 focus:ring-primary-500 dark:focus:ring-primary-400',

        // Buttons
        buttonPrimary: 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white',
        buttonSecondary: 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100',
        buttonGhost: 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300',

        // Status colors
        success: 'bg-green-500 dark:bg-green-600',
        error: 'bg-red-500 dark:bg-red-600',
        warning: 'bg-yellow-500 dark:bg-yellow-600',
        info: 'bg-blue-500 dark:bg-blue-600',
    },
    // Helper function to combine theme classes
    cn: (...classes: (string | undefined | null | false)[]) => {
        return classes.filter(Boolean).join(' ')
    }
}