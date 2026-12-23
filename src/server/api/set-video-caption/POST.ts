import type { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';

interface SetVideoCaptionBody {
  projectId: string;
  sectionId: string;
  videoCaption: string;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  const { projectId, sectionId, videoCaption } = req.body as SetVideoCaptionBody;
  if (!projectId || !sectionId) {
    res.status(400).json({ error: 'projectId and sectionId are required' });
    return;
  }

  const filePath = path.resolve('src/content/data/projects.json');
  const raw = await fs.readFile(filePath, 'utf-8');
  const projects = JSON.parse(raw) as Array<{
    id: string;
    photoSections?: Array<{ id: string; videoCaption?: string }>;
  }>;

  const project = projects.find(p => p.id === projectId);
  if (!project) { res.status(404).json({ error: 'Project not found' }); return; }

  const section = project.photoSections?.find(s => s.id === sectionId);
  if (!section) { res.status(404).json({ error: 'Section not found' }); return; }

  section.videoCaption = videoCaption;
  await fs.writeFile(filePath, JSON.stringify(projects, null, 2) + '\n', 'utf-8');
  res.json({ ok: true });
}
