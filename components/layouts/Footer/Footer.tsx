import Link from 'next/link';
import { Button } from '@/components/ui/Button/Button';

export function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-8 text-center text-sm md:text-left mt-auto">
      <div className="max-w-screen-xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

        {/* Brand */}
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="text-white font-bold text-xl leading-none">S</span>
            </div>
            <span className="self-center text-xl font-semibold whitespace-nowrap text-white">SmallProject</span>
          </Link>
          <p className="mt-2 text-gray-400 text-xs text-balance">
            A beautiful minimal web app structure to help you understand Next.js directories.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col items-center">
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>
              <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-blue-400 transition-colors">Sign In</Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-blue-400 transition-colors">Sign Up</Link>
            </li>
          </ul>
        </div>

        {/* Action */}
        <div className="flex flex-col items-center md:items-end">
          <h3 className="text-white font-semibold mb-3">Join us</h3>
          <Button href="/register" variant="secondary" className="px-5 py-2 rounded-lg">
            Create an Account
          </Button>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 mt-8 pt-6 border-t border-gray-900 text-center">
        <span className="block text-sm text-gray-500">© 2026 SmallProject™. All Rights Reserved.</span>
      </div>
    </footer>
  );
}
