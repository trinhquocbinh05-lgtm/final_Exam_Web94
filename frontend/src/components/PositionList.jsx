import React, { useState, useEffect } from 'react';
import { Table, Button, Space, message } from 'antd';
import positionApi from '../api/positionApi';
import CreatePositionDrawer from './CreatePositionDrawer';

const PositionList = () => {
    const [positions, setPositions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [drawerVisible, setDrawerVisible] = useState(false);

    const fetchPositions = async () => {
        setLoading(true);
        try {
            const res = await positionApi.getAll();
            if (res.success) {
                setPositions(res.data);
            }
        } catch (error) {
            message.error('Lỗi khi lấy danh sách vị trí công tác');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPositions();
    }, []);

    const columns = [
        { title: 'Mã Vị Trí', dataIndex: 'code', key: 'code' },
        { title: 'Tên Vị Trí', dataIndex: 'name', key: 'name' },
        { title: 'Mô Tả', dataIndex: 'des', key: 'des' },
        { 
            title: 'Trạng Thái', 
            dataIndex: 'isActive', 
            key: 'isActive',
            render: (isActive) => (isActive ? <span style={{ color: 'green' }}>Hoạt động</span> : <span style={{ color: 'red' }}>Ngừng hoạt động</span>)
        },
    ];

    return (
        <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <h2 style={{ margin: 0 }}>Danh Sách Vị Trí Công Tác</h2>
                <Button type="primary" onClick={() => setDrawerVisible(true)}>
                    Tạo mới vị trí
                </Button>
            </div>
            
            <Table 
                columns={columns} 
                dataSource={positions} 
                rowKey="_id" 
                loading={loading}
                pagination={{ pageSize: 10 }}
                bordered
            />

            <CreatePositionDrawer 
                visible={drawerVisible} 
                onClose={() => setDrawerVisible(false)} 
                onSuccess={fetchPositions} 
            />
        </div>
    );
};

export default PositionList;
