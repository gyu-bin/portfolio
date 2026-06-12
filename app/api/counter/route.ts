let clickCount = 0;

export async function GET() {
  return Response.json({ count: clickCount });
}

export async function POST() {
  clickCount += 1;
  return Response.json({ count: clickCount });
}
