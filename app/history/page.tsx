'use client'

import TransactionHistory from '@/components/TransactionHistory'
import Link from 'next/link'

export default function HistoryPage() {
    return (
        <div className="flex h-screen bg-gray-100 dark:bg-black font-sans">
            {/* Sidebar Navigation */}
            <div className="w-20 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 flex flex-col items-center py-6 gap-6 z-20">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-600/30">
                    C
                </div>
                <nav className="flex flex-col gap-4 w-full">
                    <Link href="/" className="p-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 w-full flex justify-center hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                    </Link>
                    <Link href="/history" className="p-3 text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/10 border-l-4 border-indigo-600 dark:border-indigo-400 w-full flex justify-center">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </Link>
                </nav>
            </div>

            <div className="flex-1 flex flex-col min-w-0">
                <header className="px-8 py-5 flex justify-between items-center bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-zinc-800 sticky top-0 z-10">
                    <div>
                        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Transaction History</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">View all past orders</p>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-5xl mx-auto">
                        <TransactionHistory />
                    </div>
                </main>
            </div>
        </div>
    )
}
