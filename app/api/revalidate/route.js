import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.replace(/^Bearer\s+/i, '') || request.nextUrl.searchParams.get('secret');

  if ((process.env.NODE_ENV === 'production' && !secret) || (secret && token !== secret)) {
    return NextResponse.json({ message: 'Invalid revalidation secret' }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const type = body?._type;

    if (type) {
      revalidateTag(`sanity:${type}`);
    }
    revalidateTag('sanity');
    revalidatePath('/', 'layout');

    return NextResponse.json({
      revalidated: true,
      type: type || 'all',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Revalidation failed', error: error.message },
      { status: 500 }
    );
  }
}
