import { getT } from '@/lib/filfil';

export async function generateMetadata() { const t = await getT(); return { title: `${t.privacy} | FELFEL`, description: t.desc }; }

export default async function PrivacyPage() {
  const t = await getT();
  return <main><section><h1>{t.privacy}</h1><p>{t.privacyBody}</p><small>{t.draft}</small></section></main>;
}
