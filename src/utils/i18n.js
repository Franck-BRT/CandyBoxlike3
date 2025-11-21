/**
 * i18n - Internationalization System
 * Supports FR and EN languages
 */

export class I18n {
    constructor() {
        this.currentLanguage = 'fr'; // Default language
        this.translations = {};
        this.fallbackLanguage = 'en';
    }

    /**
     * Initialize the i18n system
     */
    async init() {
        // Detect browser language
        const browserLang = navigator.language.split('-')[0];
        if (browserLang === 'fr' || browserLang === 'en') {
            this.currentLanguage = browserLang;
        }

        // Load translations
        await this.loadTranslations('fr');
        await this.loadTranslations('en');

        // Apply current language
        this.applyLanguage();
    }

    /**
     * Load translations for a specific language
     */
    async loadTranslations(lang) {
        try {
            const response = await fetch(`data/locales/${lang}.json`);
            this.translations[lang] = await response.json();
        } catch (error) {
            console.error(`Failed to load translations for ${lang}:`, error);
        }
    }

    /**
     * Change the current language
     */
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLanguage = lang;
            this.applyLanguage();

            // Save preference
            localStorage.setItem('candybox3_language', lang);

            // Dispatch event for components to update
            window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
        }
    }

    /**
     * Get a translation by key (supports nested keys with dot notation)
     */
    t(key, params = {}) {
        const keys = key.split('.');
        let translation = this.translations[this.currentLanguage];

        // Navigate through nested keys
        for (const k of keys) {
            if (translation && translation[k] !== undefined) {
                translation = translation[k];
            } else {
                // Fallback to default language
                translation = this.translations[this.fallbackLanguage];
                for (const fk of keys) {
                    if (translation && translation[fk] !== undefined) {
                        translation = translation[fk];
                    } else {
                        return key; // Return key if translation not found
                    }
                }
                break;
            }
        }

        // Replace parameters in translation
        if (typeof translation === 'string') {
            return this.replaceParams(translation, params);
        }

        return translation || key;
    }

    /**
     * Replace parameters in a translation string
     */
    replaceParams(str, params) {
        return str.replace(/\{(\w+)\}/g, (match, key) => {
            return params[key] !== undefined ? params[key] : match;
        });
    }

    /**
     * Apply language to all elements with data-i18n attribute
     */
    applyLanguage() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLanguage;
    }

    /**
     * Get current language
     */
    getCurrentLanguage() {
        return this.currentLanguage;
    }
}

// Export singleton instance
export const i18n = new I18n();
