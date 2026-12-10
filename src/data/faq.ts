import type { Localized } from '../i18n/translate';
import type { TextItem } from './services';

// DRAFT - to be confirmed by the site owner.
export const faq: Localized<TextItem[]> = {
  he: [
    { title: 'כמה עולה מערכת?', body: 'המחיר תלוי בהיקף. אחרי שיחת היכרות תקבלו הצעת מחיר מסודרת, לפני שמתחילים לעבוד.' },
    { title: 'כמה זמן לוקח פרויקט?', body: 'לוח הזמנים נקבע בשלב האפיון, לפי ההיקף, ומוסכם מראש.' },
    { title: 'אני לא טכני. זה מתאים לי?', body: 'כן. אתם מסבירים מה העסק צריך, ואת התרגום לשפה טכנית אני עושה.' },
  ],
  en: [
    { title: 'How much does a system cost?', body: 'It depends on the scope. After an intro call you get a written quote before any work starts.' },
    { title: 'How long does a project take?', body: 'The timeline is set during specification, according to scope, and agreed in advance.' },
    { title: "I'm not technical. Is this for me?", body: 'Yes. You explain what the business needs, and I translate it into technical terms.' },
  ],
};
