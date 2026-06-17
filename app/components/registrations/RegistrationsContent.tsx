'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import registrationsService from '../../services/registrationsService';
import { Registration } from '../../services/registrationsService';
import Table from '../table';

export default function RegistrationsContent() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading } = useQuery({
    queryKey: ['registrations', page, pageSize],
    queryFn: () => registrationsService.getAll({ page, limit: pageSize }),
  });

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id' as keyof Registration,
      key: 'id',
      render: (id: string) => id.slice(0, 8) + '...',
    },
    {
      title: 'Evento ID',
      dataIndex: '_eventId' as keyof Registration,
      key: '_eventId',
      render: (eventId: string) => eventId.slice(0, 8) + '...',
    },
    {
      title: 'Status',
      dataIndex: '_status' as keyof Registration,
      key: '_status',
      render: (status: string) => {
        const statusMap: Record<string, { text: string; color: string }> = {
          pending: { text: 'Pendente', color: 'orange' },
          confirmed: { text: 'Confirmado', color: 'green' },
          rejected: { text: 'Rejeitado', color: 'red' },
          cancelled: { text: 'Cancelado', color: 'gray' },
        };
        const { text, color } = statusMap[status] || { text: status, color: 'gray' };
        return <span style={{ color }}>{text}</span>;
      },
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Inscrições</h1>
        <Button type="primary" icon={<PlusOutlined />}>
          Nova Inscrição
        </Button>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <Table
          data={data?.data || []}
          columns={columns}
          loading={isLoading}
          pagination={
            data
              ? {
                  current: data.page,
                  pageSize: data.limit,
                  total: data.total,
                  onChange: (newPage, newPageSize) => {
                    setPage(newPage);
                    setPageSize(newPageSize);
                  },
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}
