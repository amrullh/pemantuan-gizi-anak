'use client'

import { FaUsers, FaChild, FaChartPie, FaNewspaper, FaExclamationTriangle, FaArrowUp, FaArrowDown } from 'react-icons/fa'
import { GiGrowth } from 'react-icons/gi'
import Link from 'next/link'

// Mock data
const statsData = [
    { title: 'Total Anak', value: '156', change: '+5%', icon: <FaChild />, color: 'pink' },
    { title: 'Gizi Baik', value: '89%', change: '+2%', icon: <GiGrowth />, color: 'green' },
    { title: 'Orang Tua', value: '142', change: '+4', icon: <FaUsers />, color: 'blue' },
    { title: 'Artikel', value: '24', change: '+3', icon: <FaNewspaper />, color: 'purple' },
]

const alertsData = [
    { id: 1, child: 'Ahmad Rizki', age: '1.5 tahun', status: 'gizi buruk', days: 2 },
    { id: 2, child: 'Siti Nurhaliza', age: '8 bulan', status: 'berat kurang', days: 5 },
    { id: 3, child: 'Budi Santoso', age: '2 tahun', status: 'tinggi kurang', days: 7 },
]

const recentActivity = [
    { id: 1, user: 'Ibu Siti', action: 'Input data baru', time: '10 menit lalu' },
    { id: 2, user: 'Ibu Budi', action: 'Membaca artikel', time: '30 menit lalu' },
    { id: 3, user: 'Bapak Ahmad', action: 'Register akun', time: '1 jam lalu' },
]

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Dashboard Puskesmas 🏥</h1>
                    <p className="text-gray-600 mt-2">Overview monitoring gizi wilayah Anda</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-secondary inline-flex items-center gap-2">
                        <FaChartPie />
                        Generate Report
                    </button>
                    <Link href="/admin/articles/new" className="btn-primary inline-flex items-center gap-2">
                        <FaNewspaper />
                        Buat Artikel
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statsData.map((stat, index) => (
                    <div key={index} className="card">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                                <div className={`text-${stat.color}-600 text-xl`}>
                                    {stat.icon}
                                </div>
                            </div>
                            <div className={`text-sm font-medium px-2 py-1 rounded-full ${stat.change.includes('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                {stat.change.includes('+') ? <FaArrowUp className="inline mr-1" /> : <FaArrowDown className="inline mr-1" />}
                                {stat.change}
                            </div>
                        </div>
                        <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.title}</div>
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Alerts & Activity */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Alerts Section */}
                    <div className="card border-red-200">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                    <FaExclamationTriangle className="text-red-500" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-800">Perhatian Khusus</h2>
                                    <p className="text-sm text-gray-600">Anak dengan status gizi perlu perhatian</p>
                                </div>
                            </div>
                            <span className="badge-danger">3 Alert</span>
                        </div>

                        <div className="space-y-4">
                            {alertsData.map((alert) => (
                                <div key={alert.id} className="p-4 rounded-xl border border-red-200 bg-red-50/50">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="font-semibold text-gray-800">{alert.child}</div>
                                            <div className="text-sm text-gray-600">{alert.age}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="badge-danger capitalize">{alert.status}</div>
                                            <div className="text-xs text-gray-500 mt-1">{alert.days} hari tanpa update</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <button className="flex-1 py-2 rounded-lg bg-white text-red-600 border border-red-300 hover:bg-red-50">
                                            Hubungi Orang Tua
                                        </button>
                                        <button className="flex-1 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">
                                            Tandai Dipantau
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Activity & Quick Stats */}
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Recent Activity */}
                        <div className="card">
                            <h3 className="font-semibold text-gray-800 mb-4">Aktivitas Terbaru</h3>
                            <div className="space-y-4">
                                {recentActivity.map((activity) => (
                                    <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 flex items-center justify-center">
                                            <FaUsers className="text-blue-500" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-800">{activity.user}</div>
                                            <div className="text-sm text-gray-600">{activity.action}</div>
                                        </div>
                                        <div className="text-xs text-gray-500">{activity.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="card bg-gradient-to-br from-blue-50 to-cyan-50">
                            <h3 className="font-semibold text-gray-800 mb-4">Statistik Wilayah</h3>
                            <div className="space-y-4">
                                <StatItem label="Kecamatan A" value="45 anak" progress={75} color="blue" />
                                <StatItem label="Kecamatan B" value="38 anak" progress={60} color="green" />
                                <StatItem label="Kecamatan C" value="32 anak" progress={45} color="purple" />
                                <StatItem label="Kecamatan D" value="41 anak" progress={68} color="pink" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Quick Actions & Notifications */}
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <div className="card">
                        <h3 className="font-semibold text-gray-800 mb-4">Aksi Cepat</h3>
                        <div className="space-y-3">
                            <Link href="/admin/articles/new" className="block p-3 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 transition">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center">
                                        <FaNewspaper className="text-pink-500" />
                                    </div>
                                    <div>
                                        <div className="font-medium">Buat Artikel Baru</div>
                                        <div className="text-xs text-pink-600">Edukasi kesehatan</div>
                                    </div>
                                </div>
                            </Link>

                            <Link href="/admin/monitoring" className="block p-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 transition">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                        <FaChartPie className="text-blue-500" />
                                    </div>
                                    <div>
                                        <div className="font-medium">Monitoring Data</div>
                                        <div className="text-xs text-blue-600">Analisis wilayah</div>
                                    </div>
                                </div>
                            </Link>

                            <Link href="/admin/reports" className="block p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                                        <FaChartPie className="text-emerald-500" />
                                    </div>
                                    <div>
                                        <div className="font-medium">Generate Laporan</div>
                                        <div className="text-xs text-emerald-600">Bulanan/tahunan</div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Recent Articles */}
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-gray-800">Artikel Terbaru</h3>
                            <Link href="/admin/articles" className="text-sm text-pink-500 hover:text-pink-600">
                                Kelola
                            </Link>
                        </div>
                        <div className="space-y-3">
                            <ArticleItem title="Pencegahan Stunting" status="published" views={124} />
                            <ArticleItem title="MPASI Sehat" status="draft" views={0} />
                            <ArticleItem title="Imunisasi Dasar" status="published" views={89} />
                        </div>
                    </div>

                    {/* System Status */}
                    <div className="card bg-gradient-to-r from-gray-50 to-gray-100">
                        <h3 className="font-semibold text-gray-800 mb-4">Status Sistem</h3>
                        <div className="space-y-3">
                            <StatusItem label="Database" status="online" />
                            <StatusItem label="Storage" status="online" />
                            <StatusItem label="API" status="online" />
                            <StatusItem label="Backup" status="pending" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatItem({ label, value, progress, color }: any) {
    const colorClasses = {
        blue: 'bg-blue-500',
        green: 'bg-emerald-500',
        purple: 'bg-purple-500',
        pink: 'bg-pink-500',
    }

    return (
        <div>
            <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">{label}</span>
                <span className="font-medium text-gray-800">{value}</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className={`h-full ${colorClasses[color as keyof typeof colorClasses]} rounded-full`}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    )
}

function ArticleItem({ title, status, views }: any) {
    return (
        <div className="p-3 rounded-lg border border-gray-200 hover:border-pink-300 transition">
            <div className="font-medium text-gray-800">{title}</div>
            <div className="flex items-center justify-between mt-2">
                <span className={`text-xs px-2 py-1 rounded-full ${status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {status === 'published' ? 'Published' : 'Draft'}
                </span>
                <span className="text-xs text-gray-500">{views} views</span>
            </div>
        </div>
    )
}

function StatusItem({ label, status }: any) {
    return (
        <div className="flex items-center justify-between">
            <span className="text-gray-700">{label}</span>
            <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                <span className="text-sm capitalize">{status}</span>
            </div>
        </div>
    )
}