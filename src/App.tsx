import React, { useState, useEffect } from 'react';
import { Layout, Typography, Button, Row, Col, message, Modal } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { v4 as uuidv4 } from 'uuid';
import AdCard from './components/AdCard';
import AdModal from './components/AdModal';
import type { Ad } from './types';
import { getAds, addAd, updateAd, deleteAd } from './utils/storage';
import { sortAds } from './utils/ranking';
import './App.css';

const { Header, Content } = Layout;
const { Title } = Typography;

const App: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'copy'>('create');
  const [currentAd, setCurrentAd] = useState<Ad | undefined>(undefined);

  const refreshAds = () => {
    const loadedAds = getAds();
    const sortedAds = sortAds(loadedAds);
    setAds(sortedAds);
  };

  useEffect(() => {
    refreshAds();
  }, []);

  const handleCreate = () => {
    setModalMode('create');
    setCurrentAd(undefined);
    setIsModalVisible(true);
  };

  const handleEdit = (ad: Ad) => {
    setModalMode('edit');
    setCurrentAd(ad);
    setIsModalVisible(true);
  };

  const handleCopy = (ad: Ad) => {
    setModalMode('copy');
    // Copying creates a new ad based on the existing one, but it's a new entity.
    // We pass the data to the form, but when saving it will be a new ID.
    setCurrentAd(ad);
    setIsModalVisible(true);
  };

  const handleDelete = (ad: Ad) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除广告 "${ad.title}" 吗？`,
      onOk: () => {
        deleteAd(ad.id);
        message.success('删除成功');
        refreshAds();
      },
    });
  };

  const handleClick = (ad: Ad) => {
    // Open landing page
    window.open(ad.landingUrl, '_blank');
    
    // Increment clicks
    const updatedAd = { ...ad, clicks: ad.clicks + 1 };
    updateAd(updatedAd);
    
    // Refresh list (re-sort)
    refreshAds();
  };

  const handleModalSubmit = (values: Omit<Ad, 'id' | 'clicks'>) => {
    if (modalMode === 'create' || modalMode === 'copy') {
      const newAd: Ad = {
        ...values,
        id: uuidv4(),
        clicks: 0, // New ads start with 0 clicks
      };
      addAd(newAd);
      message.success('创建成功');
    } else if (modalMode === 'edit' && currentAd) {
      const updatedAd: Ad = {
        ...currentAd,
        ...values,
      };
      updateAd(updatedAd);
      message.success('更新成功');
    }
    setIsModalVisible(false);
    refreshAds();
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', padding: '0 24px', boxShadow: '0 2px 8px #f0f1f2', zIndex: 1 }}>
        <Title level={3} style={{ margin: 0 }}>Mini广告墙</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          新增广告
        </Button>
      </Header>
      <Content style={{ padding: '24px', background: '#f0f2f5' }}>
        <Row gutter={[16, 16]}>
          {ads.map((ad) => (
            <Col xs={24} sm={12} md={8} lg={6} key={ad.id}>
              <AdCard
                ad={ad}
                onEdit={handleEdit}
                onCopy={handleCopy}
                onDelete={handleDelete}
                onClick={handleClick}
              />
            </Col>
          ))}
        </Row>
      </Content>
      <AdModal
        visible={isModalVisible}
        mode={modalMode}
        initialValues={currentAd}
        onCancel={() => setIsModalVisible(false)}
        onSubmit={handleModalSubmit}
      />
    </Layout>
  );
};

export default App;

