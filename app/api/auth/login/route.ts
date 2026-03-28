import { loginUser } from '@/lib/controllers/auth.controller';

export async function POST(req: Request) {
  return loginUser(req);
}
