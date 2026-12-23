import type { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';

interface SetCaptionBody {
  projectId: string;
  sectionId: string;
  photoId: string;
  caption: string;
}

export default async function handler(req: Request, res: Response): Promise<void> {
  const { projectId, sectionId, photoId, caption } = req.body as SetCaptionBody;
  if (!projectId || !sectionId || !photoId) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  const jsonPath = path.resolve('src/content/data/projects.json');
  const raw = await fs.readFile(jsonPath, 'utf-8');
  const projects = JSON.parse(raw);

  const project = projects.find((p: { id: string }) => p.id === projectId);
  if (!project) { res.status(404).json({ error: 'Project not found' }); return; }

  const section = project.photoSections?.find((s: { id: string }) => s.id === sectionId);
  if (!section) { res.status(404).json({ error: 'Section not found' }); return; }

  const photo = section.photos?.find((ph: { id: string }) => ph.id === photoId);
  if (!photo) { res.status(404).json({ error: 'Photo not found' }); return; }

  photo.caption = caption;
  await fs.writeFile(jsonPath, JSON.stringify(projects, null, 2) + '\n', 'utf-8');

  res.json({ ok: true });
}
