import type { Localized } from '../i18n/translate';

export interface TextItem {
  title: string;
  body: string;
}

// DRAFT - to be confirmed by the site owner.
export const services: Localized<TextItem[]> = {
  he: [
    { title: 'מערכות ניהול מותאמות', body: 'מערכת שבנויה סביב תהליכי העבודה שלכם, במקום גיליונות וכלים שלא מדברים זה עם זה.' },
    { title: 'אוטומציה של תהליכים', body: 'חיבור בין הכלים שכבר יש לכם, כך שעבודה ידנית שחוזרת על עצמה תתבצע לבד.' },
    { title: 'אתרים ודפי נחיתה', body: 'אתרים מהירים ונגישים, עם תוכן שקל לעדכן.' },
    { title: 'שילוב בינה מלאכותית', body: 'שילוב יכולות AI במערכות קיימות, במקומות שבהם הן חוסכות זמן בפועל.' },
  ],
  en: [
    { title: 'Custom management systems', body: 'A system built around your workflow, replacing spreadsheets and tools that do not talk to each other.' },
    { title: 'Process automation', body: 'Connecting the tools you already have, so repetitive manual work runs on its own.' },
    { title: 'Websites and landing pages', body: 'Fast, accessible sites with content that is easy to update.' },
    { title: 'AI integration', body: 'Adding AI capabilities to existing systems, where they save real time.' },
  ],
};
