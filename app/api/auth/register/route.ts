import { registerUser } from '@/lib/controllers/auth.controller';

export async function POST(req: Request) {
  return registerUser(req);
}
