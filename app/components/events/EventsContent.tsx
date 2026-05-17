'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, Dropdown, Modal } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined, MoreOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import eventsService from '../../services/eventsService';
import { Event } from '../../services/eventsService';
import Table from '../table';

export default function EventsContent() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['events', page, pageSize],
    queryFn: () => eventsService.getAll({ page, limit: pageSize }),
  });

  const handleView = (record: Event) => {
    console.log('View event:', record);
    // TODO: Implement view modal
  };

  const handleEdit = (record: Event) => {
    console.log('Edit event:', record);
    // TODO: Implement edit modal
  };

  const handleDelete = (record: Event) => {
    setSelectedEvent(record);
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (selectedEvent) {
      try {
        await eventsService.delete(selectedEvent.id);
        setDeleteModalVisible(false);
        setSelectedEvent(null);
        // TODO: Invalidate query to refresh data
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };

  const getActionMenu = (record: Event): MenuProps => ({
    items: [
      {
        key: 'view',
        label: 'Visualizar',
        icon: <EyeOutlined />,
        onClick: () => handleView(record),
      },
      {
        key: 'edit',
        label: 'Editar',
        icon: <EditOutlined />,
        onClick: () => handleEdit(record),
      },
      {
        type: 'divider',
      },
      {
        key: 'delete',
        label: 'Excluir',
        icon: <DeleteOutlined />,
        danger: true,
        onClick: () => handleDelete(record),
      },
    ],
  });

  const columns = [
    {
      title: 'Título',
      dataIndex: '_title' as keyof Event,
      key: '_title',
    },
    {
      title: 'Módulo',
      dataIndex: '_moduleNumber' as keyof Event,
      key: '_moduleNumber',
    },
    {
      title: 'Local',
      dataIndex: '_location' as keyof Event,
      key: '_location',
      render: (location: any) => location?.locationName || '-',
    },
    {
      title: 'Início',
      dataIndex: '_startsAt' as keyof Event,
      key: '_startsAt',
      render: (date: string) => new Date(date).toLocaleDateString('pt-BR'),
    },
    {
      title: 'Capacidade',
      dataIndex: '_capacity' as keyof Event,
      key: '_capacity',
    },
    {
      title: 'Preço',
      dataIndex: '_price' as keyof Event,
      key: '_price',
      render: (price: any) => `R$ ${(price.cents / 100).toFixed(2)}`,
    },
    {
      title: 'Ações',
      key: 'actions',
      render: (_: any, record: Event) => (
        <Dropdown menu={getActionMenu(record)} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Eventos</h1>
        <Button type="primary" icon={<PlusOutlined />}>
          Novo Evento
        </Button>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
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

      <Modal
        title="Confirmar Exclusão"
        open={deleteModalVisible}
        onOk={confirmDelete}
        onCancel={() => {
          setDeleteModalVisible(false);
          setSelectedEvent(null);
        }}
        okText="Excluir"
        cancelText="Cancelar"
        okButtonProps={{ danger: true }}
      >
        <p>Tem certeza que deseja excluir o evento "{selectedEvent?._title}"?</p>
      </Modal>
    </div>
  );
}
