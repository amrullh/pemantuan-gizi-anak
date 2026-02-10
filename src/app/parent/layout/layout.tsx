'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    FaHome,
    FaChild,
    FaChartLine,
    FaBookMedical,
    FaBell,
    FaUser,
    FaBars,
    FaTimes
} from 'react-icons/fa'

// Pastikan file ini bernama layout.tsx
export default function ParentLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const pathname = usePathname()

    const navItems = [
        { href: '/parent', icon: <FaHome />, label: 'Dashboard' },
        { href: '/parent/children', icon: <FaChild />, label: 'Anak Saya' },
        { href: '/parent/growth', icon: <FaChartLine />, label: 'Pertumbuhan' },
        { href: '/parent/articles', icon: <FaBookMedical />, label: 'Artikel' },
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50/30 via-white to-blue-50/30">
            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
                <div className="flex items-center justify-between p-4">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 rounded-lg hover:bg-gray-100"
                        aria-label="Toggle Menu"
                    >
                        {sidebarOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
                    </button>

                    <Link href="/parent" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center">
                            <span className="text-white font-bold text-sm">G</span>
                        </div>
                        <span className="font-bold text-gray-800">GiziAnak</span>
                    </Link>

                    <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                        <FaBell className="text-xl text-gray-600" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                </div>
            </header>

            <div className="flex"> {/* Wrapper untuk sidebar dan konten */}
                {/* Sidebar */}
                <aside className={`
                    fixed lg:fixed inset-y-0 left-0 z-40 w-64 bg-white/90 backdrop-blur-md border-r
                    transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
                    lg:translate-x-0 transition-transform duration-200 ease-in-out
                `}>
                    <div className="h-full flex flex-col">
                        <div className="p-6 border-b">
                            <Link href="/parent" className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">G</span>
                                </div>
                                <div>
                                    <div className="font-bold text-gray-800">GiziAnak</div>
                                    <div className="text-xs text-gray-500">Parent Dashboard</div>
                                </div>
                            </Link>
                        </div>

                        <nav className="flex-1 p-4 overflow-y-auto">
                            <div className="space-y-2">
                                {navItems.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`
                                                flex items-center gap-3 p-3 rounded-xl transition-all
                                                ${isActive
                                                    ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md'
                                                    : 'text-gray-600 hover:bg-gray-100'}
                                            `}
                                            onClick={() => setSidebarOpen(false)}
                                        >
                                            <span className="text-lg">{item.icon}</span>
                                            <span className="font-medium">{item.label}</span>
                                        </Link>
                                    );
                                })}
                            </div>

                            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl">
                                <div className="text-sm text-gray-600 mb-2">Statistik Minggu Ini</div>
                                <div className="text-2xl font-bold text-gray-800">3 Input</div>
                                <div className="text-xs text-gray-500">Data pertumbuhan</div>
                            </div>
                        </nav>

                        <div className="p-4 border-t">
                            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-400 to-orange-400 flex items-center justify-center">
                                    <FaUser className="text-white" />
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <div className="font-semibold text-gray-800 truncate">Ibu Budi</div>
                                    <div className="text-xs text-gray-500 truncate">ibu.budi@email.com</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 lg:ml-64 min-h-screen">
                    <div className="p-4 md:p-6 lg:p-8">
                        {children}
                    </div>
                </main>
            </div>

            {/* Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 lg:hidden z-30"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    )
}