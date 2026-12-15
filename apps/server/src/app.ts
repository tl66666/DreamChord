import express, { type Express } from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import projectRoutes from './routes/projects.js'
import assetRoutes from './routes/assets.js'
import aiRoutes from './routes/ai.js'
import authRoutes from './routes/auth.js'
import { createStoryBibleRouter, prismaStoryBibleRepository, type StoryBibleRepository } from './routes/storyBible.js'
import { createChapterSaveRouter, prismaChapterSaveRepository, type ChapterSaveRepository } from './routes/chapterSave.js'
import { createHealthRouter, prismaHealthRepository, type HealthRepository } from './routes/health.js'
import { createAgentProjectRouter, createAgentRunRouter } from './routes/agent.js'
import { prismaAgentRunService, type AgentRunService } from './agent/runService.js'
import { prismaConversationService, type ConversationService } from './agent/conversationService.js'
import { prismaMemoryService, type MemoryService } from './agent/memoryService.js'
import { createMemoryProjectRouter, createMemoryRouter } from './routes/memory.js'
import { createProjectTransferRouter } from './routes/projectTransfer.js'
import { createLongImportRouter } from './routes/longImport.js'
import { prismaLongImportService, type LongImportService } from './imports/longImportService.js'
import { createVoiceRouter } from './routes/voices.js'
import { createVoicePreparationRouter } from './routes/voicePreparation.js'
import { createTemplateRouter } from './routes/templates.js'

export interface AppDependencies {
  storyBibleRepository?: StoryBibleRepository
  chapterSaveRepository?: ChapterSaveRepository
  healthRepository?: HealthRepository
  agentRunService?: AgentRunService
  conversationService?: ConversationService
  memoryService?: MemoryService
  longImportService?: LongImportService
}

export function createApp(dependencies: AppDependencies = {}): Express {
  const app = express()
  const corsOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
    : ['http://localhost:5173', 'http://localhost:4173']

  app.use(cors({ origin: corsOrigins, credentials: true }))
  app.use('/api/projects/import', express.json({ limit: '90mb' }))
  app.use(express.json({ limit: '10mb' }))
  const mediaExtensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.mp3', '.wav', '.ogg'])
  app.use('/uploads', (req, res, next) => {
    if (!mediaExtensions.has(path.extname(req.path).toLowerCase())) return res.status(404).end()
    res.setHeader('X-Content-Type-Options', 'nosniff')
    next()
  }, express.static(path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads'))))

  app.use('/api/auth', authRoutes)
  app.use('/api/projects/templates', createTemplateRouter())
  // Public gallery and published-project reads must run before project-scoped auth routers.
  app.use('/api/projects', projectRoutes)
  app.use('/api/projects', createVoicePreparationRouter())
  app.use('/api/projects', createStoryBibleRouter(dependencies.storyBibleRepository ?? prismaStoryBibleRepository))
  app.use('/api/projects', createChapterSaveRouter(dependencies.chapterSaveRepository ?? prismaChapterSaveRepository))
  app.use('/api/projects', createHealthRouter(dependencies.healthRepository ?? prismaHealthRepository))
  app.use('/api/projects', createAgentProjectRouter(dependencies.agentRunService ?? prismaAgentRunService, dependencies.conversationService ?? prismaConversationService))
  app.use('/api/projects', createMemoryProjectRouter(dependencies.memoryService ?? prismaMemoryService))
  app.use('/api/projects', createProjectTransferRouter())
  app.use('/api/projects', createLongImportRouter(dependencies.longImportService ?? prismaLongImportService))
  app.use('/api/agent', createAgentRunRouter(dependencies.agentRunService ?? prismaAgentRunService, dependencies.conversationService ?? prismaConversationService))
  app.use('/api/agent', createMemoryRouter(dependencies.memoryService ?? prismaMemoryService))
  app.use('/api/assets', assetRoutes)
  app.use('/api/voices', createVoiceRouter())
  app.use('/api/ai', aiRoutes)

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'dreamchord-server' })
  })

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: '接口不存在' })
  })

  // 生产部署：同源托管前端构建产物（设置 WEB_DIST_DIR 时启用，本地开发不受影响）
  const webDistDir = process.env.WEB_DIST_DIR ? path.resolve(process.env.WEB_DIST_DIR) : ''
  if (webDistDir && fs.existsSync(path.join(webDistDir, 'index.html'))) {
    app.use(express.static(webDistDir))
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next()
      if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next()
      res.sendFile(path.join(webDistDir, 'index.html'))
    })
  }

  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('[未捕获错误]', error)
    const message = error instanceof Error ? error.message : '服务器内部错误'
    res.status(500).json({ error: message })
  })

  return app
}
