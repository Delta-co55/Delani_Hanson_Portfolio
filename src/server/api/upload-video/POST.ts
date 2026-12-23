import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

// Minimal multipart parser — reads raw body and extracts the file bytes
// Works for single-file uploads from the video upload button
export default async function handler(req: Request, res: Response): Promise<void> {
  try {
    const contentType = req.headers['content-type'] || '';
    if (!contentType.includes('multipart/form-data')) {
      res.status(400).json({ error: 'Expected multipart/form-data' });
      return;
    }

    const boundary = contentType.split('boundary=')[1];
    if (!boundary) {
      res.status(400).json({ error: 'Missing boundary' });
      return;
    }

    const chunks: Buffer[] = [];
    await new Promise<void>((resolve, reject) => {
      req.on('data', (chunk: Buffer) => chunks.push(chunk));
      req.on('end', resolve);
      req.on('error', reject);
    });

    const body = Buffer.concat(chunks);
    const boundaryBuf = Buffer.from('--' + boundary);
    const parts: Buffer[] = [];
    let start = 0;

    while (start < body.length) {
      const idx = body.indexOf(boundaryBuf, start);
      if (idx === -1) break;
      const partStart = idx + boundaryBuf.length;
      if (body[partStart] === 0x2d && body[partStart + 1] === 0x2d) break; // --boundary--
      const nextIdx = body.indexOf(boundaryBuf, partStart);
      const partEnd = nextIdx === -1 ? body.length : nextIdx;
      parts.push(body.slice(partStart, partEnd));
      start = partEnd;
    }

    if (parts.length === 0) {
      res.status(400).json({ error: 'No file part found' });
      return;
    }

    const part = parts[0];
    // Headers end at \r\n\r\n
    const headerEnd = part.indexOf(Buffer.from('\r\n\r\n'));
    if (headerEnd === -1) {
      res.status(400).json({ error: 'Malformed part' });
      return;
    }

    const headers = part.slice(0, headerEnd).toString();
    const fileData = part.slice(headerEnd + 4, part.length - 2); // trim trailing \r\n

    // Extract original filename from Content-Disposition
    const nameMatch = headers.match(/filename="([^"]+)"/);
    const origName = nameMatch ? nameMatch[1] : 'video.mp4';
    const ext = path.extname(origName).toLowerCase() || '.mp4';

    // Validate — only allow video types
    const allowed = ['.mp4', '.mov', '.webm', '.m4v'];
    if (!allowed.includes(ext)) {
      res.status(400).json({ error: 'Only .mp4, .mov, .webm, .m4v files are allowed' });
      return;
    }

    // Save to persistent storage
    const filename = `video-${randomUUID()}${ext}`;
    const uploadDir = '/shared-storage/public/assets/uploads/videos';
    fs.mkdirSync(uploadDir, { recursive: true });
    fs.writeFileSync(path.join(uploadDir, filename), fileData);

    const url = `/airo-assets/uploads/videos/${filename}`;
    res.json({ url });
  } catch (err) {
    res.status(500).json({ error: 'Upload failed', message: String(err) });
  }
}
