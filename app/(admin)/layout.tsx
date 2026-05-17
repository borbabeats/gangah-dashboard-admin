'use client';

import Sidebar from '../components/sidebar';
import Header from '../components/header';
import AuthGuard from '../components/auth/AuthGuard';
import BreadcrumbComponent from '../components/breadcrumb';
import { QueryProvider } from '../providers/QueryProvider';

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <QueryProvider>
        <div className="min-h-screen bg-gray-50">
          <Sidebar />
          <Header />
          <main className="pt-16 lg:pl-64 min-h-screen">
            <div className="p-6">
              <BreadcrumbComponent />
              {children}
            </div>
          </main>
        </div>
      </QueryProvider>
    </AuthGuard>
  );
}
