import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { setIsLanguageChanging } from '../store/uiSlice';

/** Switches English ⇄ Arabic with the same short loader the original site used. */
export function useLanguageToggle() {
  const { i18n } = useTranslation();
  const dispatch = useDispatch();

  return () => {
    dispatch(setIsLanguageChanging(true));
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');
    setTimeout(() => dispatch(setIsLanguageChanging(false)), 800);
  };
}
