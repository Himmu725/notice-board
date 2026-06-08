import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const notices = await prisma.notice.findMany({
        orderBy: [
          { priority: 'desc' },   // Urgent (desc) comes before Normal
          { publishDate: 'desc' },
        ],
      });
      return res.status(200).json(notices);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch notices.' });
    }
  }

  if (req.method === 'POST') {
    const { title, body, category, priority, publishDate, imageUrl } = req.body;

    // Server-side validation
    if (!title || title.trim() === '') {
      return res.status(422).json({ error: 'Title is required.' });
    }
    if (!body || body.trim() === '') {
      return res.status(422).json({ error: 'Body is required.' });
    }
    if (!publishDate || isNaN(new Date(publishDate).getTime())) {
      return res.status(422).json({ error: 'A valid publish date is required.' });
    }
    if (!['Exam', 'Event', 'General'].includes(category)) {
      return res.status(422).json({ error: 'Invalid category.' });
    }
    if (!['Normal', 'Urgent'].includes(priority)) {
      return res.status(422).json({ error: 'Invalid priority.' });
    }

    try {
      const notice = await prisma.notice.create({
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: new Date(publishDate),
          imageUrl: imageUrl || null,
        },
      });
      return res.status(201).json(notice);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to create notice.' });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}