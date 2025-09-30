#!/bin/bash

# 等待MySQL服务启动
echo "等待MySQL服务启动..."
while ! docker exec data-management-mysql mysqladmin ping -h"localhost" --silent; do
    sleep 1
done

# 确保数据库使用UTF-8编码
echo "设置数据库字符集..."
docker exec -i data-management-mysql mysql -uroot -proot -e "ALTER DATABASE data_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 执行SQL脚本初始化数据库
echo "初始化数据库结构..."
docker exec -i data-management-mysql mysql -uroot -proot --default-character-set=utf8mb4 data_management <<EOF
CREATE TABLE IF NOT EXISTS departments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 设置客户端连接字符集
SET NAMES utf8mb4;

-- Insert sample data (if table is empty)
INSERT INTO departments (name, code, description)
SELECT * FROM (
    SELECT 'R&D Department' AS name, 'RD001' AS code, 'Responsible for product development and technological innovation' AS description UNION ALL
    SELECT 'Marketing Department', 'MK001', 'Responsible for marketing and brand promotion' UNION ALL
    SELECT 'Sales Department', 'SL001', 'Responsible for product sales and customer relationship management' UNION ALL
    SELECT 'Human Resources', 'HR001', 'Responsible for recruitment, training and performance management' UNION ALL
    SELECT 'Finance Department', 'FN001', 'Responsible for financial management and budget control' UNION ALL
    SELECT 'Administration Department', 'AD001', 'Responsible for daily administrative affairs and logistics support' UNION ALL
    SELECT 'Customer Service', 'CS001', 'Responsible for customer service and after-sales support' UNION ALL
    SELECT 'Legal Department', 'LG001', 'Responsible for legal affairs and compliance management' UNION ALL
    SELECT 'Quality Control', 'QC001', 'Responsible for product quality control and assurance' UNION ALL
    SELECT 'Strategic Planning', 'SP001', 'Responsible for corporate strategy planning and development direction'
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM departments);
EOF

echo "数据库初始化完成"