'use client'

import { FaPlus, FaArrowUp, FaArrowDown, FaCalendarAlt, FaDownload } from 'react-icons/fa'
import { GiGrowth } from 'react-icons/gi'
import Link from 'next/link'
import GrowthChart from '@/components/features/growth/GrowthChart'

// Mock data
const childrenData = [
    { id: 1, name: 'Budi Santoso', age: '2 tahun 3 bulan', status: 'normal', lastUpdate: '2 hari lalu' },
    { id: 2, name: 'Siti Aisyah', age: '8 bulan', status: 'warning', lastUpdate: '1 minggu lalu' },
]

const articlesData = [
    { id: 1, title: 'MPASI untuk Bayi 6-8 Bulan', category: 'Nutrisi', readTime: '5 min', isNew: true },
    { id: 2, title: 'Imunisasi Wajib Tahun Pertama', category: 'Imunisasi', readTime: '3 min', isNew: false },
    { id: 3, title: 'Tanda-tanda Stunting pada Anak', category: 'Edukasi', readTime: '7 min', isNew: true },
]

const growthData = [
    { date: 'Jan', weight: 10, height: 75 },
    { date: 'Feb', weight: 10.5, height: 76 },
    { date: 'Mar', weight: 11, height: 77 },
    { date: 'Apr', weight: 11.2, height: 78 },
    { date: 'Mei', weight: 11.5, height: 79 },
    { date: 'Jun', weight: 11.8, height: 80 },
]

