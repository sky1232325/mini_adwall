import React from 'react';
import { Card, Dropdown, type MenuProps, Button, Typography } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import type { Ad } from '../types';

const { Text, Paragraph } = Typography;

interface AdCardProps {
  ad: Ad;
  onEdit: (ad: Ad) => void;
  onCopy: (ad: Ad) => void;
  onDelete: (ad: Ad) => void;
  onClick: (ad: Ad) => void;
}

const AdCard: React.FC<AdCardProps> = ({ ad, onEdit, onCopy, onDelete, onClick }) => {
  const items: MenuProps['items'] = [
    {
      key: 'edit',
      label: '编辑',
      onClick: ({ domEvent }) => {
        domEvent.stopPropagation();
        onEdit(ad);
      },
    },
    {
      key: 'copy',
      label: '复制',
      onClick: ({ domEvent }) => {
        domEvent.stopPropagation();
        onCopy(ad);
      },
    },
    {
      key: 'delete',
      label: '删除',
      danger: true,
      onClick: ({ domEvent }) => {
        domEvent.stopPropagation();
        onDelete(ad);
      },
    },
  ];

  return (
    <Card
      title={ad.title}
      extra={
        <Dropdown menu={{ items }} trigger={['click']}>
          <Button size="small" onClick={(e) => e.stopPropagation()}>
            操作 <DownOutlined />
          </Button>
        </Dropdown>
      }
      hoverable
      onClick={() => onClick(ad)}
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <div>
        <Paragraph type="secondary" style={{ fontSize: '12px', marginBottom: 8 }}>
          发布者: {ad.publisher}
        </Paragraph>
        <Paragraph ellipsis={{ rows: 3, expandable: false }}>
          {ad.content}
        </Paragraph>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, alignItems: 'center' }}>
        <Text type="danger">热度: {ad.clicks}</Text>
        <Text strong>出价: {ad.price}</Text>
      </div>
    </Card>
  );
};

export default AdCard;
