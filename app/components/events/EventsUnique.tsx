'use client';
import { useEffect, useState } from 'react';
import { Card, Descriptions, Image, Spin, Alert, Button, Space, ConfigProvider, theme } from 'antd';
import { 
  CalendarOutlined, 
  EnvironmentOutlined, 
  TeamOutlined, 
  DollarOutlined,
  ClockCircleOutlined,
  EditOutlined,
  ArrowLeftOutlined,
  QrcodeOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import eventsService from '../../services/eventsService';
import { Event } from '../../services/eventsService';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../providers/ThemeProvider';

export default function EventsUnique({ props }: { props: { id: string } }) {
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { theme: currentTheme } = useTheme();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const res = await eventsService.getById(props.id);
        setEvent(res);
      } catch (err) {
        setError('Failed to load event details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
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
        <Spin size="large" description="Loading event details..." />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="p-6">
        <Alert
          message="Error"
          description={error || 'Event not found'}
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
            Back to Events
          </Button>

          <Card
            title={
              <Space>
                <CalendarOutlined />
                <span className="text-gray-900 dark:text-gray-100">Event Details</span>
              </Space>
            }
            extra={
              <Button 
                type="primary" 
                icon={<EditOutlined />}
                onClick={() => router.push(`/events/edit/${event.id}`)}
              >
                Edit Event
              </Button>
            }
            className="bg-white dark:bg-gray-800"
          >
            {event._coverImageUrl && (
              <div className="mb-6 text-center">
                <Image
                  src={event._coverImageUrl}
                  alt={event._title}
                  width={300}
                  style={{ borderRadius: '8px' }}
                />
              </div>
            )}

            <Descriptions bordered column={{ xl: 1 }}>
              <Descriptions.Item label="ID">{event.id}</Descriptions.Item>
              <Descriptions.Item label="Title">
                <Space>
                  <CalendarOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{event._title}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Module Number">
                <Space>
                  <InfoCircleOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{event._moduleNumber}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Description">
                <span className="text-gray-900 dark:text-gray-100">{event._description || 'No description provided'}</span>
              </Descriptions.Item>
              <Descriptions.Item label="Location">
                <Space orientation="vertical" size="small">
                  <Space>
                    <EnvironmentOutlined />
                    <span className="text-gray-900 dark:text-gray-100">{event._location.locationName}</span>
                  </Space>
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{event._location.address}</span>
                  <span className="text-gray-600 dark:text-gray-400 text-xs">
                    Lat: {event._location.latitude}, Lng: {event._location.longitude}
                  </span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Start Time">
                <Space>
                  <ClockCircleOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatDate(event._startsAt)}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="End Time">
                <Space>
                  <ClockCircleOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatDate(event._endsAt)}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Capacity">
                <Space>
                  <TeamOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{event._capacity} attendees</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Price">
                <Space>
                  <DollarOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatPrice(event._price)}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Check-in Radius">
                <Space>
                  <EnvironmentOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{event._checkinRadiusMeters} meters</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="QR Secret">
                <Space>
                  <QrcodeOutlined />
                  <span className="text-gray-900 dark:text-gray-100 font-mono text-sm">{event._qrSecret}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Created At">
                <Space>
                  <ClockCircleOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatDate(event.createdAt)}</span>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Updated At">
                <Space>
                  <ClockCircleOutlined />
                  <span className="text-gray-900 dark:text-gray-100">{formatDate(event.updatedAt)}</span>
                </Space>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Space>
      </div>
    </ConfigProvider>
  );
}
