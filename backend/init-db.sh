#!/bin/bash

# 等待MySQL服务启动
echo "等待MySQL服务启动..."
while ! docker exec some-mysql mysqladmin ping -h"localhost" --silent; do
    sleep 1
done

# 执行SQL脚本初始化数据库
echo "初始化数据库结构..."
docker exec -i some-mysql mysql -uroot -proot data_management <<EOF
CREATE TABLE IF NOT EXISTS departments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入示例数据（如果表为空）
INSERT INTO departments (name, code, description)
SELECT * FROM (
    SELECT '研发部' AS name, 'RD001' AS code, '负责产品研发和技术创新' AS description UNION ALL
    SELECT '市场部', 'MK001', '负责市场营销和品牌推广' UNION ALL
    SELECT '销售部', 'SL001', '负责产品销售和客户关系维护' UNION ALL
    SELECT '人力资源部', 'HR001', '负责人员招聘、培训和绩效管理' UNION ALL
    SELECT '财务部', 'FN001', '负责财务管理和预算控制' UNION ALL
    SELECT '行政部', 'AD001', '负责日常行政事务和后勤保障' UNION ALL
    SELECT '客服部', 'CS001', '负责客户服务和售后支持' UNION ALL
    SELECT '法务部', 'LG001', '负责法律事务和合规管理' UNION ALL
    SELECT '质量控制部', 'QC001', '负责产品质量控制和品质保证' UNION ALL
    SELECT '战略规划部', 'SP001', '负责企业战略规划和发展方向'
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM departments);
EOF

echo "数据库初始化完成"