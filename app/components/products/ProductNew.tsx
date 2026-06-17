'use client';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Card, Form, Input, InputNumber, Select, Switch, Button, Space, ConfigProvider, theme, App } from 'antd';
import { 
  ShoppingOutlined, 
  ArrowLeftOutlined,
  SaveOutlined
} from '@ant-design/icons';
import productsService from '../../services/productsService';
import { CreateProductDto } from '../../services/productsService';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../providers/ThemeProvider';

interface ProductFormValues {
  name: string;
  description?: string;
  category: string;
  price: number;
  imageUrl?: string;
  inStock: boolean;
}

export default function ProductNew() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { theme: currentTheme } = useTheme();

  const onFinish = async (values: ProductFormValues) => {
    try {
      setLoading(true);
      
      const productData: CreateProductDto = {
        name: values.name,
        description: values.description || undefined,
        category: values.category,
        price_cents: Math.round(values.price * 100),
        image_url: values.imageUrl || undefined,
        inStock: values.inStock ?? true,
      };

      const response = await productsService.create(productData);
      message.success(response.message);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      router.push('/products');
    } catch (err) {
      message.error('Failed to create product');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <App>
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
                <span className="text-gray-900 dark:text-gray-100">Create New Product</span>
              </Space>
            }
            className="bg-white dark:bg-gray-800"
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              initialValues={{
                inStock: true,
              }}
            >
              <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: 'Please input the product name!' }]}
              >
                <Input placeholder="Enter product name" />
              </Form.Item>

              <Form.Item
                label="Description"
                name="description"
              >
                <Input.TextArea 
                  rows={4} 
                  placeholder="Enter product description" 
                />
              </Form.Item>

              <Form.Item
                label="Category"
                name="category"
                rules={[{ required: true, message: 'Please select the product category!' }]}
              >
                <Select placeholder="Select product category">
                  <Select.Option value="apparel">Aparelho</Select.Option>
                  <Select.Option value="accessories">Acessorios</Select.Option>
                  <Select.Option value="drinkware">Garrafa d&apos;agua</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="Price (BRL)"
                name="price"
                rules={[
                  { required: true, message: 'Please input the product price!' },
                  { type: 'number', min: 0, message: 'Price must be positive!' }
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="0.00"
                  min={0}
                  step={0.01}
                  precision={2}
                  prefix="R$"
                />
              </Form.Item>

              <Form.Item
                label="Image URL"
                name="imageUrl"
              >
                <Input placeholder="https://example.com/image.jpg" />
              </Form.Item>

              <Form.Item
                label="In Stock"
                name="inStock"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item>
                <Space>
                  <Button 
                    type="primary" 
                    htmlType="submit"
                    icon={<SaveOutlined />}
                    loading={loading}
                  >
                    Create Product
                  </Button>
                  <Button onClick={() => router.back()}>
                    Cancel
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </Space>
      </div>
    </ConfigProvider>
    </App>
  );
}