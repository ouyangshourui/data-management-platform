#!/bin/bash

# 检查并删除已存在的MySQL容器
echo "清理现有MySQL容器..."
docker rm -f data-management-mysql 2>/dev/null || true

# 启动MySQL容器
echo "启动MySQL容器..."
docker-compose -f docker-compose.yml up -d mysql

# 等待MySQL就绪
echo "等待MySQL服务启动..."
while ! docker exec data-management-mysql mysqladmin ping -h"localhost" --silent; do
    sleep 1
done

# 初始化数据库
echo "初始化数据库..."
cd backend && ./init-db.sh && cd ..

# 启动后端服务
echo "启动后端服务..."
# 环境变量配置（已移除对bash_profile的依赖）
cd backend && mvn spring-boot:run &

# 启动前端服务
echo "启动前端服务..."
cd frontend && npm start &

# 等待所有服务启动
echo "所有服务正在启动中..."
wait

echo "系统启动完成！后端访问 http://localhost:5800，前端访问 http://localhost:3000"