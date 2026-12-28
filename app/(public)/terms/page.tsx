import { getT } from '@/lib/filfil';

export async function generateMetadata() { const t = await getT(); return { title: `${t.terms} | FELFEL`, description: t.desc }; }

export default async function TermsPage() {
  const t = await getT();
  return <main><section><h1>{t.terms}</h1><p>{t.termsBody}</p><small>{t.draft}</small></section></main>;
}
