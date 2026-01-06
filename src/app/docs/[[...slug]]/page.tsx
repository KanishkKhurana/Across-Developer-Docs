import { redirect } from 'next/navigation';

export default async function DocsRedirect(
  props: PageProps<'/docs/[[...slug]]'>,
) {
  const params = await props.params;
  const slug = params?.slug ?? [];
  const target = slug.length ? `/${slug.join('/')}` : '/introduction';

  redirect(target);
}
