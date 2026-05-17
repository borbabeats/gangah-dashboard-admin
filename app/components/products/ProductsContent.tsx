'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, Dropdown, Modal } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined, MoreOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import productsService from '../../services/productsService';
import { Product } from '../../services/productsService';
import Table from '../table';

export default function ProductsContent() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['products', page, pageSize],
    queryFn: () => productsService.getAll({ page, limit: pageSize }),
  });

  const handleView = (record: Product) => {
    console.log('View product:', record);
    // TODO: Implement view modal
  };

  const handleEdit = (record: Product) => {
    console.log('Edit product:', record);
    // TODO: Implement edit modal
  };

  const handleDelete = (record: Product) => {
    setSelectedProduct(record);
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (selectedProduct) {
      try {
        await productsService.delete(selectedProduct.id);
        setDeleteModalVisible(false);
        setSelectedProduct(null);
        // TODO: Invalidate query to refresh data
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const getActionMenu = (record: Product): MenuProps => ({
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
      title: 'Nome',
      dataIndex: '_name' as keyof Product,
      key: '_name',
    },
    {
      title: 'Categoria',
      dataIndex: '_category' as keyof Product,
      key: '_category',
    },
    {
      title: 'Preço',
      dataIndex: '_price' as keyof Product,
      key: '_price',
      render: (price: any) => `R$ ${(price.cents / 100).toFixed(2)}`,
    },
    {
      title: 'Em Estoque',
      dataIndex: '_inStock' as keyof Product,
      key: '_inStock',
      render: (inStock: boolean) => (inStock ? 'Sim' : 'Não'),
    },
    {
      title: 'Ações',
      key: 'actions',
      render: (_: any, record: Product) => (
        <Dropdown menu={getActionMenu(record)} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <Button type="primary" icon={<PlusOutlined />}>
          Novo Produto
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
          setSelectedProduct(null);
        }}
        okText="Excluir"
        cancelText="Cancelar"
        okButtonProps={{ danger: true }}
      >
        <p>Tem certeza que deseja excluir o produto "{selectedProduct?._name}"?</p>
      </Modal>
    </div>
  );
}
