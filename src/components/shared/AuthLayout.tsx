import { ReactNode } from 'react'
import Link from 'next/link'

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-pink-50 via-white to-blue-50">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center">
                            <span className="text-white font-bold text-xl">G</span>
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                            GiziAnak
                        </span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800">Selamat Datang 👋</h1>
                    <p className="text-gray-600 mt-2">Masuk ke akun Anda untuk melanjutkan</p>
                </div>

                <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                    {children}
                </div>

                <p className="text-center text-gray-500 text-sm mt-6">
                    Dengan melanjutkan, Anda menyetujui{' '}
                    <a href="#" className="text-pink-500 hover:underline">Syarat & Ketentuan</a>
                </p>
            </div>
        </div>
    )
}