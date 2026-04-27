import React, { useState, useEffect } from 'react';
import { Drawer, Form, Input, Button, Space, Select, Switch, DatePicker, message, Divider, Card } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import teacherApi from '../api/teacherApi';
import positionApi from '../api/positionApi';

const { Option } = Select;

const CreateTeacherDrawer = ({ visible, onClose, onSuccess }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [positions, setPositions] = useState([]);

    // Fetch vị trí công tác để cho vào dropdown
    useEffect(() => {
        if (visible) {
            positionApi.getAll()
                .then(res => setPositions(res.data || []))
                .catch(() => message.error('Không thể tải danh sách vị trí công tác'));
        }
    }, [visible]);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            // Cần parse thông tin lại phù hợp với backend API bạn thiết kế
            const res = await teacherApi.create(values);
            if (res.success) {
                message.success('Tạo giáo viên thành công');
                form.resetFields();
                onClose();
                if (onSuccess) onSuccess();
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Có lỗi xảy ra khi tạo giáo viên');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Drawer
            title="Tạo mới giáo viên"
            width={720}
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
                
                {/* PHẦN 1: THÔNG TIN CÁ NHÂN */}
                <Divider orientation="left">1. Thông tin cá nhân</Divider>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                    <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}>
                        <Input placeholder="Nhập họ và tên" />
                    </Form.Item>
                    <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ' }]}>
                        <Input placeholder="Nhập email" />
                    </Form.Item>
                    <Form.Item name="phoneNumber" label="Số điện thoại">
                        <Input placeholder="Nhập số điện thoại" />
                    </Form.Item>
                    <Form.Item name="identity" label="CMND/CCCD">
                        <Input placeholder="Nhập CMND/CCCD" />
                    </Form.Item>
                    <Form.Item name="dob" label="Ngày sinh">
                        <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                    </Form.Item>
                    <Form.Item name="address" label="Địa chỉ">
                        <Input placeholder="Nhập địa chỉ" />
                    </Form.Item>
                </div>

                {/* PHẦN 2: THÔNG TIN CÔNG TÁC */}
                <Divider orientation="left">2. Thông tin công tác</Divider>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                    <Form.Item name="teacherPositions" label="Vị trí công tác" rules={[{ required: true, message: 'Vui lòng chọn vị trí công tác' }]}>
                        <Select mode="multiple" placeholder="Chọn vị trí công tác" loading={positions.length === 0}>
                            {positions.map(pos => (
                                <Option key={pos._id} value={pos._id}>{pos.name}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="startDate" label="Ngày bắt đầu">
                        <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                    </Form.Item>
                    <Form.Item name="isActive" label="Trạng thái hoạt động" valuePropName="checked">
                        <Switch checkedChildren="Có" unCheckedChildren="Không" />
                    </Form.Item>
                </div>

                {/* PHẦN 3: HỌC VỊ (Bằng cấp) */}
                <Divider orientation="left">3. Học vị (Bằng cấp)</Divider>
                <Form.List name="degrees">
                    {(fields, { add, remove }) => (
                        <>
                            {fields.map(({ key, name, ...restField }) => (
                                <Card size="small" key={key} style={{ marginBottom: 16, borderColor: '#d9d9d9' }} extra={
                                    <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red', cursor: 'pointer' }} />
                                }>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                                        <Form.Item {...restField} name={[name, 'type']} label="Loại bằng" rules={[{ required: true, message: 'Nhập loại bằng' }]}>
                                            <Input placeholder="VD: Cử nhân, Thạc sĩ..." />
                                        </Form.Item>
                                        <Form.Item {...restField} name={[name, 'school']} label="Trường học" rules={[{ required: true, message: 'Nhập tên trường' }]}>
                                            <Input placeholder="Tên trường học" />
                                        </Form.Item>
                                        <Form.Item {...restField} name={[name, 'major']} label="Chuyên ngành" rules={[{ required: true, message: 'Nhập chuyên ngành' }]}>
                                            <Input placeholder="Chuyên ngành" />
                                        </Form.Item>
                                        <Form.Item {...restField} name={[name, 'year']} label="Năm tốt nghiệp" rules={[{ required: true, message: 'Nhập năm' }]}>
                                            <Input type="number" placeholder="VD: 2020" />
                                        </Form.Item>
                                        <Form.Item {...restField} name={[name, 'isGraduated']} label="Đã tốt nghiệp" valuePropName="checked" initialValue={true}>
                                            <Switch checkedChildren="Rồi" unCheckedChildren="Chưa" />
                                        </Form.Item>
                                    </div>
                                </Card>
                            ))}
                            <Form.Item>
                                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    Thêm bằng cấp mới
                                </Button>
                            </Form.Item>
                        </>
                    )}
                </Form.List>
            </Form>
        </Drawer>
    );
};

export default CreateTeacherDrawer;
