'use client';
import { useEffect, useState } from 'react';
import { Card, Descriptions, Badge, Image, Spin, Alert, Button, Space, ConfigProvider, theme } from 'antd';
import { 
  ShoppingOutlined, 
  DollarOutlined, 
  TagOutlined, 
  ClockCircleOutlined,
  EditOutlined,
  ArrowLeftOutlined
} from '@ant-design/icons';
import productsService from '../../services/productsService';
import { Product } from '../../services/productsService';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../providers/ThemeProvider';

export default function ProductUnique({ props }: { props: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { theme: currentTheme } = useTheme();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await productsService.getById(props.id);
        setProduct(res);
      } catch (err) {
        setError('Failed to load product details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [props.id]);

  const formatPrice = (price: { cents: number }) => {
    return (price.cents / 100).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <Spin size="large" description="Loading product details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="p-6">
        <Alert
          message="Error"
          description={error || 'Product not found'}
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: currentTheme === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <div className="p-6">
        <Space orientation="vertical" size="large" className="w-full">
          <Button 
            icon={<ArrowLeftOutlined />} 
            onClick={() => router.back()}
          >
            Back to Products
          </Button>

          <Card
            title={
              <Space>
                <ShoppingOutlined />
                <span className="text-gray-900 dark:text-gray-100">Product Details</span>
              </Space>
            }
            extra={
              <Button 
                type="primary" 
                icon={<EditOutlined />}
                onClick={() => router.push(`/products/edit/${product.id}`)}
              >
                Edit Product
              </Button>
            }
            className="bg-white dark:bg-gray-800"
          >
            {product._imageUrl && (
              <div className="mb-6 text-center">
                <Image
                  src={product._imageUrl}
                  alt={product._name}
                  width={300}
                  style={{ borderRadius: '8px' }}
                />
              </div>
            )}

            <Descriptions bordered column={{ xl: 1 }}>
              <Descriptions.Item label="ID">{product.id}</Descriptions.Item>
              <Descriptions.Item label="Name">
                <Space>
                  <TagOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{product._name}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Description">
                <span className="text-gray-900 dark:text-gray-100">{product._description || 'No description provided'}</span>
              </Descriptions.Item>
              <Descriptions.Item label="Category">
                <Space>
                  <TagOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{product._category}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Price">
                <Space>
                  <DollarOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatPrice(product._price)}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Stock Status">
                <Badge 
                  status={product._inStock ? 'success' : 'error'} 
                  text={product._inStock ? 'In Stock' : 'Out of Stock'}
                />
              </Descriptions.Item>
              <Descriptions.Item label="Created At">
                <Space>
                  <ClockCircleOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatDate(product.createdAt)}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Updated At">
                <Space>
                  <ClockCircleOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatDate(product.updatedAt)}</span>
                </Space>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Space>
      </div>
    </ConfigProvider>
  );
}