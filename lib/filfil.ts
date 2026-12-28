import { cookies } from 'next/headers';

// Edit contact details, links, team and projects here.
export const config = {
  email: 'felfel.startup@gmail.com',
  socials: { Instagram: 'https://www.instagram.com/felfel_tech', LinkedIn: 'https://www.linkedin.com/company/felfel-tech/' },
  team: [
    { en: 'Noor Al-Hindi', ar: 'نور الهندي', role: 'CEO', photo: '/team-noor.svg' },
    { en: 'Mays Owais', ar: 'ميس عويس', role: 'CTO', photo: '/team-mais.svg' },
    { en: 'Nadeem Ballout', ar: 'نديم بلوط', role: 'COO', photo: '/team-nadeem.svg' },
  ],
};

const en = {
  nav: ['Home', 'About', 'Services', 'Our Team', 'Contact'], cta: 'Get in Touch', menu: 'Menu',
  title: 'FELFEL | Software & Technology', desc: 'FELFEL builds software, AI and digital solutions.',
  h1: 'We build the future.', tag: 'Spicing Up the Future with Technology.',
  sub: 'Turning bold ideas into powerful digital experiences through software, artificial intelligence, and innovative technology.',
  talk: "Let's Talk",
  aboutH: 'More than technology. We create possibilities.',
  about: [['Who We Are', 'FELFEL is a technology solutions company offering a full range of IT services, from software, web and app development to systems, support and consulting.'], ['Our Vision', 'Technology that turns ambitious ideas into everyday tools.'], ['Our Mission', 'To design and build useful, reliable software around each client’s real needs.'], ['Our Values', 'Curiosity, clarity, craft and accountability.']],
  servicesH: 'What we build', more: 'Learn more',
  services: [['Custom Software Development', 'Software shaped around how you work.'], ['Web Development', 'Fast, responsive websites and web apps.'], ['Mobile Application Development', 'Apps for iOS and Android.'], ['Artificial Intelligence Solutions', 'Assistants, predictions and smart features.'], ['Business Process Automation', 'Less manual, repetitive work.'], ['UI/UX Design', 'Clear interfaces designed around users.'], ['Database & System Solutions', 'Dependable data and connected systems.'], ['Technical Consulting', 'Practical advice before you invest.'], ['Technical Support', 'Troubleshooting, follow-up and system maintenance.']],
  whyH: 'Why choose FELFEL?', why: ['Innovation First', 'Customized Solutions', 'Modern Technologies', 'User-Centered Design', 'Reliable Development', 'Continuous Improvement'],
  processH: 'Our process', process: ['Discover', 'Plan', 'Design', 'Develop', 'Launch', 'Improve'],
  teamH: 'Our team',
  contactH: "Let's build something extraordinary.",
  fields: ['Full Name', 'Email Address', 'Company Name', 'Service Required', 'Project Details'],
  send: 'Send message', sending: 'Sending…', sent: 'Your message was sent.', failed: 'The message could not be sent. Please email us instead.',
  privacy: 'Privacy Policy', terms: 'Terms & Conditions', rights: 'All rights reserved.', draft: 'Draft placeholder. Have it reviewed before launch.',
  privacyBody: 'We collect the details you submit in the contact form to respond to your enquiry. Contact us to access or delete your data.',
  termsBody: 'This website provides general information about FELFEL. Project work is governed by a separate written agreement.',
};

const ar: typeof en = {
  nav: ['الرئيسية', 'من نحن', 'خدماتنا', 'فريقنا', 'تواصل معنا'], cta: 'تواصل معنا', menu: 'القائمة',
  title: 'فلفل | البرمجيات والتقنية', desc: 'فلفل تبني البرمجيات وحلول الذكاء الاصطناعي والحلول الرقمية.',
  h1: 'نحن نبني المستقبل.', tag: 'نضيف نكهة للمستقبل بالتقنية.',
  sub: 'نحوّل الأفكار الطموحة إلى تجارب رقمية قوية من خلال البرمجيات والذكاء الاصطناعي والحلول التقنية المبتكرة.',
  talk: 'لنتحدث',
  aboutH: 'أكثر من تقنية. نحن نصنع الإمكانيات.',
  about: [['من نحن', 'فلفل شركة حلول تقنية تقدّم خدمات تقنية المعلومات المتكاملة، من تطوير البرمجيات والمواقع والتطبيقات إلى الأنظمة والدعم والاستشارات.'], ['رؤيتنا', 'تقنية تحوّل الأفكار الطموحة إلى أدوات يومية.'], ['رسالتنا', 'تصميم وبناء برمجيات مفيدة وموثوقة تلبي احتياجات كل عميل.'], ['قيمنا', 'الفضول والوضوح والإتقان والمسؤولية.']],
  servicesH: 'ماذا نبني', more: 'اعرف المزيد',
  services: [['تطوير البرمجيات المخصصة', 'برمجيات مصممة حسب طريقة عملك.'], ['تطوير المواقع', 'مواقع وتطبيقات ويب سريعة ومتجاوبة.'], ['تطوير تطبيقات الهاتف', 'تطبيقات لنظامي iOS وAndroid.'], ['حلول الذكاء الاصطناعي', 'مساعدات ذكية وتوقعات وميزات ذكية.'], ['أتمتة العمليات', 'عمل يدوي متكرر أقل.'], ['تصميم واجهات وتجربة المستخدم', 'واجهات واضحة تتمحور حول المستخدم.'], ['حلول قواعد البيانات والأنظمة', 'بيانات موثوقة وأنظمة مترابطة.'], ['الاستشارات التقنية', 'نصائح عملية قبل أن تستثمر.'], ['الدعم الفني', 'حل المشاكل التقنية ومتابعة الأنظمة وصيانتها.']],
  whyH: 'لماذا فلفل؟', why: ['الابتكار أولاً', 'حلول مخصصة', 'تقنيات حديثة', 'تصميم يركّز على المستخدم', 'تطوير موثوق', 'تحسين مستمر'],
  processH: 'منهجيتنا', process: ['الاستكشاف', 'التخطيط', 'التصميم', 'التطوير', 'الإطلاق', 'التحسين'],
  teamH: 'فريقنا',
  contactH: 'لنبنِ معاً شيئاً استثنائياً.',
  fields: ['الاسم الكامل', 'البريد الإلكتروني', 'اسم الشركة', 'الخدمة المطلوبة', 'تفاصيل المشروع'],
  send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…', sent: 'تم إرسال رسالتك.', failed: 'تعذّر إرسال الرسالة. راسلنا بالبريد الإلكتروني.',
  privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', rights: 'جميع الحقوق محفوظة.', draft: 'مسودة مؤقتة. يجب مراجعتها قبل الإطلاق.',
  privacyBody: 'نجمع البيانات التي ترسلها عبر نموذج التواصل للرد على استفسارك. تواصل معنا للاطلاع على بياناتك أو حذفها.',
  termsBody: 'يقدم هذا الموقع معلومات عامة عن فلفل. وتخضع المشاريع لاتفاقية مكتوبة منفصلة.',
};

export const getLang = async () => ((await cookies()).get('lang')?.value === 'ar' ? 'ar' : 'en');
export const getT = async () => ((await getLang()) === 'ar' ? ar : en);
export type T = typeof en;
