import React, { useEffect, useState, useMemo } from 'react';
import { debounce } from 'lodash';
import { Form, Input, Button, message, Card, Spin, Space } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  getDepartmentById, 
  createDepartment, 
  updateDepartment 
} from '../services/departmentService';
import { Department } from '../types/department';

const DepartmentForm: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const fetchDepartment = React.useCallback(async (id: number) => {
    setLoading(true);
    try {
      const department = await getDepartmentById(id);
      form.setFieldsValue(department);
    } catch (error) {
      message.error('获取部门信息失败');
      navigate('/departments');
    } finally {
      setLoading(false);
    }
  }, [form, navigate]);

  useEffect(() => {
    if (id) {
      setIsEditMode(true);
      fetchDepartment(Number(id));
    }
  }, [id, fetchDepartment]);

  const onFinish = useMemo(() => debounce(async (values: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    try {
      if (isEditMode && id) {
        await updateDepartment(Number(id), values);
        message.success('更新部门成功');
      } else {
        await createDepartment(values);
        message.success('创建部门成功');
      }
      navigate('/departments');
    } catch (error) {
      message.error(isEditMode ? '更新部门失败' : '创建部门失败');
    } finally {
      setLoading(false);
    }
  }, 500), [isEditMode, id, navigate]);

  return (
    <Card 
      title={isEditMode ? '编辑部门' : '新增部门'} 
      bordered={false}
      style={{ maxWidth: 800, margin: '0 auto' }}
    >
      <Spin spinning={loading}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="部门名称"
            name="name"
            rules={[
              { required: true, message: '请输入部门名称' },
              { max: 100, message: '部门名称长度不能超过100个字符' }
            ]}
          >
            <Input placeholder="请输入部门名称" />
          </Form.Item>

          <Form.Item
            label="部门编码"
            name="code"
            rules={[
              { required: true, message: '请输入部门编码' },
              { max: 50, message: '部门编码长度不能超过50个字符' }
            ]}
          >
            <Input placeholder="请输入部门编码" disabled={isEditMode} />
          </Form.Item>

          <Form.Item
            label="描述"
            name="description"
            rules={[
              { max: 500, message: '描述长度不能超过500个字符' }
            ]}
          >
            <Input.TextArea rows={4} placeholder="请输入部门描述" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {isEditMode ? '更新' : '创建'}
              </Button>
              <Button onClick={() => navigate('/departments')}>
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Spin>
    </Card>
  );
};

export default DepartmentForm;