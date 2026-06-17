'use client';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Card, Form, Input, InputNumber, DatePicker, Button, Space, ConfigProvider, theme, App } from 'antd';
import { 
  CalendarOutlined, 
  ArrowLeftOutlined,
  SaveOutlined,
  EnvironmentOutlined,
  TeamOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import eventsService from '../../services/eventsService';
import { CreateEventDto } from '../../services/eventsService';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../providers/ThemeProvider';

interface EventFormValues {
  title: string;
  moduleNumber: number;
  description?: string;
  coverImageUrl?: string;
  locationName: string;
  address: string;
  latitude: string;
  longitude: string;
  startsAt: dayjs.Dayjs;
  endsAt: dayjs.Dayjs;
  capacity: number;
  price: number;
  checkinRadiusMeters: number;
}

export default function EventsNew() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { theme: currentTheme } = useTheme();

  const onFinish = async (values: EventFormValues) => {
    try {
      setLoading(true);
      
      const eventData: CreateEventDto = {
        _title: values.title,
        _moduleNumber: values.moduleNumber,
        _description: values.description || undefined,
        _coverImageUrl: values.coverImageUrl || undefined,
        _location: {
          locationName: values.locationName,
          address: values.address,
          latitude: values.latitude,
          longitude: values.longitude,
        },
        _startsAt: values.startsAt.toISOString(),
        _endsAt: values.endsAt.toISOString(),
        _capacity: values.capacity,
        _price: {
          cents: Math.round(values.price * 100),
        },
        _checkinRadiusMeters: values.checkinRadiusMeters,
      };

      await eventsService.create(eventData);
      message.success('Event created successfully');
      queryClient.invalidateQueries({ queryKey: ['events'] });
      router.push('/events');
    } catch (err) {
      message.error('Failed to create event');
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
            Back to Events
          </Button>

          <Card
            title={
              <Space>
                <CalendarOutlined />
                <span className="text-gray-900 dark:text-gray-100">Create New Event</span>
              </Space>
            }
            className="bg-white dark:bg-gray-800"
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
            >
              <Form.Item
                label="Title"
                name="title"
                rules={[{ required: true, message: 'Please input the event title!' }]}
              >
                <Input placeholder="Enter event title" />
              </Form.Item>

              <Form.Item
                label="Module Number"
                name="moduleNumber"
                rules={[{ required: true, message: 'Please input the module number!' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="1"
                  min={1}
                  precision={0}
                />
              </Form.Item>

              <Form.Item
                label="Description"
                name="description"
              >
                <Input.TextArea 
                  rows={4} 
                  placeholder="Enter event description" 
                />
              </Form.Item>

              <Form.Item
                label="Cover Image URL"
                name="coverImageUrl"
              >
                <Input placeholder="https://example.com/image.jpg" />
              </Form.Item>

              <Card 
                size="small" 
                title={
                  <Space>
                    <EnvironmentOutlined />
                    <span>Location</span>
                  </Space>
                }
                className="mb-4"
              >
                <Form.Item
                  label="Location Name"
                  name="locationName"
                  rules={[{ required: true, message: 'Please input the location name!' }]}
                >
                  <Input placeholder="e.g., Convention Center" />
                </Form.Item>

                <Form.Item
                  label="Address"
                  name="address"
                  rules={[{ required: true, message: 'Please input the address!' }]}
                >
                  <Input placeholder="e.g., 123 Main Street, City" />
                </Form.Item>

                <Space size="large" className="w-full">
                  <Form.Item
                    label="Latitude"
                    name="latitude"
                    rules={[{ required: true, message: 'Please input the latitude!' }]}
                  >
                    <Input placeholder="-23.5505" />
                  </Form.Item>

                  <Form.Item
                    label="Longitude"
                    name="longitude"
                    rules={[{ required: true, message: 'Please input the longitude!' }]}
                  >
                    <Input placeholder="-46.6333" />
                  </Form.Item>
                </Space>
              </Card>

              <Space size="large" className="w-full">
                <Form.Item
                  label="Start Time"
                  name="startsAt"
                  rules={[{ required: true, message: 'Please select the start time!' }]}
                >
                  <DatePicker
                    showTime
                    style={{ width: '100%' }}
                    format="DD/MM/YYYY HH:mm"
                    placeholder="Select start time"
                  />
                </Form.Item>

                <Form.Item
                  label="End Time"
                  name="endsAt"
                  rules={[{ required: true, message: 'Please select the end time!' }]}
                >
                  <DatePicker
                    showTime
                    style={{ width: '100%' }}
                    format="DD/MM/YYYY HH:mm"
                    placeholder="Select end time"
                  />
                </Form.Item>
              </Space>

              <Space size="large" className="w-full">
                <Form.Item
                  label="Capacity"
                  name="capacity"
                  rules={[{ required: true, message: 'Please input the event capacity!' }]}
                >
                  <InputNumber
                    style={{ width: '100%' }}
                    placeholder="100"
                    min={1}
                    precision={0}
                    prefix={<TeamOutlined />}
                  />
                </Form.Item>

                <Form.Item
                  label="Price (BRL)"
                  name="price"
                  rules={[
                    { required: true, message: 'Please input the event price!' },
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
                  label="Check-in Radius (meters)"
                  name="checkinRadiusMeters"
                  rules={[{ required: true, message: 'Please input the check-in radius!' }]}
                >
                  <InputNumber
                    style={{ width: '100%' }}
                    placeholder="100"
                    min={1}
                    precision={0}
                    prefix={<EnvironmentOutlined />}
                  />
                </Form.Item>
              </Space>

              <Form.Item>
                <Space>
                  <Button 
                    type="primary" 
                    htmlType="submit"
                    icon={<SaveOutlined />}
                    loading={loading}
                  >
                    Create Event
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