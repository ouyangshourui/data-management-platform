import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import {
  TeamOutlined,
  HomeOutlined
} from '@ant-design/icons';
import DepartmentList from './pages/DepartmentList';
import DepartmentForm from './pages/DepartmentForm';

const { Header, Content, Footer } = Layout;

const App: React.FC = () => {
  return (
    <Router>
      <Layout className="layout">
        <Header>
          <div className="logo" />
          <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']}>
            <Menu.Item key="1" icon={<HomeOutlined />}>
              <Link to="/">首页</Link>
            </Menu.Item>
            <Menu.Item key="2" icon={<TeamOutlined />}>
              <Link to="/departments">部门管理</Link>
            </Menu.Item>
          </Menu>
        </Header>
        <Content style={{ padding: '0 50px', minHeight: 'calc(100vh - 134px)' }}>
          <div className="site-layout-content" style={{ marginTop: 16 }}>
            <Routes>
              <Route path="/" element={<div>欢迎使用数据管理平台</div>} />
              <Route path="/departments" element={<DepartmentList />} />
              <Route path="/departments/create" element={<DepartmentForm />} />
              <Route path="/departments/edit/:id" element={<DepartmentForm />} />
            </Routes>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          数据管理平台 ©2025
        </Footer>
      </Layout>
    </Router>
  );
};

export default App;