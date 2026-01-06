import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { getSidebarTabs } from 'fumadocs-ui/utils/get-sidebar-tabs';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import { SidebarSectionItem } from './SidebarSectionItem';

export default function Layout({ children }: LayoutProps<'/'>) {
  const options = baseOptions();
  const { nav, ...rest } = options;
  const tabsOrder = [
    { slug: 'introduction', title: 'Getting Started' },
    { slug: 'learn', title: 'Guides' },
    { slug: 'api-ref', title: 'API Reference' },
  ];
  const sidebarTabs = getSidebarTabs(source.pageTree);
  const tabs = tabsOrder
    .map(({ slug, title }) => {
      const match = sidebarTabs.find((tab) => tab.url === `/${slug}`);
      if (!match) return null;
      return { ...match, title };
    })
    .filter(Boolean);

  return (
    <DocsLayout
      {...rest}
      tree={source.pageTree}
      tabMode="navbar"
      nav={{ ...nav, mode: 'top' }}
      sidebar={{
        tabs,
        className: 'bg-fd-secondary/20 border-r border-fd-border',
        components: {
          Item: SidebarSectionItem,
        },
      }}
    >
      {children}
    </DocsLayout>
  );
}
