# soutui 项目技术文档

下载文件：`docs/技术文档.docx`

## 1. 概述
本项目为基于 Django 的后端服务，提供酒店信息查询、对话流式接口（SSE）以及音频语音交互（ASR/TTS）的 WebSocket 接入，并对接腾讯云智能对话/语音能力。

## 2. 技术栈
### 2.1 后端框架
- Django 5.x
- Django REST Framework（REST API）

### 2.2 实时通信
- Django Channels（ASGI）
- WebSocket（语音交互）
- SSE（聊天流式输出）

### 2.3 数据与缓存
- MySQL（业务数据）
- Redis（缓存、限流、会话取消标记）

### 2.4 第三方与基础库
- 腾讯云 ASR/TTS
- 腾讯云对话服务（ADP SSE）
- httpx
- requests
- websockets
- django-redis
- django-cors-headers
- python-dotenv

## 3. 架构
### 3.1 总体架构
客户端通过 HTTP 调用 REST API 或通过 WebSocket 进行语音交互。服务端基于 ASGI 同时支持 HTTP 与 WebSocket，HTTP 侧提供酒店查询与聊天流式接口，WebSocket 侧负责语音 ASR/TTS 与智能体交互。

### 3.2 关键组件
- API 层：Django REST Framework 提供酒店查询、聊天流式接口等 HTTP 端点。
- WebSocket 层：Channels + ASGI 处理语音流与多轮对话。
- 业务服务层：酒店查询、流式对话转发、用量记录。
- 数据层：MySQL 存储酒店/会话/用量等结构化数据；Redis 提供缓存与限流。
- 外部集成：腾讯云 ASR/TTS WebSocket、ADP SSE 对话能力。

## 4. 功能模块
### 4.1 酒店信息查询
提供基于酒店名称的查询接口，返回酒店基础信息与房型报价，支持多酒店批量查询。

### 4.2 对话流式接口（SSE）
将客户端请求转发到腾讯云 ADP SSE 接口，并把上游流式结果原样转发给客户端，支持取消会话。

### 4.3 会话取消
在 Redis 中写入取消标记，流式读取时检测并提前终止输出。

### 4.4 语音识别（ASR）
WebSocket 接收 PCM 音频流并转发至腾讯云 ASR，实时回传识别中间结果与最终文本。

### 4.5 语音合成（TTS）
基于腾讯云 TTS 将文本流式合成为音频并通过 WebSocket 回传，支持中断与打断播报。

### 4.6 智能体交互
将识别到的文本或直接输入的文本发送至腾讯云 ADP 对话服务，支持文本或语音回复模式。

## 5. 关键数据模型
### 5.1 酒店数据
- Hotel
- HotelRoomOffer

### 5.2 会话与用量
- ConversationSession
- Message
- UsageRecord

### 5.3 API 客户端
- ApiClient

## 6. 部署与运行提示
通过环境变量配置数据库、Redis、腾讯云相关密钥与 ADP 地址；ASGI 应用由 Channels 提供 WebSocket 能力，可使用 Daphne/Uvicorn 运行。