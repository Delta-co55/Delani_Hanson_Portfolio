import type { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';

interface SetReflectionBody {
  projectId: string;
  finalReflection: string;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  const { projectId, finalReflection } = req.body as SetReflectionBody;
  if (!projectId) {
    res.status(400).json({ error: 'projectId is required' });
    return;
  }

  const filePath = path.resolve('src/content/data/projects.json');
  const raw = await fs.readFile(filePath, 'utf-8');
  const projects = JSON.parse(raw) as Array<{ id: string; finalReflection?: string }>;

  const project = projects.find(p => p.id === projectId);
  if (!project) { res.status(404).json({ error: 'Project not found' }); return; }

  project.finalReflection = finalReflection;
  await fs.writeFile(filePath, JSON.stringify(projects, null, 2) + '\n', 'utf-8');
  res.json({ ok: true });
}
