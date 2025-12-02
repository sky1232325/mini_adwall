import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber } from 'antd';
import type { Ad } from '../types';

interface AdModalProps {
  visible: boolean;
  mode: 'create' | 'edit' | 'copy';
  initialValues?: Partial<Ad>;
  onCancel: () => void;
  onSubmit: (values: Omit<Ad, 'id' | 'clicks'>) => void;
}

const AdModal: React.FC<AdModalProps> = ({ visible, mode, initialValues, onCancel, onSubmit }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (mode === 'create') {
        form.resetFields();
      } else {
        form.setFieldsValue(initialValues);
      }
    }
  }, [visible, mode, initialValues, form]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      onSubmit(values);
      form.resetFields();
    });
  };

  const getTitle = () => {
    switch (mode) {
      case 'create': return '新建广告';
      case 'edit': return '编辑广告';
      case 'copy': return '复制广告'; // Copy is essentially creating new but with pre-filled data
      default: return '广告';
    }
  };

  return (
    <Modal
      title={getTitle()}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText={mode === 'edit' ? '更新广告' : '创建广告'}
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="广告标题"
          rules={[{ required: true, message: '请输入广告标题' }]}
        >
          <Input placeholder="请输入广告标题" />
        </Form.Item>
        <Form.Item
          name="publisher"
          label="发布人"
          rules={[{ required: true, message: '请输入发布人' }]}
        >
          <Input placeholder="请输入发布人" />
        </Form.Item>
        <Form.Item
          name="content"
          label="内容文案"
          rules={[{ required: true, message: '请输入内容文案' }]}
        >
          <Input.TextArea rows={4} placeholder="请输入内容文案" />
        </Form.Item>
        <Form.Item
          name="landingUrl"
          label="落地页"
          rules={[
            { required: true, message: '请输入落地页URL' },
            { type: 'url', message: '请输入有效的URL' }
          ]}
        >
          <Input placeholder="请输入落地页URL" />
        </Form.Item>
        <Form.Item
          name="price"
          label="出价"
          rules={[{ required: true, message: '请输入出价' }]}
        >
          <InputNumber style={{ width: '100%' }} min={0} placeholder="请输入出价" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AdModal;
