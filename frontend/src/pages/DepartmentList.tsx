import React, { useEffect, useState, useCallback } from 'react';
import { Table, Button, Space, Input, Modal, message } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Department } from '../types/department';
import { getDepartments, deleteDepartment } from '../services/departmentService';
import { Link } from 'react-router-dom';

const DepartmentList: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const fetchDepartments = useCallback(async (page: number = 1, pageSize: number = 10) => {
    setLoading(true);
    try {
      const response = await getDepartments(
        searchText,
        page - 1,
        pageSize
      );
      setDepartments(response.content);
      setPagination({
        current: page,
        pageSize,
        total: response.totalElements,
      });
    } catch (error) {
      message.error('获取部门列表失败');
    } finally {
      setLoading(false);
    }
  }, [searchText]);

  useEffect(() => {
    fetchDepartments();
  }, [searchText, fetchDepartments]);

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个部门吗？',
      okText: '确认',
      cancelText: '取消',
      onOk: async () => {
        try {
          await deleteDepartment(id);
          message.success('删除成功');
          fetchDepartments(pagination.current, pagination.pageSize);
        } catch (error) {
          message.error('删除失败');
        }
      },
    });
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: '部门名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '部门编码',
      dataIndex: 'code',
      key: 'code',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Department) => (
        <Space size="middle">
          <Link to={`/departments/edit/${record.id}`}>
            <Button type="link" icon={<EditOutlined />}>编辑</Button>
          </Link>
          <Button 
            type="link" 
            danger 
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Input
            placeholder="搜索部门名称或编码"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <Link to="/departments/create">
            <Button type="primary" icon={<PlusOutlined />}>新增部门</Button>
          </Link>
        </Space>
      </div>
      <Table
        columns={columns}
        dataSource={departments}
        rowKey="id"
        loading={loading}
        pagination={{
          ...pagination,
          showSizeChanger: true,
          pageSizeOptions: ['10', '20', '50', '100'],
        }}
        onChange={(pagination) => {
          fetchDepartments(pagination.current, pagination.pageSize);
        }}
        locale={{
          emptyText: '暂无部门数据'
        }}
      />
    </div>
  );
};

export default DepartmentList;