export default function ParentDashboard() {
    return (
        <div className="space-y-8">
            {/* Header dengan greeting */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Selamat Pagi, Ibu Budi! 👋</h1>
                    <p className="text-gray-600 mt-2">Mari pantau perkembangan si kecil hari ini</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-secondary inline-flex items-center gap-2">
                        <FaDownload />
                        Export Data
                    </button>
                    <Link href="/parent/growth" className="btn-primary inline-flex items-center gap-2">
                        <FaPlus />
                        Input Data
                    </Link>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Total Anak"
                    value="2"
                    change="+0%"
                    trend="neutral"
                    icon="👶"
                    color="pink"
                />
                <StatCard
                    title="Status Gizi"
                    value="Baik"
                    change="+5%"
                    trend="up"
                    icon="📈"
                    color="green"
                />
                <StatCard
                    title="Artikel Dibaca"
                    value="12"
                    change="+3"
                    trend="up"
                    icon="📖"
                    color="blue"
                />
                <StatCard
                    title="Pengukuran"
                    value="24"
                    change="+2"
                    trend="up"
                    icon="📊"
                    color="purple"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Children List & Quick Actions */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Children Section */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold text-gray-800">Anak Anda</h2>
                            <Link href="/parent/children/add" className="text-sm text-pink-500 hover:text-pink-600 font-medium">
                                + Tambah Anak
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {childrenData.map((child) => (
                                <div key={child.id} className="p-4 rounded-xl border border-gray-200 hover:border-pink-300 transition">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-100 to-orange-100 flex items-center justify-center">
                                                <GiGrowth className="text-xl text-pink-500" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-800">{child.name}</div>
                                                <div className="text-sm text-gray-500">{child.age}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`badge ${child.status === 'normal' ? 'badge-success' : 'badge-warning'}`}>
                                                {child.status === 'normal' ? 'Gizi Baik' : 'Perlu Perhatian'}
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1">Update: {child.lastUpdate}</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <Link
                                            href={`/parent/growth/record/${child.id}`}
                                            className="flex-1 text-center py-2 rounded-lg bg-pink-50 text-pink-600 hover:bg-pink-100 transition"
                                        >
                                            Input Data
                                        </Link>
                                        <Link
                                            href={`/parent/children/${child.id}`}
                                            className="flex-1 text-center py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                                        >
                                            Detail
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Growth Chart */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold text-gray-800">Perkembangan Terkini</h2>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <FaCalendarAlt />
                                <span>6 Bulan Terakhir</span>
                            </div>
                        </div>
                        <GrowthChart data={growthData} />
                        <div className="flex gap-4 mt-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-pink-500"></div>
                                <span className="text-sm text-gray-600">Berat Badan (kg)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                <span className="text-sm text-gray-600">Tinggi Badan (cm)</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Articles & Reminders */}
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <div className="card">
                        <h3 className="font-semibold text-gray-800 mb-4">Aksi Cepat</h3>
                        <div className="space-y-3">
                            <button className="w-full text-left p-3 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 transition flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center">
                                    <FaPlus className="text-pink-500" />
                                </div>
                                <div>
                                    <div className="font-medium">Input Data Baru</div>
                                    <div className="text-xs text-pink-600">Pengukuran terbaru</div>
                                </div>
                            </button>
                            <button className="w-full text-left p-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 transition flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                    <GiGrowth className="text-blue-500" />
                                </div>
                                <div>
                                    <div className="font-medium">Lihat Grafik</div>
                                    <div className="text-xs text-blue-600">Analisis perkembangan</div>
                                </div>
                            </button>
                            <button className="w-full text-left p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                                    <FaCalendarAlt className="text-emerald-500" />
                                </div>
                                <div>
                                    <div className="font-medium">Jadwal Imunisasi</div>
                                    <div className="text-xs text-emerald-600">Cek jadwal berikutnya</div>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Recent Articles */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-gray-800">Artikel Terbaru</h3>
                            <Link href="/parent/articles" className="text-sm text-pink-500 hover:text-pink-600">
                                Lihat Semua
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {articlesData.map((article) => (
                                <Link
                                    key={article.id}
                                    href={`/parent/articles/${article.id}`}
                                    className="block p-3 rounded-xl border border-gray-200 hover:border-pink-300 hover:bg-pink-50/50 transition group"
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className="font-medium text-gray-800 group-hover:text-pink-600">
                                                {article.title}
                                            </div>
                                            <div className="flex items-center gap-3 mt-2">
                                                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                                                    {article.category}
                                                </span>
                                                <span className="text-xs text-gray-500">{article.readTime} baca</span>
                                            </div>
                                        </div>
                                        {article.isNew && (
                                            <span className="text-xs px-2 py-1 bg-pink-100 text-pink-700 rounded-full">
                                                Baru
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Reminder */}
                    <div className="card bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <FaCalendarAlt className="text-blue-500" />
                            </div>
                            <div>
                                <div className="font-semibold text-gray-800">Pengingat</div>
                                <div className="text-sm text-gray-600">Jadwal pengukuran berikutnya</div>
                            </div>
                        </div>
                        <div className="text-center p-4 bg-white rounded-xl border">
                            <div className="text-2xl font-bold text-gray-800">3 Hari Lagi</div>
                            <div className="text-sm text-gray-600">untuk pengukuran rutin</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value, change, trend, icon, color }: any) {
    const colorClasses = {
        pink: 'from-pink-100 to-pink-50 border-pink-200',
        green: 'from-emerald-100 to-emerald-50 border-emerald-200',
        blue: 'from-blue-100 to-blue-50 border-blue-200',
        purple: 'from-purple-100 to-purple-50 border-purple-200',
    }

    return (
        <div className={`card bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]}`}>
            <div className="flex items-center justify-between">
                <div>
                    <div className="text-sm text-gray-600 mb-1">{title}</div>
                    <div className="text-2xl font-bold text-gray-800">{value}</div>
                </div>
                <div className="text-2xl">{icon}</div>
            </div>
            <div className="flex items-center gap-1 mt-3">
                {trend === 'up' && <FaArrowUp className="text-emerald-500 text-sm" />}
                {trend === 'down' && <FaArrowDown className="text-red-500 text-sm" />}
                <span className={`text-sm font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {change}
                </span>
                <span className="text-xs text-gray-500 ml-1">dari bulan lalu</span>
            </div>
        </div>
    )
}