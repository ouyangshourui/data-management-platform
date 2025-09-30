#!/bin/bash

# 检查容器是否已存在
if [ ! "$(docker ps -q -f name=some-mysql)" ]; then
    # 检查容器是否存在但已停止
    if [ "$(docker ps -aq -f status=exited -f name=some-mysql)" ]; then
        echo "发现已停止的some-mysql容器，正在移除..."
        docker rm some-mysql
    fi
    
    echo "启动一个新的 MySQL 5.7 容器..."
    docker run --name some-mysql -p 3306:3306 \
        -e MYSQL_ROOT_PASSWORD=root \
        -e MYSQL_DATABASE=data_management \
        -v /Users/ouyangshourui/Downloads/data/mysql:/var/lib/mysql \
        -d mysql:5.7
    
    echo "MySQL 容器已启动，端口 3306，root 密码为 root"
    echo "数据库名称：data_management"
else
    echo "some-mysql容器已在运行中，跳过启动"
fi