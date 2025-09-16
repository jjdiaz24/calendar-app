import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { CalendarEvent } from '@/types/event';

const eventsFilePath = path.join(process.cwd(), 'data', 'events.json');

async function ensureDataDirectory() {
  const dataDir = path.dirname(eventsFilePath);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

async function readEvents(): Promise<CalendarEvent[]> {
  try {
    await ensureDataDirectory();
    const data = await fs.readFile(eventsFilePath, 'utf8');
    const events = JSON.parse(data);
    return events.map((event: any) => ({
      ...event,
      date: new Date(event.date)
    }));
  } catch {
    return [];
  }
}

async function writeEvents(events: CalendarEvent[]): Promise<void> {
  await ensureDataDirectory();
  await fs.writeFile(eventsFilePath, JSON.stringify(events, null, 2));
}

export async function GET() {
  try {
    const events = await readEvents();
    return NextResponse.json(events);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read events' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const newEvent: CalendarEvent = await request.json();
    const events = await readEvents();
    events.push(newEvent);
    await writeEvents(events);
    return NextResponse.json(newEvent);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save event' }, { status: 500 });
  }
}