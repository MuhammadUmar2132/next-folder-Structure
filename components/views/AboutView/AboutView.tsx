import React from 'react';
import { Button } from '@/components/ui/Button/Button';

export function AboutView() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 w-full flex flex-col items-center justify-center pt-24 pb-16 px-4">
        
        {/* Background Visual Artifact */}
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

        <div className="w-full max-w-3xl bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl backdrop-blur-md transition-all duration-300">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">About This Project</h2>
            <p className="text-gray-400 text-lg">Understanding Next.js Directories & Clean Architecture</p>
          </div>

          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p>
              This small project was built to demonstrate how a modern Next.js application is structured. We&apos;ve utilized best practices by breaking down large pages into smaller, reusable components, keeping our codebase clean and maintainable.
            </p>

            <div className="p-4 bg-gray-950 rounded-xl border border-gray-800">
              <h3 className="text-white font-semibold mb-2">Key Highlights:</h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-gray-400">
                <li><strong className="text-blue-400">View Pattern:</strong> Page logics are moved to <span className="font-mono">components/views/</span> for cleaner <span className="font-mono">app/</span> directory files.</li>
                <li><strong className="text-purple-400">Reusable UI:</strong> Buttons and Inputs are extracted to <span className="font-mono">components/ui/</span> so they can be reused across the application.</li>
                <li><strong className="text-green-400">Layout Patterns:</strong> Shared structural blocks like Navbar and Footer sit in <span className="font-mono">components/layouts/</span>.</li>
              </ul>
            </div>

            <p>
              By separating these concerns, developers can easily navigate the project architecture, update UI designs globally from a single component, and understand how routes correctly link and map to one another!
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/" variant="primary">
              Return Home
            </Button>
            <Button href="/login" variant="secondary">
              Try Login
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
