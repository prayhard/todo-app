import { useContext } from 'react';
import { LanguageContext } from './LanguageContext';
import { translations } from './translations';

export function useTranslation() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }

  const { language, setLanguage } = context;

  const t = (key: string, variables?: Record<string, any>): string => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      value = value?.[k];
    }

    if (typeof value !== 'string') {
      console.warn(`Translation key "${key}" not found for language "${language}"`);
      return key;
    }

    if (variables) {
      return Object.entries(variables).reduce((text, [varKey, varValue]) => {
        return text.replace(`{${varKey}}`, String(varValue));
      }, value);
    }

    return value;
  };

  return { t, language, setLanguage };
}
