'use client';

import { usePathname } from 'next/navigation';
import { Breadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';

const routeMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/events': 'Eventos',
  '/products': 'Produtos',
  '/registrations': 'Inscrições',
};

export default function BreadcrumbComponent() {
  const pathname = usePathname();
  
  // Se for a página de login, não mostrar breadcrumb
  if (pathname === '/login') {
    return null;
  }

  const pathSegments = pathname.split('/').filter(Boolean);
  
  const items = [
    {
      title: <HomeOutlined />,
      href: '/dashboard',
    },
    ...pathSegments.map((segment, index) => {
      const path = '/' + pathSegments.slice(0, index + 1).join('/');
      const label = routeMap[path] || segment.charAt(0).toUpperCase() + segment.slice(1);
      
      return {
        title: label,
        href: index === pathSegments.length - 1 ? undefined : path,
      };
    }),
  ];

  return <Breadcrumb items={items} className="mb-4" />;
}