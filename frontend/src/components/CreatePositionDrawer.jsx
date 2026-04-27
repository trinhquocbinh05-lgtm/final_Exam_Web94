import React, { useState } from 'react';
import { Drawer, Form, Input, Button, Switch, message, Space } from 'antd';
import positionApi from '../api/positionApi';

const CreatePositionDrawer = ({ visible, onClose, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const res = await positionApi.create(values);
            if (res.success) {
                message.success('Tạo vị trí công tác thành công');
                form.resetFields();
                onClose();
                if (onSuccess) onSuccess();
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Có lỗi xảy ra khi tạo vị trí');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Drawer
            title="Tạo mới vị trí công tác"
            width={400}
            onClose={onClose}
            open={visible}
            styles={{ body: { paddingBottom: 80 } }}
            extra={
                <Space>
                    <Button onClick={onClose}>Hủy</Button>
                    <Button type="primary" onClick={() => form.submit()} loading={loading}>
                        Lưu
                    </Button>
                </Space>
            }
        >
            <Form layout="vertical" form={form} onFinish={onFinish} initialValues={{ isActive: true }}>
                <Form.Item 
                    name="name" 
                    label="Tên vị trí" 
                    rules={[{ required: true, message: 'Vui lòng nhập tên vị trí' }]}
                >
                    <Input placeholder="VD: Giáo viên bộ môn" />
                </Form.Item>
                <Form.Item 
                    name="code" 
                    label="Mã vị trí" 
                    rules={[{ required: true, message: 'Vui lòng nhập mã vị trí' }]}
                >
                    <Input placeholder="VD: GVBM" />
                </Form.Item>
                <Form.Item name="des" label="Mô tả">
                    <Input.TextArea rows={4} placeholder="Nhập mô tả cho vị trí này" />
                </Form.Item>
                <Form.Item name="isActive" label="Trạng thái" valuePropName="checked">
                    <Switch checkedChildren="Hoạt động" unCheckedChildren="Không hoạt động" />
                </Form.Item>
            </Form>
        </Drawer>
    );
};

export default CreatePositionDrawer;
