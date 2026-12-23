import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

// Writes a videoUrl (and optional videoCaption) into the matching project section
// in src/content/data/projects.json so it persists across refreshes.
export default function handler(req: Request, res: Response): void {
  try {
    const { projectId, sectionId, videoUrl, videoCaption } = req.body as {
      projectId: string;
      sectionId: string;
      videoUrl: string;
      videoCaption?: string;
    };

    if (!projectId || !sectionId || typeof videoUrl !== 'string') {
      res.status(400).json({ error: 'projectId, sectionId, and videoUrl are required' });
      return;
    }

    const filePath = path.resolve('src/content/data/projects.json');
    const raw = fs.readFileSync(filePath, 'utf-8');
    const projects = JSON.parse(raw) as Array<{
      id: string;
      photoSections?: Array<{ id: string; videoUrl?: string; videoCaption?: string }>;
    }>;

    const project = projects.find(p => p.id === projectId);
    if (!project) {
      res.status(404).json({ error: `Project "${projectId}" not found` });
      return;
    }

    const section = project.photoSections?.find(s => s.id === sectionId);
    if (!section) {
      res.status(404).json({ error: `Section "${sectionId}" not found in project "${projectId}"` });
      return;
    }

    section.videoUrl = videoUrl.trim();
    if (videoCaption !== undefined) section.videoCaption = videoCaption;

    fs.writeFileSync(filePath, JSON.stringify(projects, null, 2), 'utf-8');
    res.json({ ok: true, videoUrl: section.videoUrl });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save video URL', message: String(err) });
  }
}
