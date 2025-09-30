sh/bin/bash

# 检查JDK版本
echo "检查JDK版本..."
java -version

# 获取Java版本号
JAVA_VERSION=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}')
JAVA_MAJOR_VERSION=$(echo $JAVA_VERSION | cut -d'.' -f1)

# 如果是Java 1.8，则实际版本是8
if [[ $JAVA_MAJOR_VERSION == "1" ]]; then
    JAVA_MAJOR_VERSION=$(echo $JAVA_VERSION | cut -d'.' -f2)
fi

echo "检测到Java版本: $JAVA_VERSION (主版本: $JAVA_MAJOR_VERSION)"

# 检查版本是否符合要求
if [[ $JAVA_MAJOR_VERSION -lt 8 ]]; then
    echo "错误: 需要JDK 8或更高版本"
    exit 1
elif [[ $JAVA_MAJOR_VERSION -lt 11 ]]; then
    echo "警告: 推荐使用JDK 11或17版本，当前使用的是JDK $JAVA_MAJOR_VERSION"
fi

# 启动MySQL容器
echo "启动MySQL容器..."
bash ./start-mysql.sh

# 等待MySQL启动
echo "等待MySQL启动..."
sleep 10

# 初始化数据库
echo "初始化数据库..."
chmod +x init-db.sh
./init-db.sh

# 使用Maven构建和启动应用
echo "构建和启动Spring Boot应用..."
/Users/ouyangshourui/maven/apache-maven-3.9.11/bin/mvn clean spring-boot:run