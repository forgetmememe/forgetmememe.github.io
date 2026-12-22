/* AI 全栈开发 · 成长记录数据
   以后要加阶段、改步骤、补代码或知识总结，只改这个文件即可：
   - 每个 phase 是一个阶段，steps 是当时学过的知识点
   - code 是「整理的代码」，source 用 String.raw 保持原样
   - summary 是「知识总结」
   掌握状态会自动存进浏览器 localStorage。 */
window.ROADMAP_DATA = {
  project: 'AI 全栈 · 从新手到老手',
  subtitle: '2022 年 10 月 1 日搭建知识库起，从只会照着教程写 CRUD，到独立交付一套 AI 全栈 RAG 系统——三个月的成长记录。',
  start: '2022-10-01',
  end: '2022-12-31',
  updated: '2022-12-31',
  logs: [
    {
      date: '2022-10-01',
      title: '第一天 · 下定决心',
      body: '不再零散看教程，按 FastAPI → LangGraph → Milvus 一条线系统啃四个月，把每一步都记下来。'
    },
    {
      date: '2022-12-31',
      title: '收官 · 回看四个月',
      body: '从画不出请求链路，到能独立交付一套带检索的问答系统。回头再看，每个踩过的坑都成了经验。'
    }
  ],
  phases: [
    {
      id: 'p0',
      label: 'P0',
      title: '起步 · 看懂全栈架构',
      start: '2022-10-01',
      end: '2022-10-10',
      tags: ['架构', 'FastAPI', '目录设计'],
      goal: '刚起步时连请求链路都画不全。这阶段硬啃：把「浏览器 → Router → Service → LangGraph → 检索 → 大模型」这条链路看懂，再照着搭出空壳仓库。',
      outcome: '一张画明白的架构链路图 + 能跑的空壳前后端 + .env.example',
      steps: [
        { id: 'p0-1', title: '需求拆解：列出 4 类高频知识问题，每类准备 2 条真实文档作为种子语料', detail: '概念解释 / 对比分析 / 流程步骤 / 边界条件', est: '2 h' },
        { id: 'p0-2', title: '画数据流：浏览器 → Router → Service → LangGraph → 检索/重排 → DeepSeek → SSE 回传', detail: '把每一层的输入输出写在图上，后面写代码就不会迷路', est: '1.5 h' },
        { id: 'p0-3', title: '初始化仓库：backend（uv + FastAPI）与 frontend（Vite + React + TS + Ant Design），按五层建目录', detail: 'Router / Service / Repository / Schema / Model 各归其位', est: '2 h' },
        { id: 'p0-4', title: '配置 .env.example（Postgres、DeepSeek、Milvus 连接串）与 README 启动命令', detail: '两套 Postgres DSN 都要写进去', est: '1 h' }
      ],
      code: [
        {
          title: '目录结构',
          file: 'ai-rag-stack/',
          lang: 'text',
          source: String.raw`ai-rag-stack/
├── frontend/                  # React 18 + Vite + TS + Ant Design
│   ├── src/
│   │   ├── api/               # fetch / SSE 封装
│   │   ├── components/        # ChatPanel / MessageList / CitationDrawer
│   │   └── pages/             # ChatPage / KnowledgePage
│   └── Dockerfile
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI 入口，挂载 /api 路由
│   │   ├── core/              # config.py / logging.py
│   │   ├── api/               # Router 层：参数校验与转发
│   │   ├── services/          # Service 层：业务编排、调用 LangGraph
│   │   ├── repositories/      # Repository 层：SQLAlchemy 查询
│   │   ├── schemas/           # Pydantic 请求 / 响应模型
│   │   ├── models/            # SQLAlchemy ORM 模型
│   │   ├── ai/                # LangChain / LangGraph / RAG 代码
│   │   └── db/                # 异步引擎与 Session 依赖
│   ├── scripts/               # 解析、入库、评测脚本
│   └── Dockerfile
├── data/                      # 原始文档 PDF 与解析后的 Markdown
├── deploy/docker-compose.yml
└── .env.example`
        },
        {
          title: 'FastAPI 入口与生命周期',
          file: 'backend/app/main.py',
          lang: 'python',
          source: String.raw`from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings
from app.db.session import engine
from app.ai.graph import get_graph


@asynccontextmanager
async def lifespan(app: FastAPI):
    # 启动时编译 LangGraph 并初始化 Postgres Checkpointer，全进程复用
    app.state.graph = await get_graph()
    yield
    await engine.dispose()


app = FastAPI(title="AI 全栈实战", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api")


@app.get("/api/health")
async def health():
    return {"status": "ok"}`
        },
        {
          title: '集中配置：两套 DSN 与模型参数',
          file: 'backend/app/core/config.py',
          lang: 'python',
          source: String.raw`from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # SQLAlchemy 异步引擎用（postgresql+psycopg://）
    database_url: str = "postgresql+psycopg://app:app@localhost:5432/ai_agent"
    # psycopg 连接池 / LangGraph Checkpointer 用（postgresql://）
    psycopg_dsn: str = "postgresql://app:app@localhost:5432/ai_agent"

    deepseek_api_key: str = ""
    deepseek_base_url: str = "https://api.deepseek.com/v1"
    deepseek_model: str = "deepseek-chat"

    milvus_uri: str = "http://localhost:19530"
    embedding_model: str = "BAAI/bge-m3"
    reranker_model: str = "BAAI/bge-reranker-v2-m3"


settings = Settings()`
        }
      ],
      summary: [
        { title: '分层职责', body: 'Router 只做参数校验与响应组装，Service 编排业务与 AI 流程，Repository 只碰数据库，Schema 与 ORM 模型分离——接口字段和表结构不会互相污染。' },
        { title: '两套 Postgres DSN', body: 'SQLAlchemy 异步引擎必须是 postgresql+psycopg://；psycopg_pool 和 LangGraph Checkpointer 用原生 postgresql://。在配置里同时声明，省得运行时拼接出错。' },
        { title: '为什么选 DeepSeek', body: '它提供 OpenAI 兼容接口，直接套 langchain-openai 的 ChatOpenAI，只改 base_url 和 model，后面换模型或加备用通道成本最低。' },
        { title: '问答场景的底线', body: '知识文档是强领域语料，回答必须能指回「哪份文档的哪一段」。宁可回复「文档未提及」，也不让模型自由发挥。' }
      ]
    },
    {
      id: 'p1',
      label: 'P1',
      title: '入门 · 后端分层与异步数据库',
      start: '2022-10-11',
      end: '2022-10-20',
      tags: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'psycopg'],
      goal: '第一次写异步 ORM，总被 session 和连接池绕晕。这阶段用 SQLAlchemy 2.0 + PostgreSQL 搭出会话、消息、文档三张表，按五层结构跑通会话 CRUD。',
      outcome: '可读写的会话/消息接口 + 第一版 Alembic 迁移',
      steps: [
        { id: 'p1-1', title: '本地起一个 PostgreSQL（docker run postgres:16-alpine），建库 ai_agent', detail: '先把库里外连通，再写代码', est: '0.5 h' },
        { id: 'p1-2', title: '写 db/session.py：create_async_engine + async_sessionmaker，确认 psycopg3 异步驱动可用', detail: '注意 expire_on_commit=False', est: '1.5 h' },
        { id: 'p1-3', title: '定义 ORM 模型：Conversation、Message、Document（带 doc_type、insurer 等元数据）', detail: '一对多关系 + 级联删除', est: '2 h' },
        { id: 'p1-4', title: '按 Repository → Service → Router 顺序写会话 CRUD，用 /docs 逐个测一遍', detail: '依赖注入串起每一层', est: '2.5 h' },
        { id: 'p1-5', title: '接入 Alembic 生成第一版迁移并跑通 upgrade head', detail: '后续改表结构都靠它', est: '1 h' }
      ],
      code: [
        {
          title: '异步引擎与 Session 依赖',
          file: 'backend/app/db/session.py',
          lang: 'python',
          source: String.raw`from collections.abc import AsyncIterator
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import settings

engine = create_async_engine(
    settings.database_url,          # postgresql+psycopg://...
    pool_size=10,
    max_overflow=20,
    pool_pre_ping=True,
    echo=False,
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,         # commit 之后还能继续读对象属性
)


async def get_db() -> AsyncIterator[AsyncSession]:
    async with AsyncSessionLocal() as session:
        yield session`
        },
        {
          title: 'ORM 模型（SQLAlchemy 2.0 风格）',
          file: 'backend/app/models/conversation.py',
          lang: 'python',
          source: String.raw`import uuid
from datetime import datetime

from sqlalchemy import String, Text, ForeignKey, DateTime, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Conversation(Base):
    __tablename__ = "conversations"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title: Mapped[str] = mapped_column(String(120), default="新会话")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
    messages: Mapped[list["Message"]] = relationship(
        back_populates="conversation", cascade="all, delete-orphan"
    )


class Message(Base):
    __tablename__ = "messages"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    conversation_id: Mapped[str] = mapped_column(
        ForeignKey("conversations.id", ondelete="CASCADE"), index=True
    )
    role: Mapped[str] = mapped_column(String(16))          # user / assistant / system
    content: Mapped[str] = mapped_column(Text)
    citations: Mapped[str | None] = mapped_column(Text, nullable=True)  # JSON 字符串
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    conversation: Mapped["Conversation"] = relationship(back_populates="messages")`
        },
        {
          title: 'Repository → Service → Router',
          file: 'backend/app/repositories/conversation_repo.py',
          lang: 'python',
          source: String.raw`from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.conversation import Conversation, Message


class ConversationRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def list(self, limit: int = 20) -> list[Conversation]:
        stmt = select(Conversation).order_by(Conversation.updated_at.desc()).limit(limit)
        return list((await self.db.scalars(stmt)).all())

    async def get(self, conversation_id: str) -> Conversation | None:
        return await self.db.get(Conversation, conversation_id)

    async def create(self, title: str) -> Conversation:
        item = Conversation(title=title)
        self.db.add(item)
        await self.db.commit()
        await self.db.refresh(item)
        return item

    async def add_message(self, conversation_id: str, role: str, content: str) -> Message:
        msg = Message(conversation_id=conversation_id, role=role, content=content)
        self.db.add(msg)
        await self.db.commit()
        await self.db.refresh(msg)
        return msg
`
        },
        {
          title: 'Router 层：只校验与转发',
          file: 'backend/app/api/conversations.py',
          lang: 'python',
          source: String.raw`from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.schemas.conversation import ConversationCreate, ConversationOut
from app.services.conversation_service import ConversationService

router = APIRouter(prefix="/conversations", tags=["conversations"])


def get_service(db: AsyncSession = Depends(get_db)) -> ConversationService:
    return ConversationService(db)


@router.get("", response_model=list[ConversationOut])
async def list_conversations(service: ConversationService = Depends(get_service)):
    return await service.list()


@router.post("", response_model=ConversationOut, status_code=201)
async def create_conversation(
    payload: ConversationCreate,
    service: ConversationService = Depends(get_service),
):
    return await service.create(payload.title)`
        }
      ],
      summary: [
        { title: 'expire_on_commit=False', body: '异步场景下 commit 后访问 ORM 属性会触发隐式 IO，报 MissingGreenlet。关掉过期是最省心的一行配置。' },
        { title: '一次请求一个 Session', body: 'Depends(get_db) 的 yield 依赖会在响应结束后自动关闭 session；Service 里不要随手 commit 半成品，否则失败时很难回滚。' },
        { title: 'ORM 模型 ≠ Pydantic Schema', body: 'ORM 管表结构，Schema 管出入参。混用容易把内部字段（如 citations JSON、软删除标记）泄漏到接口。' },
        { title: '为什么用 psycopg3', body: 'SQLAlchemy 2.0 配 psycopg（postgresql+psycopg://）同一套驱动同时支持同步/异步，比 asyncpg 少维护一套 DSN 心智。' }
      ]
    },
    {
      id: 'p2',
      label: 'P2',
      title: '进阶 · LangGraph 工作流与持久记忆',
      start: '2022-10-21',
      end: '2022-10-30',
      tags: ['LangGraph', 'Checkpointer', 'State', 'AsyncPostgresSaver'],
      goal: '之前连状态图是什么都没概念。这阶段把「分类 → 改写 → 检索 → 重排 → 生成」串成 StateGraph，用 AsyncPostgresSaver 把每轮对话存进 PostgreSQL，实现多轮记忆。',
      outcome: '可多轮续聊的 Agent 图 + PostgreSQL 里的 checkpoint 表',
      steps: [
        { id: 'p2-1', title: '定义 AgentState（messages 用 add_messages reducer），先画出节点与边', detail: '状态里只放「流经节点需要的东西」', est: '1.5 h' },
        { id: 'p2-2', title: '写 classify 条件边：闲聊直接答，知识问题走检索；rewrite 先用规则占位', detail: '先保证图能跑通，再换模型', est: '2 h' },
        { id: 'p2-3', title: '接 AsyncPostgresSaver：单独建 AsyncConnectionPool，await checkpointer.setup() 建表', detail: 'autocommit=True + prepare_threshold=0', est: '2 h' },
        { id: 'p2-4', title: '用 thread_id = conversation_id 跑两轮对话，确认历史能续上', detail: '重启服务后仍能续上才算过', est: '1.5 h' },
        { id: 'p2-5', title: '把编译好的 graph 挂到 app.state.graph，在 FastAPI lifespan 里复用单例', detail: '不要在每次请求里重新 compile', est: '1 h' }
      ],
      code: [
        {
          title: '状态定义',
          file: 'backend/app/ai/state.py',
          lang: 'python',
          source: String.raw`from typing import Annotated, TypedDict
from langchain_core.messages import AnyMessage
from langgraph.graph.message import add_messages


class AgentState(TypedDict):
    messages: Annotated[list[AnyMessage], add_messages]  # 对话历史，自动追加
    question: str          # 本轮用户问题
    intent: str            # knowledge / chat
    rewritten_query: str   # 补全指代后的检索 query
    documents: list[dict]  # 召回 + 重排后的文档片段
    answer: str            # 最终回答`
        },
        {
          title: '状态图 + PostgreSQL Checkpointer',
          file: 'backend/app/ai/graph.py',
          lang: 'python',
          source: String.raw`from typing import Literal

from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver
from psycopg_pool import AsyncConnectionPool

from app.core.config import settings
from app.ai.state import AgentState
from app.ai.nodes import classify, rewrite, retrieve, rerank, generate, smalltalk


def route(state: AgentState) -> Literal["rewrite", "smalltalk"]:
    return "rewrite" if state["intent"] == "knowledge" else "smalltalk"


def build_graph(checkpointer):
    builder = StateGraph(AgentState)
    builder.add_node("classify", classify)
    builder.add_node("rewrite", rewrite)
    builder.add_node("retrieve", retrieve)
    builder.add_node("rerank", rerank)
    builder.add_node("generate", generate)
    builder.add_node("smalltalk", smalltalk)

    builder.add_edge(START, "classify")
    builder.add_conditional_edges(
        "classify", route, {"rewrite": "rewrite", "smalltalk": "smalltalk"}
    )
    builder.add_edge("rewrite", "retrieve")
    builder.add_edge("retrieve", "rerank")
    builder.add_edge("rerank", "generate")
    builder.add_edge("generate", END)
    builder.add_edge("smalltalk", END)
    return builder.compile(checkpointer=checkpointer)


_graph = None


async def get_graph():
    global _graph
    if _graph is None:
        pool = AsyncConnectionPool(
            conninfo=settings.psycopg_dsn,     # postgresql://...
            max_size=20,
            open=False,
            kwargs={"autocommit": True, "prepare_threshold": 0},
        )
        await pool.open()
        checkpointer = AsyncPostgresSaver(pool)
        await checkpointer.setup()             # 首次运行自动建 checkpoint 表
        _graph = build_graph(checkpointer)
    return _graph`
        },
        {
          title: '节点实现：分类 → 改写 → 检索 → 重排 → 生成',
          file: 'backend/app/ai/nodes.py',
          lang: 'python',
          source: String.raw`import json

from langchain_core.messages import HumanMessage, SystemMessage, AIMessage

from app.ai.state import AgentState
from app.ai.llm import llm
from app.ai.retriever import hybrid_retrieve
from app.ai.reranker import rerank_documents


async def classify(state: AgentState) -> dict:
    resp = await llm.ainvoke([
        SystemMessage(content='判断用户问题是否属于知识问答，只输出 JSON：{"intent": "knowledge"} 或 {"intent": "chat"}'),
        HumanMessage(content=state["messages"][-1].content),
    ])
    try:
        intent = json.loads(resp.content)["intent"]
    except Exception:
        intent = "knowledge"          # 解析失败时保守走检索
    return {"intent": intent, "question": state["messages"][-1].content}


async def rewrite(state: AgentState) -> dict:
    # 结合最近几轮历史补全指代： "它怎么配置" → "Docker Compose 怎么配置"
    history = state["messages"][-4:-1]
    resp = await llm.ainvoke([
        SystemMessage(content="把用户问题改写为独立可检索的问题，保留关键名词与专有名词，只输出改写后的问题。"),
        *history,
        HumanMessage(content=state["question"]),
    ])
    return {"rewritten_query": resp.content.strip()}


async def retrieve(state: AgentState) -> dict:
    docs = await hybrid_retrieve(state["rewritten_query"], top_k=20)
    return {"documents": docs}


async def rerank(state: AgentState) -> dict:
    docs = await rerank_documents(state["rewritten_query"], state["documents"], top_k=5)
    return {"documents": docs}


async def generate(state: AgentState) -> dict:
    context = "\n\n".join(
        f"[{i + 1}] {d['product']}：{d['text']}" for i, d in enumerate(state["documents"])
    )
    resp = await llm.ainvoke([
        SystemMessage(content="你是知识库问答助手。只根据给定文档片段回答，引用处标注 [编号]；不确定就直说文档未提及。"),
        HumanMessage(content=f"文档片段：\n{context}\n\n用户问题：{state['question']}"),
    ])
    return {"answer": resp.content, "messages": [AIMessage(content=resp.content)]}


async def smalltalk(state: AgentState) -> dict:
    resp = await llm.ainvoke([
        SystemMessage(content="你是知识库问答助手。遇到寒暄直接回应，并引导用户提出具体的文档问题。"),
        *state["messages"],
    ])
    return {"answer": resp.content, "messages": [AIMessage(content=resp.content)]}`
        }
      ],
      summary: [
        { title: 'add_messages reducer', body: '节点 return {"messages": [AIMessage(...)]} 时会追加而不是覆盖；配合 Checkpointer，同一个 thread 的历史自动累积。' },
        { title: 'thread_id 就是记忆隔离键', body: '传 conversation_id 作为 thread_id，同一会话自动续上历史；不同会话互不串扰。' },
        { title: 'Checkpointer 连接池参数', body: 'psycopg3 连接池需 autocommit=True、prepare_threshold=0；它用原生 postgresql:// DSN，和 SQLAlchemy 的 postgresql+psycopg:// 不是同一个字符串。' },
        { title: '条件边的价值', body: '闲聊不进检索链，既省一次 Embedding + Rerank 的延迟，也避免无关问题被硬塞进文档回答。' }
      ]
    },
    {
      id: 'p3',
      label: 'P3',
      title: '进阶 · 文档解析与切分入库',
      start: '2022-10-31',
      end: '2022-11-09',
      tags: ['MinerU', 'BGE-M3', 'Milvus 2.6', '文档解析'],
      goal: '第一次知道向量检索不是把文档直接塞进去。这阶段用 MinerU 转 Markdown，按中文语义切块，再用 BGE-M3 生成稠密 + 稀疏向量写入 Milvus 2.6。',
      outcome: '解析 → 切块 → 编码 → 入库的完整脚本 + 一批可检索的文档片段',
      steps: [
        { id: 'p3-1', title: '准备 3–5 份文档 PDF（产品手册 / 技术规范 / 常见问答各一份），跑通 MinerU 产出 Markdown', detail: '先看一份输出长什么样，再决定怎么清洗', est: '1.5 h' },
        { id: 'p3-2', title: '读一遍解析结果：去掉页眉页脚与图片占位，保留 ## 章节标题作为层级元数据', detail: '标题层级是后面引用定位的锚点', est: '1.5 h' },
        { id: 'p3-3', title: 'RecursiveCharacterTextSplitter 按 500 / overlap 60 切块，每条带上 doc_id、分类、章节', detail: '中文优先按章节、段落、句子切', est: '1.5 h' },
        { id: 'p3-4', title: 'BGE-M3 一次编码同时拿 dense 与 sparse，Milvus 建 collection 并写入', detail: 'schema 要加 SPARSE_FLOAT_VECTOR 字段', est: '3 h' },
        { id: 'p3-5', title: '用纯稠密检索查 3 个问题，先确认「能搜到」再做混合检索', detail: '把变量拆开，出问题好定位', est: '1 h' }
      ],
      code: [
        {
          title: 'MinerU 解析 PDF',
          file: 'backend/scripts/parse_docs.py',
          lang: 'python',
          source: String.raw`import subprocess
from pathlib import Path

RAW_DIR = Path("data/raw")
OUT_DIR = Path("data/parsed")


def parse_pdf(pdf: Path) -> Path:
    """MinerU 2.x 命令行；1.x 请把 mineru 换成 magic-pdf。"""
    cmd = ["mineru", "-p", str(pdf), "-o", str(OUT_DIR), "-b", "pipeline"]
    subprocess.run(cmd, check=True)
    # 输出位置大致为 OUT_DIR/<文件名>/<版本>/<文件名>.md
    return next(OUT_DIR.rglob(f"{pdf.stem}*.md"))


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for pdf in RAW_DIR.glob("*.pdf"):
        md = parse_pdf(pdf)
        print(pdf.name, "->", md)`
        },
        {
          title: '中文语义切块 + 来源元数据',
          file: 'backend/app/ai/ingest.py',
          lang: 'python',
          source: String.raw`import re
from pathlib import Path
from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=60,
    # 中文优先按章节、段落、句子切，避免把一段内容从中间截断
    separators=["\n## ", "\n### ", "\n\n", "\n", "。", "；", "，", " "],
    length_function=len,
)


def load_chunks(md_path: Path, meta: dict) -> list[dict]:
    text = md_path.read_text(encoding="utf-8")
    text = re.sub(r"!\[.*?\]\(.*?\)", "", text)         # 去掉图片占位
    text = re.sub(r"\n{3,}", "\n\n", text).strip()

    chunks = splitter.split_text(text)
    return [
        {
            "text": chunk.strip(),
            "doc_id": meta["doc_id"],          # 例如：milvus_compose
            "product": meta["product"],        # 例如：Docker Compose
            "category": meta["category"],      # 产品手册 / 技术规范 / 常见问答
            "chunk_index": i,
        }
        for i, chunk in enumerate(chunks)
        if len(chunk.strip()) > 20
    ]`
        },
        {
          title: 'BGE-M3 编码 + Milvus 2.6 混合字段入库',
          file: 'backend/app/ai/vector_store.py',
          lang: 'python',
          source: String.raw`from pymilvus import MilvusClient, DataType
from FlagEmbedding import BGEM3FlagModel

from app.core.config import settings

COLLECTION = "knowledge_chunks"
DIM = 1024

client = MilvusClient(uri=settings.milvus_uri)
embedder = BGEM3FlagModel(settings.embedding_model, use_fp16=True)


def ensure_collection():
    if client.has_collection(COLLECTION):
        return
    schema = MilvusClient.create_schema(auto_id=True, enable_dynamic_field=True)
    schema.add_field("id", DataType.INT64, is_primary=True)
    schema.add_field("dense", DataType.FLOAT_VECTOR, dim=DIM)
    schema.add_field("sparse", DataType.SPARSE_FLOAT_VECTOR)
    schema.add_field("text", DataType.VARCHAR, max_length=4000)
    schema.add_field("doc_id", DataType.VARCHAR, max_length=64)
    schema.add_field("product", DataType.VARCHAR, max_length=128)
    schema.add_field("category", DataType.VARCHAR, max_length=32)

    index_params = client.prepare_index_params()
    index_params.add_index(
        "dense", index_type="HNSW", metric_type="COSINE",
        params={"M": 16, "efConstruction": 200},
    )
    index_params.add_index(
        "sparse", index_type="SPARSE_INVERTED_INDEX", metric_type="IP",
    )
    client.create_collection(COLLECTION, schema=schema, index_params=index_params)


def ingest(chunks: list[dict]) -> int:
    ensure_collection()
    texts = [c["text"] for c in chunks]
    out = embedder.encode(
        texts, return_dense=True, return_sparse=True, return_colbert_vecs=False
    )
    rows = []
    for i, chunk in enumerate(chunks):
        rows.append({
            **chunk,
            "dense": out["dense_vecs"][i].tolist(),
            "sparse": out["lexical_weights"][i],   # {token_id: weight}
        })
    client.upsert(collection_name=COLLECTION, data=rows)
    return len(rows)`
        }
      ],
      summary: [
        { title: 'MinerU 解决什么', body: '把双栏 PDF、表格、标题层级转成结构化 Markdown，比 pdfplumber 纯文本抽取少很多断行噪音，章节标题还能拿来做元数据。' },
        { title: '切块不是越碎越好', body: '500 字左右能保住一段完整内容；60 字 overlap 用来防止答案正好跨在切缝上。分隔符里加上中文句号/分号，避免半句被切开。' },
        { title: '稠密 + 稀疏各管一段', body: '稠密向量管「意思相近」（部署 ≈ 上线），稀疏向量管「字面命中」（文档编号、配置项、命令名），两者必须一起用。' },
        { title: '一个模型喂两种索引', body: 'Milvus 2.6 支持 SPARSE_FLOAT_VECTOR；BGE-M3 同时输出 dense 与 lexical weights，一次前向就够，省一次模型加载和显存。' },
        { title: '元数据是引用展示的根', body: 'doc_id / product / category 入库时就要带齐，后面的过滤表达式和前端引用抽屉都靠它们。' }
      ]
    },
    {
      id: 'p4',
      label: 'P4',
      title: '进阶 · 混合检索与重排',
      start: '2022-11-10',
      end: '2022-11-19',
      tags: ['Milvus', 'RRF', 'Cross-Encoder', '重排'],
      goal: '单路检索命中率总上不去，开始明白「混合」的意义。这阶段用 hybrid_search 并发跑稠密 + 稀疏两路召回，RRF 融合后交给 Cross-Encoder 精排。',
      outcome: 'hybrid_retrieve + rerank_documents 两个可复用函数 + 10 条问题的对比记录',
      steps: [
        { id: 'p4-1', title: '写 AnnSearchRequest 两路请求，RRFRanker(k=60) 融合，top_k=20', detail: '先看融合前后的排序变化', est: '1.5 h' },
        { id: 'p4-2', title: '接 FlagReranker（bge-reranker-v2-m3）做 Cross-Encoder 重排，20 → 5', detail: 'normalize=True 后分数落在 0~1', est: '2 h' },
        { id: 'p4-3', title: '加 product / category 过滤表达式，支持按分类限定检索范围', detail: 'expr 下推到标量过滤', est: '1 h' },
        { id: 'p4-4', title: '找 10 个问题手工对比：纯稠密 vs 混合 vs 混合+重排 的命中情况', detail: '把每条结果记在笔记里', est: '2.5 h' }
      ],
      code: [
        {
          title: '两路召回 + RRF 融合',
          file: 'backend/app/ai/retriever.py',
          lang: 'python',
          source: String.raw`from pymilvus import AnnSearchRequest, RRFRanker

from app.ai.vector_store import client, embedder, COLLECTION


async def hybrid_retrieve(query: str, top_k: int = 20, expr: str | None = None) -> list[dict]:
    out = embedder.encode(
        [query], return_dense=True, return_sparse=True, return_colbert_vecs=False
    )
    dense_vec = out["dense_vecs"][0].tolist()
    sparse_vec = out["lexical_weights"][0]

    dense_req = AnnSearchRequest(
        data=[dense_vec],
        anns_field="dense",
        param={"metric_type": "COSINE", "params": {"ef": 64}},
        limit=top_k,
        expr=expr,
    )
    sparse_req = AnnSearchRequest(
        data=[sparse_vec],
        anns_field="sparse",
        param={"metric_type": "IP"},
        limit=top_k,
        expr=expr,
    )

    results = client.hybrid_search(
        collection_name=COLLECTION,
        reqs=[dense_req, sparse_req],
        ranker=RRFRanker(k=60),       # RRF 只看两路名次，不要求分数同量纲
        limit=top_k,
        output_fields=["text", "doc_id", "product", "category"],
    )
    return [
        {"id": hit["id"], "score": hit["distance"], **hit["entity"]}
        for hit in results[0]
    ]`
        },
        {
          title: 'Cross-Encoder 精排',
          file: 'backend/app/ai/reranker.py',
          lang: 'python',
          source: String.raw`from FlagEmbedding import FlagReranker

from app.core.config import settings

_reranker = FlagReranker(settings.reranker_model, use_fp16=True)


async def rerank_documents(query: str, docs: list[dict], top_k: int = 5) -> list[dict]:
    if not docs:
        return []
    pairs = [[query, d["text"]] for d in docs]
    scores = _reranker.compute_score(pairs, normalize=True)   # 0~1
    ranked = sorted(zip(scores, docs), key=lambda x: x[0], reverse=True)[:top_k]
    return [{**doc, "rerank_score": float(score)} for score, doc in ranked]


# 用法示例：只查技术规范文档
# docs = await hybrid_retrieve("Milvus 怎么配置", expr='category == "技术规范"')`
        }
      ],
      summary: [
        { title: 'RRF 公式', body: 'score = Σ 1 / (k + rank_i)，k 取 60。它只使用名次、不比较原始分数，天然解决 BM25 分和余弦分不在一个量纲的问题。' },
        { title: '两阶段检索分工', body: '召回看「有没有」（Recall），重排看「对不对」（Precision）。Cross-Encoder 要逐对跑 Transformer，太慢，只适合给 20 条候选精排。' },
        { title: '重排分还能做拒答阈值', body: 'Top-1 重排分低于 0.3 时走「文档未提及」分支，比让大模型硬编一个答案可靠得多。' },
        { title: '标量过滤下推', body: 'expr 写在 AnnSearchRequest 上，Milvus 会先按 product / category 过滤再算向量，比查完再筛快很多。' }
      ]
    },
    {
      id: 'p5',
      label: 'P5',
      title: '熟练 · DeepSeek 接入与 SSE 流式',
      start: '2022-11-20',
      end: '2022-11-29',
      tags: ['DeepSeek', 'LangChain', 'SSE', 'FastAPI'],
      goal: '接模型、做流式，第一次体会到「逐 token 输出」的爽感。用 OpenAI 兼容接口接 DeepSeek，让生成节点流式产出，经 FastAPI SSE 推给前端。',
      outcome: 'POST /api/chat/stream 可用，curl 能看到逐 token 输出',
      steps: [
        { id: 'p5-1', title: '用 ChatOpenAI 指向 https://api.deepseek.com/v1，确认 deepseek-chat 能正常 astream', detail: '只改 base_url / model，不换 SDK', est: '1 h' },
        { id: 'p5-2', title: '写 POST /api/chat/stream：StreamingResponse(media_type="text/event-stream")，逐条 yield', detail: '事件格式 token / citations / done / error', est: '2 h' },
        { id: 'p5-3', title: '用 graph.astream(..., stream_mode="messages") 只取 generate 节点的 AIMessageChunk', detail: '按 metadata["langgraph_node"] 过滤', est: '2 h' },
        { id: 'p5-4', title: '流结束后落库：assistant 消息 + citations；客户端断开时及时收尾', detail: 'request.is_disconnected() 检查', est: '1.5 h' },
        { id: 'p5-5', title: 'curl -N 验收事件流格式（data: 行 + 空行分隔）', detail: 'curl -N -X POST http://localhost:8000/api/chat/stream ...', est: '0.5 h' }
      ],
      code: [
        {
          title: 'DeepSeek 模型客户端',
          file: 'backend/app/ai/llm.py',
          lang: 'python',
          source: String.raw`from langchain_openai import ChatOpenAI

from app.core.config import settings

llm = ChatOpenAI(
    model=settings.deepseek_model,          # deepseek-chat
    api_key=settings.deepseek_api_key,
    base_url=settings.deepseek_base_url,    # https://api.deepseek.com/v1
    temperature=0.2,
    streaming=True,
    max_tokens=2048,
)`
        },
        {
          title: 'SSE 流式接口',
          file: 'backend/app/api/chat.py',
          lang: 'python',
          source: String.raw`import json

from fastapi import APIRouter, Depends, Request
from fastapi.responses import StreamingResponse

from app.schemas.chat import ChatRequest
from app.services.chat_service import ChatService, get_chat_service

router = APIRouter(tags=["chat"])


def sse(event: str, data: dict | str) -> str:
    payload = data if isinstance(data, str) else json.dumps(data, ensure_ascii=False)
    return f"event: {event}\ndata: {payload}\n\n"


@router.post("/chat/stream")
async def chat_stream(
    payload: ChatRequest,
    request: Request,
    service: ChatService = Depends(get_chat_service),
):
    async def event_generator():
        try:
            async for item in service.stream_answer(payload.conversation_id, payload.question):
                if await request.is_disconnected():
                    break
                if item["type"] == "token":
                    yield sse("token", {"text": item["text"]})
                elif item["type"] == "citations":
                    yield sse("citations", {"items": item["items"]})
            yield sse("done", "[DONE]")
        except Exception as exc:
            yield sse("error", {"message": str(exc)})

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",      # 告诉 Nginx 不要缓冲 SSE
        },
    )`
        },
        {
          title: 'Service 层：从 LangGraph 取 token 流',
          file: 'backend/app/services/chat_service.py',
          lang: 'python',
          source: String.raw`from langchain_core.messages import HumanMessage, AIMessageChunk

from app.repositories.conversation_repo import ConversationRepository


class ChatService:
    def __init__(self, db, graph):
        self.db = db
        self.graph = graph

    async def stream_answer(self, conversation_id: str, question: str):
        repo = ConversationRepository(self.db)
        await repo.add_message(conversation_id, "user", question)

        config = {"configurable": {"thread_id": conversation_id}}
        answer_parts: list[str] = []

        async for chunk, meta in self.graph.astream(
            {"messages": [HumanMessage(content=question)], "question": question},
            config=config,
            stream_mode="messages",
        ):
            if (
                meta.get("langgraph_node") == "generate"
                and isinstance(chunk, AIMessageChunk)
                and chunk.content
            ):
                answer_parts.append(chunk.content)
                yield {"type": "token", "text": chunk.content}

        answer = "".join(answer_parts)

        # 流结束后再取最终 state 里的 documents，生成引用列表
        state = await self.graph.aget_state(config)
        docs = state.values.get("documents", [])
        citations = [
            {
                "index": i + 1,
                "product": d.get("product"),
                "doc_id": d.get("doc_id"),
                "text": d["text"][:120],
            }
            for i, d in enumerate(docs)
        ]
        await repo.add_message(conversation_id, "assistant", answer)
        yield {"type": "citations", "items": citations}`
        }
      ],
      summary: [
        { title: 'SSE 是什么', body: '基于长连接 HTTP 的单向推送：响应头 text/event-stream，每条事件以 data: 开头、以一个空行结束。比 WebSocket 轻，问答流够用。' },
        { title: 'stream_mode="messages" 要过滤', body: '它会把图里所有模型节点的 token 都吐出来，必须按 metadata["langgraph_node"] == "generate" 过滤，否则 classify 的 JSON 会混进回答。' },
        { title: 'Nginx 缓冲坑', body: 'Nginx 默认 proxy_buffering 开启，SSE 会被攒成一整块再发。后端加 X-Accel-Buffering: no，或 nginx 配 proxy_buffering off;，二选一必做。' },
        { title: '引用最后发一次', body: 'token 事件尽量轻，引用列表在流结束后用 aget_state 读取最终 documents，一次性下发。' },
        { title: 'thread_id 固定', body: 'thread_id 用 conversation_id，重启服务后历史仍在，因为 Checkpointer 存在 PostgreSQL 里而不是内存。' }
      ]
    },
    {
      id: 'p6',
      label: 'P6',
      title: '熟练 · React + Ant Design 前端',
      start: '2022-11-30',
      end: '2022-12-09',
      tags: ['React', 'Ant Design', 'TypeScript', 'SSE'],
      goal: '把后端的能力变成能点的界面。用 Vite + React + TS + Ant Design 搭出会话布局，实现「SSE 流式渲染 + 引用抽屉 + 文档上传」。',
      outcome: '可对话、能看引用来源、能上传文档入库的前端',
      steps: [
        { id: 'p6-1', title: 'Vite 初始化 + 配代理 /api → http://localhost:8000，AntD 暗色主题', detail: 'ConfigProvider theme.darkAlgorithm', est: '1 h' },
        { id: 'p6-2', title: '左侧会话列表（Layout.Sider + List），右侧消息流 + 底部 TextArea 发送', detail: '先把非流式布局搭好', est: '2 h' },
        { id: 'p6-3', title: 'fetch + ReadableStream 解析 SSE，边收边渲染 Markdown 与光标', detail: '注意 TextDecoder 的 stream 选项', est: '2.5 h' },
        { id: 'p6-4', title: '引用角标 [1] 点击弹出 Drawer，展示文档原文与来源文档', detail: '长文档不堆在气泡里', est: '1.5 h' },
        { id: 'p6-5', title: '上传 PDF 走 Upload → POST /api/documents/ingest，显示入库进度', detail: '后端可以包成后台任务', est: '1.5 h' }
      ],
      code: [
        {
          title: 'SSE 客户端：fetch 流式解析',
          file: 'frontend/src/api/chat.ts',
          lang: 'typescript',
          source: String.raw`export type Citation = {
  index: number;
  product: string;
  doc_id: string;
  text: string;
};

export type StreamHandlers = {
  onToken: (text: string) => void;
  onCitations: (items: Citation[]) => void;
  onDone: () => void;
};

export async function streamChat(
  payload: { conversation_id: string; question: string },
  handlers: StreamHandlers,
  signal?: AbortSignal,
) {
  const res = await fetch('/api/chat/stream', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
    body: JSON.stringify(payload),
    signal,
  });
  if (!res.ok || !res.body) throw new Error('stream request failed');

  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const frames = buffer.split('\n\n');
    buffer = frames.pop() ?? '';
    for (const frame of frames) {
      const lines = frame.split('\n');
      const event = lines.find((l) => l.startsWith('event:'))?.slice(6).trim() ?? 'message';
      const data = lines.find((l) => l.startsWith('data:'))?.slice(5).trim();
      if (!data) continue;
      if (event === 'token') handlers.onToken(JSON.parse(data).text);
      else if (event === 'citations') handlers.onCitations(JSON.parse(data).items);
      else if (event === 'done') handlers.onDone();
    }
  }
}`
        },
        {
          title: '对话面板组件',
          file: 'frontend/src/components/ChatPanel.tsx',
          lang: 'tsx',
          source: String.raw`import { useRef, useState } from 'react';
import { Button, Input, Space, Tag, Typography } from 'antd';
import ReactMarkdown from 'react-markdown';

import { streamChat, type Citation } from '../api/chat';

export default function ChatPanel({ conversationId }: { conversationId: string }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [citations, setCitations] = useState<Citation[]>([]);
  const [streaming, setStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const send = async () => {
    if (!question.trim() || streaming) return;
    setAnswer('');
    setCitations([]);
    setStreaming(true);
    abortRef.current = new AbortController();

    await streamChat(
      { conversation_id: conversationId, question },
      {
        onToken: (text) => setAnswer((prev) => prev + text),
        onCitations: setCitations,
        onDone: () => setStreaming(false),
      },
      abortRef.current.signal,
    ).catch(() => setStreaming(false));
  };

  return (
    <div className="chat-panel">
      <Typography.Paragraph>
        <ReactMarkdown>{answer || '输入你的问题…'}</ReactMarkdown>
      </Typography.Paragraph>

      <Space wrap>
        {citations.map((c) => (
          <Tag key={c.index} color="cyan">[{c.index}] {c.product}</Tag>
        ))}
      </Space>

      <Space.Compact style={{ width: '100%', marginTop: 16 }}>
        <Input.TextArea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          autoSize={{ minRows: 1, maxRows: 4 }}
          placeholder="例如：LangGraph 的 Checkpointer 怎么配置？"
        />
        <Button type="primary" loading={streaming} onClick={send}>发送</Button>
      </Space.Compact>
    </div>
  );
}`
        }
      ],
      summary: [
        { title: 'TextDecoder 要加 stream: true', body: '中文一个字 3 字节，可能被切在两个 chunk 之间；不开流式解码会出现乱码。' },
        { title: 'SSE 按空行切帧', body: 'buffer 用 \\n\\n 切，最后一段留在 buffer 里等下一块数据，不能 split 完就丢。' },
        { title: '函数式 setState', body: '流式追加必须写 setAnswer(prev => prev + text)，否则闭包拿到旧值，页面只显示最后一个 token。' },
        { title: 'AntD 管布局，Markdown 交给 react-markdown', body: '引用用 Tag + Drawer，长文档不堆在气泡里，阅读更清爽。' }
      ]
    },
    {
      id: 'p7',
      label: 'P7',
      title: '熟练 · Docker Compose 部署',
      start: '2022-12-10',
      end: '2022-12-19',
      tags: ['Docker', 'Docker Compose', 'Nginx', 'Milvus'],
      goal: '「在我机器上能跑」和「一条命令拉起」是两码事。用一个 docker compose up -d 拉起前后端、PostgreSQL 和 Milvus，解决健康检查与 SSE 代理缓冲。',
      outcome: '一条命令启动的全栈环境 + README 端口表与排错清单',
      steps: [
        { id: 'p7-1', title: '写 backend Dockerfile（python:3.12-slim + uv）与 frontend 多阶段构建 + Nginx', detail: '前端构建产物丢进 nginx:alpine', est: '1.5 h' },
        { id: 'p7-2', title: 'compose 编排 Postgres + etcd + MinIO + Milvus standalone，配 healthcheck', detail: 'Milvus 依赖 etcd 和 MinIO 两个服务', est: '2 h' },
        { id: 'p7-3', title: '前端 Nginx 反代 /api 到 api:8000，proxy_buffering off 支持 SSE', detail: 'proxy_http_version 1.1 也要配', est: '1 h' },
        { id: 'p7-4', title: 'docker compose up -d 全链路联调：新建会话 → 提问 → 流式回答 → 引用可点', detail: '重点看 SSE 是否逐字出来', est: '2 h' },
        { id: 'p7-5', title: '写 README：一键启动、端口表、常见报错', detail: '三个月后的自己能照着跑起来', est: '1 h' }
      ],
      code: [
        {
          title: 'docker-compose.yml',
          file: 'deploy/docker-compose.yml',
          lang: 'yaml',
          source: String.raw`services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: app
      POSTGRES_DB: ai_agent
    volumes:
      - pg_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d ai_agent"]
      interval: 10s
      timeout: 5s
      retries: 5

  etcd:
    image: quay.io/coreos/etcd:v3.5.18
    environment:
      - ETCD_AUTO_COMPACTION_MODE=revision
      - ETCD_QUOTA_BACKEND_BYTES=4294967296
    command: etcd -advertise-client-urls=http://etcd:2379 -listen-client-urls http://0.0.0.0:2379
    volumes:
      - etcd_data:/etcd

  minio:
    image: minio/minio:latest
    environment:
      MINIO_ACCESS_KEY: minioadmin
      MINIO_SECRET_KEY: minioadmin
    command: minio server /minio_data --console-address ":9001"
    volumes:
      - minio_data:/minio_data

  milvus:
    image: milvusdb/milvus:v2.6.0
    command: ["milvus", "run", "standalone"]
    environment:
      ETCD_ENDPOINTS: etcd:2379
      MINIO_ADDRESS: minio:9000
    ports:
      - "19530:19530"
      - "9091:9091"
    volumes:
      - milvus_data:/var/lib/milvus
    depends_on: [etcd, minio]
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:9091/healthz"]
      interval: 15s
      timeout: 5s
      retries: 10

  api:
    build: ../backend
    env_file: ../.env
    environment:
      DATABASE_URL: postgresql+psycopg://app:app@postgres:5432/ai_agent
      PSYCOPG_DSN: postgresql://app:app@postgres:5432/ai_agent
      MILVUS_URI: http://milvus:19530
    depends_on:
      postgres:
        condition: service_healthy
      milvus:
        condition: service_healthy
    ports:
      - "8000:8000"

  web:
    build: ../frontend
    depends_on: [api]
    ports:
      - "80:80"

volumes:
  pg_data:
  etcd_data:
  minio_data:
  milvus_data:`
        },
        {
          title: 'Nginx 反代（SSE 必配项）',
          file: 'frontend/nginx.conf',
          lang: 'nginx',
          source: String.raw`server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://api:8000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header Connection "";

        # SSE 必配：关闭代理缓冲，否则 token 会被攒着一起发
        proxy_buffering off;
        proxy_cache off;
        chunked_transfer_encoding on;
        proxy_read_timeout 300s;
    }
}`
        }
      ],
      summary: [
        { title: 'Milvus standalone 的两个依赖', body: 'etcd 存元数据，MinIO 存对象与日志；compose 里少一个都起不来。用 healthcheck + condition: service_healthy 等它真的可连。' },
        { title: '容器网络里用服务名当主机名', body: 'postgres:5432、milvus:19530、api:8000；.env 里的 localhost 只给本机开发用，compose 的 environment 要覆盖成服务名。' },
        { title: 'SSE 过 Nginx 的三个坑', body: 'proxy_buffering 默认开启、proxy_http_version 默认 1.0、chunked 未启用；三项一起配好，流式才不会被攒成一坨。' },
        { title: '镜像 tag 不要用 latest', body: 'Milvus 2.6.x 与 pymilvus 2.6.x 大版本对齐，写死版本号避免拉新版后协议不匹配。' }
      ]
    },
    {
      id: 'p8',
      label: 'P8',
      title: '老手 · 评测与复盘',
      start: '2022-12-20',
      end: '2022-12-31',
      tags: ['评测', 'Hit@5', 'MRR', '复盘'],
      goal: '能跑通不等于做得好。准备 30 条问答评测集，量化检索命中与回答质量，把四个月踩过的坑写下来，形成可复用的经验。',
      outcome: '一份检索评测脚本 + 一篇四个月成长复盘',
      steps: [
        { id: 'p8-1', title: '整理 30 条问题 + 期望命中的文档片段，覆盖产品手册 / 技术规范 / 常见问答', detail: '包含指代追问与「文档未提及」类问题', est: '2 h' },
        { id: 'p8-2', title: '脚本统计 Hit@5、MRR，对比纯稠密 / 混合 / 混合+重排三组', detail: '每次改参数都重跑一遍', est: '2 h' },
        { id: 'p8-3', title: '人工抽检 10 条回答的引用准确性，记录拒答与幻觉 case', detail: '模型说了文档里没有的 = 幻觉', est: '1.5 h' },
        { id: 'p8-4', title: '写一篇四个月成长复盘，并回到本页勾选「已掌握」', detail: '过两年也能照着这份记录再来一遍', est: '1.5 h' }
      ],
      code: [
        {
          title: '检索评测脚本',
          file: 'backend/scripts/eval_retrieval.py',
          lang: 'python',
          source: String.raw`import asyncio

from app.ai.retriever import hybrid_retrieve
from app.ai.reranker import rerank_documents


async def evaluate(cases: list[dict]) -> dict:
    hits, mrr = 0, 0.0
    for case in cases:
        docs = await hybrid_retrieve(case["question"], top_k=20)
        top = await rerank_documents(case["question"], docs, top_k=5)
        ids = [d["doc_id"] for d in top]
        gold = case["gold_doc_id"]
        if gold in ids:
            hits += 1
            mrr += 1 / (ids.index(gold) + 1)
    n = len(cases)
    return {"hit@5": hits / n, "mrr": mrr / n}


if __name__ == "__main__":
    cases = [
        {"question": "Docker Compose 怎么配置 Milvus？", "gold_doc_id": "milvus_compose"},
        {"question": "LangGraph Checkpointer 怎么接入 Postgres？", "gold_doc_id": "langgraph_postgres"},
    ]
    print(asyncio.run(evaluate(cases)))`
        }
      ],
      summary: [
        { title: 'Hit@5 与 MRR 一起看', body: 'Hit@5 衡量正确文档有没有进前五，MRR 看排得靠不靠前；两者一起看才能判断是召回问题还是排序问题。' },
        { title: '评测集不用大', body: '30 条覆盖高频问题就足够发现趋势；每次改 chunk 参数或 rerank 策略都跑一遍，再决定是否上线。' },
        { title: '人工抽检看「引用是否支持回答」', body: '模型说了文档里没有的内容就是幻觉，哪怕读着很合理，也要记为失败 case。' },
        { title: '失败归三类', body: '没召回（改切块 / 混合检索）、召回错（加重排 / 阈值）、幻觉（改 prompt / 拒答阈值），按类修比盲改参数快。' }
      ]
    }
  ]
};