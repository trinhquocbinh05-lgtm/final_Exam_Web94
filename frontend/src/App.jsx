import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { UserOutlined, SettingOutlined } from '@ant-design/icons';
import TeacherList from './components/TeacherList';
import PositionList from './components/PositionList';

const { Header, Content, Sider } = Layout;

const AppLayout = () => {
  const location = useLocation();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible theme="light">
        <div style={{ height: 32, margin: 16, background: 'rgba(0, 0, 0, 0.1)', borderRadius: 6, textAlign: 'center', lineHeight: '32px', fontWeight: 'bold' }}>
          Quản lý giáo viên
        </div>
        <Menu 
          theme="light" 
          mode="inline" 
          selectedKeys={[location.pathname]}
          items={[
            {
              key: '/teachers',
              icon: <UserOutlined />,
              label: <Link to="/teachers">Giáo viên</Link>,
            },
            {
              key: '/positions',
              icon: <SettingOutlined />,
              label: <Link to="/positions">Vị trí công tác</Link>,
            },
          ]}
        />
      </Sider>
      <Layout className="site-layout">
        <Header className="site-layout-background" style={{ padding: 0, background: '#fff', borderBottom: '1px solid #f0f0f0' }} />
        <Content style={{ margin: '16px' }}>
          <Routes>
            <Route path="/" element={<TeacherList />} />
            <Route path="/teachers" element={<TeacherList />} />
            <Route path="/positions" element={<PositionList />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
};

const App = () => {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
};

export default App;
