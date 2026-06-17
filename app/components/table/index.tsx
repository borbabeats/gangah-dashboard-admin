'use client';

import { Table as AntTable, TableProps as AntTableProps } from 'antd';

interface TableProps<T> extends Omit<AntTableProps<T>, 'pagination'> {
  data: T[];
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
  };
}

export default function Table<T>({
  data,
  columns,
  loading = false,
  pagination,
  ...restProps
}: TableProps<T>) {
  return (
    <AntTable<T>
      columns={columns}
      dataSource={data}
      loading={loading}
      pagination={
        pagination
          ? {
              current: pagination.current,
              pageSize: pagination.pageSize,
              total: pagination.total,
              onChange: pagination.onChange,
              showSizeChanger: true,
              showTotal: (total) => `Total de ${total} registros`,
            }
          : false
      }
      rowKey={(record) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const id = (record as any).id;
        return id || Math.random().toString();
      }}
      className="dark:text-gray-200"
      {...restProps}
    />
  );
}
