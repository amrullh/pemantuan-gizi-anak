'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaUser, FaEnvelope, FaLock, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import AuthLayout from '@/components/Auth/AuthLayout'

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
        confirmPassword: '',
        role: 'parent',
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle register logic
        console.log('Register attempt:', formData)
    }

    return (
        <AuthLayout>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nama Lengkap
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaUser className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="input-field pl-10"
                                placeholder="Nama lengkap"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            No. Telepon
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaPhone className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="tel"
                                className="input-field pl-10"
                                placeholder="0812 3456 7890"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FaEnvelope className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="email"
                            className="input-field pl-10"
                            placeholder="nama@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Alamat
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FaMapMarkerAlt className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="input-field pl-10"
                            placeholder="Alamat lengkap"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaLock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="password"
                                className="input-field pl-10"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Konfirmasi Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaLock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="password"
                                className="input-field pl-10"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Daftar Sebagai
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            className={`p-4 rounded-xl border-2 text-center transition-all ${formData.role === 'parent'
                                ? 'border-pink-500 bg-pink-50 text-pink-700'
                                : 'border-gray-200 hover:border-gray-300'}`}
                            onClick={() => setFormData({ ...formData, role: 'parent' })}
                        >
                            <div className="font-semibold">👨‍👩‍👧 Orang Tua</div>
                            <div className="text-xs mt-1">Pantau perkembangan anak</div>
                        </button>
                        <button
                            type="button"
                            className={`p-4 rounded-xl border-2 text-center transition-all ${formData.role === 'admin'
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 hover:border-gray-300'}`}
                            onClick={() => setFormData({ ...formData, role: 'admin' })}
                        >
                            <div className="font-semibold">🏥 Admin Puskesmas</div>
                            <div className="text-xs mt-1">Monitoring & edukasi</div>
                        </button>
                    </div>
                </div>

                <div className="flex items-center">
                    <input
                        id="terms"
                        type="checkbox"
                        className="h-4 w-4 text-pink-500 focus:ring-pink-400 border-gray-300 rounded"
                        required
                    />
                    <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                        Saya menyetujui{' '}
                        <Link href="#" className="text-pink-500 hover:underline">Syarat & Ketentuan</Link>
                        {' '}dan{' '}
                        <Link href="#" className="text-pink-500 hover:underline">Kebijakan Privasi</Link>
                    </label>
                </div>

                <button type="submit" className="btn-primary w-full">
                    Buat Akun
                </button>

                <p className="text-center text-gray-600 text-sm">
                    Sudah punya akun?{' '}
                    <Link href="/auth/login" className="text-pink-500 font-semibold hover:underline">
                        Masuk di sini
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}