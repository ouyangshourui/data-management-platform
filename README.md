# 数据管理平台

## 项目概述
一个完整的部门数据管理系统，包含：
- 后端：Spring Boot RESTful API
- 前端：React TypeScript界面
- 数据库：MySQL 5.7容器化部署

## 快速启动指南
### 0.一键启动
```bash
sh start-all.sh
```
### 1. 启动后端
```bash
cd backend
./start-mysql.sh  # 启动MySQL容器
./init-db.sh      # 初始化数据库
./start.sh        # 启动Spring Boot应用
```

### 2. 启动前端
```bash
cd frontend
npm install
npm start
```

## 访问地址
- 前端界面: http://localhost:5700
- 后端API: http://localhost:5800/api/departments

## 部署说明

### 生产环境要求
- JDK 17+
- Docker 20.10+
- Node.js 16+
- MySQL 5.7+

### 后端部署
1. 构建JAR包：
```bash
cd backend
./mvnw clean package
```

2. 配置生产环境：
```bash
cp src/main/resources/application.yml src/main/resources/application-prod.yml
# 修改数据库连接等配置
```

3. 启动服务：
```bash
java -jar target/datamanagement-*.jar --spring.profiles.active=prod
```

### 前端部署
1. 构建生产包：
```bash
cd frontend
npm run build
```

2. 使用Nginx部署：
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        root /path/to/frontend/build;
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:8080;
    }
}
```

这是一个前后端分离的数据管理平台，用于部门信息的管理和维护。

## 代码架构

### 技术栈

#### 后端
- Spring Boot 2.7.18
- Spring Data JPA
- MySQL 5.7 (Docker容器)
- Flyway (数据库迁移)
- Maven (构建工具)

#### 前端
- React
- TypeScript
- Ant Design (UI组件库)
- Axios (HTTP客户端)

### 项目目录结构

```
data-management-platform/
├── backend/                      # 后端项目
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/datamanagement/
│   │   │   │   ├── config/       # 配置类
│   │   │   │   ├── controller/   # 控制器
│   │   │   │   ├── exception/    # 异常处理
│   │   │   │   ├── model/        # 实体类
│   │   │   │   ├── repository/   # 数据访问层
│   │   │   │   ├── service/      # 服务层
│   │   │   │   └── DataManagementApplication.java  # 应用入口
│   │   │   └── resources/
│   │   │       ├── db/migration/  # Flyway迁移脚本
│   │   │       └── application.yml  # 应用配置
│   │   └── test/                 # 测试代码
│   ├── pom.xml                   # Maven配置
│   ├── mvnw                      # Maven包装器
│   ├── start.sh                  # 启动脚本
│   └── start-mysql.sh            # MySQL容器启动脚本
└── frontend/                     # 前端项目
    ├── public/                   # 静态资源
    ├── src/
    │   ├── components/           # 组件
    │   ├── pages/                # 页面
    │   ├── services/             # API服务
    │   ├── types/                # TypeScript类型定义
    │   ├── App.tsx               # 应用入口
    │   └── index.tsx             # 渲染入口
    ├── package.json              # NPM配置
    └── tsconfig.json             # TypeScript配置
```

## 功能模块

### 1. 环境与工程配置
- JDK版本检查：启动时自动校验本地JDK版本（推荐JDK 11或17）
- 构建工具：使用指定路径的Maven进行项目构建与管理
- 项目架构：前后端分离架构（后端：Spring Boot；前端：React）

### 2. 后端服务
- 数据库服务：自动启动MySQL 5.7 Docker容器
- 数据初始化：自动创建表结构并插入示例数据
- 部门管理API：提供完整的RESTful API
- API高级功能：数据校验、全局异常处理、操作日志、缓存机制

### 3. 前端界面
- 部门数据列表页：表格形式展示部门列表
- 部门数据编辑页：表单编辑部门信息
- 页面高级功能：实时搜索/过滤、分页、批量操作、操作确认、虚拟滚动、UI/UX反馈

## 启动方法

### 环境要求
- JDK 8+（推荐JDK 11或17）
- Docker
- Node.js 14+
- npm 6+

### 后端启动
1. 进入后端目录：`cd backend`
2. 执行启动脚本：`./start.sh`
   - 脚本会自动检查JDK版本
   - 启动MySQL容器
   - 构建并启动Spring Boot应用

### 前端启动
1. 进入前端目录：`cd frontend`
2. 安装依赖：`npm install`
3. 启动开发服务器：`npm start`
4. 浏览器访问：`http://localhost:3000`

## API接口文档

### 部门管理API

#### 获取部门列表
- **URL**: `/api/departments`
- **方法**: GET
- **参数**:
  - `keyword` (可选): 搜索关键词
  - `page` (可选): 页码，默认0
  - `size` (可选): 每页大小，默认10
  - `sort` (可选): 排序字段，默认id
- **响应**: 
  ```json
  {
    "content": [
      {
        "id": 1,
        "name": "研发部",
        "code": "RD001",
        "description": "负责产品研发和技术创新",
        "createdAt": "2025-09-30T10:00:00",
        "updatedAt": "2025-09-30T10:00:00"
      }
    ],
    "pageable": {
      "pageNumber": 0,
      "pageSize": 10,
      "sort": {
        "sorted": true,
        "unsorted": false,
        "empty": false
      },
      "offset": 0,
      "paged": true,
      "unpaged": false
    },
    "totalElements": 10,
    "totalPages": 1,
    "last": true,
    "size": 10,
    "number": 0,
    "sort": {
      "sorted": true,
      "unsorted": false,
      "empty": false
    },
    "numberOfElements": 10,
    "first": true,
    "empty": false
  }
  ```

#### 获取部门详情
- **URL**: `/api/departments/{id}`
- **方法**: GET
- **参数**: 
  - `id`: 部门ID
- **响应**: 
  ```json
  {
    "id": 1,
    "name": "研发部",
    "code": "RD001",
    "description": "负责产品研发和技术创新",
    "createdAt": "2025-09-30T10:00:00",
    "updatedAt": "2025-09-30T10:00:00"
  }
  ```

#### 创建部门
- **URL**: `/api/departments`
- **方法**: POST
- **请求体**: 
  ```json
  {
    "name": "新部门",
    "code": "NEW001",
    "description": "新部门描述"
  }
  ```
- **响应**: 
  ```json
  {
    "id": 11,
    "name": "新部门",
    "code": "NEW001",
    "description": "新部门描述",
    "createdAt": "2025-09-30T15:30:00",
    "updatedAt": "2025-09-30T15:30:00"
  }
  ```

#### 更新部门
- **URL**: `/api/departments/{id}`
- **方法**: PUT
- **参数**: 
  - `id`: 部门ID
- **请求体**: 
  ```json
  {
    "name": "更新后的部门",
    "code": "UPD001",
    "description": "更新后的描述"
  }
  ```
- **响应**: 
  ```json
  {
    "id": 1,
    "name": "更新后的部门",
    "code": "UPD001",
    "description": "更新后的描述",
    "createdAt": "2025-09-30T10:00:00",
    "updatedAt": "2025-09-30T15:35:00"
  }
  ```

#### 删除部门
- **URL**: `/api/departments/{id}`
- **方法**: DELETE
- **参数**: 
  - `id`: 部门ID
- **响应**: 204 No Content

### web 
<img width="3654" height="1796" alt="image" src="https://github.com/user-attachments/assets/46089697-715a-4472-bf76-fa826c5eb246" />
