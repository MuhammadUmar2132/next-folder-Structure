import React from 'react';
import { Button } from '@/components/ui/Button/Button';

export function HomeView() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col items-center justify-center pt-24 pb-16 px-4">

        <div className="max-w-4xl w-full text-center space-y-8 relative">

          {/* Background Gradient Blob for visual aesthetics */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full -z-10 pointer-events-none"></div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">SmallProject</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A structured sample to help you understand folder links and Next.js routing through elegant UI components.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            {/* Primary Action Button linking to Sign In */}
            <Button
              href="/login"
              variant="secondary"
              className="px-8 py-4 text-lg w-full sm:w-auto rounded-full"
            >
              Go to Sign In
            </Button>

            {/* Secondary Action Button linking to Sign Up */}
            <Button
              href="/register"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Go to Sign Up
            </Button>
          </div>

          <div className="mt-20 p-6 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm max-w-2xl mx-auto text-left transition-transform hover:-translate-y-1 duration-300">
            <h3 className="text-xl font-bold text-white mb-3">Directory Structure Guide</h3>
            <ul className="text-gray-400 space-y-3">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">➜</span>
                <span><b>/app/page.tsx</b>: You are here. The Main Home Page.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">➜</span>
                <span><b>/app/(auth)/login/page.tsx</b>: The Sign In Page.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">➜</span>
                <span><b>/app/(auth)/register/page.tsx</b>: The Sign Up Page.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">➜</span>
                <span><b>/app/about/page.tsx</b>: The About Page.</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
