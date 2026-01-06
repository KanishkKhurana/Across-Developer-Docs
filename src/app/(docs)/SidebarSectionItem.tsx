'use client';

import { useMemo } from 'react';
import { SidebarItem, type SidebarComponents } from 'fumadocs-ui/components/layout/sidebar';
import { useTreeContext } from 'fumadocs-ui/contexts/tree';
import { usePathname } from 'fumadocs-core/framework';
import type * as PageTree from 'fumadocs-core/page-tree';

function buildSectionMap(root: PageTree.Root, segment: string) {
  const map = new Map<string, number>();
  if (!segment) return map;

  const folder = root.children.find(
    (child) =>
      child.type === 'folder' &&
      child.root &&
      (child.index?.url?.startsWith(`/${segment}`) ?? false),
  ) as PageTree.Folder | undefined;

  if (!folder) return map;

  const pages: PageTree.Item[] = [];
  if (folder.index) pages.push(folder.index);

  function collect(nodes: PageTree.Node[]) {
    for (const node of nodes) {
      if (node.type === 'page') {
        pages.push(node);
      } else if (node.type === 'folder') {
        if (node.index) pages.push(node.index);
        collect(node.children);
      }
    }
  }

  collect(folder.children);

  pages.forEach((page, idx) => {
    map.set(page.url, idx + 1);
  });

  return map;
}

export const SidebarSectionItem: SidebarComponents['Item'] = ({ item }) => {
  const { root } = useTreeContext();
  const pathname = usePathname();
  const segment = useMemo(
    () => pathname.split('/').filter(Boolean)[0] ?? '',
    [pathname],
  );
  const sectionMap = useMemo(() => buildSectionMap(root, segment), [root, segment]);
  const section = sectionMap.get(item.url);

  return (
    <div className="flex flex-col gap-1">
      {section ? (
        <p className="text-[11px] font-semibold tracking-wide text-fd-muted-foreground">
          Section {section}
        </p>
      ) : null}
      <SidebarItem href={item.url} icon={item.icon}>
        {item.name}
      </SidebarItem>
    </div>
  );
};
