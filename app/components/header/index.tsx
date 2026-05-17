'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserOutlined, BellOutlined, LogoutOutlined } from '@ant-design/icons';
import { Avatar, Dropdown, Badge } from 'antd';

export default function Header() {
  const router = useRouter();
  const [notificationCount] = useState(3);

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    }
    router.push('/login');
  };

  const menuItems = [
    {
      key: 'profile',
      label: 'Perfil',
      icon: <UserOutlined />,
      onClick: () => console.log('Profile'),
    },
    {
      key: 'logout',
      label: 'Sair',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
      danger: true,
    },
  ];

  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-0 lg:left-64 z-30 transition-all duration-300">
      <div className="h-full flex items-center justify-between px-6">
        {/* Left side - Breadcrumb or page title could go here */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-800">Painel Administrativo</h2>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <Badge count={notificationCount} size="small">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <BellOutlined className="text-gray-600 text-lg" />
            </button>
          </Badge>

          {/* User menu */}
          <Dropdown menu={{ items: menuItems }} placement="bottomRight">
            <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors">
              <Avatar icon={<UserOutlined />} />
              <span className="text-gray-700 font-medium hidden sm:block">Admin</span>
            </div>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
