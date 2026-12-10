import type { Localized } from '../i18n/translate';
import type { TextItem } from './services';

// DRAFT - to be confirmed by the site owner.
export const processSteps: Localized<TextItem[]> = {
  he: [
    { title: 'שיחת היכרות', body: 'מבינים את הצורך, את המשתמשים ואת מה שכבר קיים.' },
    { title: 'אפיון', body: 'מסמך שמגדיר מה נבנה, באיזה סדר ומה לא נכלל.' },
    { title: 'עיצוב ופיתוח', body: 'בנייה בשלבים, עם גרסה שאפשר לראות ולהגיב עליה בכל שלב.' },
    { title: 'מסירה וליווי', body: 'העלאה לאוויר, הדרכה וליווי אחרי המסירה.' },
  ],
  en: [
    { title: 'Intro call', body: 'Understanding the need, the users and what already exists.' },
    { title: 'Specification', body: 'A document that defines what is built, in what order, and what is out of scope.' },
    { title: 'Design and development', body: 'Built in stages, with a version you can see and comment on at every stage.' },
    { title: 'Delivery and support', body: 'Launch, training and support after delivery.' },
  ],
};
