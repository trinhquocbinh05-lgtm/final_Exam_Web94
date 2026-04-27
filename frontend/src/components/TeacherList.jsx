import React, { useState, useEffect } from 'react';
import { Table, Button, Space, message, Tag } from 'antd';
import teacherApi from '../api/teacherApi';
import CreateTeacherDrawer from './CreateTeacherDrawer';

const TeacherList = () => {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [drawerVisible, setDrawerVisible] = useState(false);
    
    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);

    const fetchTeachers = async (page = 1, limit = 10) => {
        setLoading(true);
        try {
            const res = await teacherApi.getAll({ page, limit });
            if (res.success) {
                setTeachers(res.data);
                setTotal(res.total || res.data.length); // Phụ thuộc vào dữ liệu API trả về
            }
        } catch (error) {
            message.error('Lỗi khi lấy danh sách giáo viên');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeachers(currentPage, pageSize);
    }, [currentPage, pageSize]);

    const handleTableChange = (pagination) => {
        setCurrentPage(pagination.current);
        setPageSize(pagination.pageSize);
    };

    const columns = [
        { title: 'Mã GV', dataIndex: 'code', key: 'code', width: 120 },
        { 
            title: 'Tên', 
            key: 'name',
            render: (_, record) => <strong>{record.userId?.name || 'N/A'}</strong>
        },
        { 
            title: 'Email', 
            key: 'email',
            render: (_, record) => record.userId?.email || 'N/A'
        },
        { 
            title: 'SĐT', 
            key: 'phoneNumber',
            render: (_, record) => record.userId?.phoneNumber || 'N/A'
        },
        { 
            title: 'Địa chỉ', 
            key: 'address',
            render: (_, record) => record.userId?.address || 'N/A',
            ellipsis: true
        },
        { 
            title: 'Vị trí công tác', 
            key: 'positions',
            render: (_, record) => (
                <Space size={[0, 4]} wrap>
                    {record.teacherPositions?.map(pos => (
                        <Tag color="blue" key={pos._id}>{pos.name}</Tag>
                    ))}
                </Space>
            )
        },
        { 
            title: 'Trạng Thái', 
            dataIndex: 'isActive', 
            key: 'isActive',
            width: 130,
            render: (isActive) => (
                <Tag color={isActive ? 'green' : 'red'}>
                    {isActive ? 'Hoạt động' : 'Ngừng hoạt động'}
                </Tag>
            )
        },
    ];

    return (
        <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <h2 style={{ margin: 0 }}>Danh Sách Giáo Viên</h2>
                <Button type="primary" onClick={() => setDrawerVisible(true)}>
                    Tạo mới giáo viên
                </Button>
            </div>
            
            <Table 
                columns={columns} 
                dataSource={teachers} 
                rowKey="_id" 
                loading={loading}
                pagination={{
                    current: currentPage,
                    pageSize: pageSize,
                    total: total,
                    showSizeChanger: true
                }}
                onChange={handleTableChange}
                bordered
                scroll={{ x: 1000 }}
            />

            <CreateTeacherDrawer 
                visible={drawerVisible} 
                onClose={() => setDrawerVisible(false)} 
                onSuccess={() => fetchTeachers(currentPage, pageSize)} 
            />
        </div>
    );
};

export default TeacherList;
