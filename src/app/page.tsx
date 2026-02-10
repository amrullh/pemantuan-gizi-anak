import { FaHeartbeat, FaChartLine, FaBookMedical, FaUsers } from 'react-icons/fa'
import { GiBabyBottle, GiGrowth } from 'react-icons/gi'
import { BsArrowRight } from 'react-icons/bs'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section dengan gradient */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200/30 via-white to-blue-200/30" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow" />

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-6">
              <GiBabyBottle className="text-lg" />
              <span className="text-sm font-medium">Dukung Tumbuh Kembang Optimal</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                Pantau Gizi
              </span>
              <br />
              <span className="text-gray-800">Si Kecil dengan</span>
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent ml-3">
                Cinta
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Platform monitoring gizi anak bersama tenaga kesehatan puskesmas.
              Dapatkan insight perkembangan, artikel edukasi, dan dukungan profesional.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/auth/register" className="btn-primary inline-flex items-center justify-center gap-2">
                Daftar Sekarang
                <BsArrowRight className="text-lg" />
              </Link>
              <Link href="/auth/login" className="bg-white text-gray-700 border-2 border-gray-200 font-medium py-3 px-8 rounded-full hover:border-pink-300 hover:bg-pink-50 transition-all">
                Login Admin
              </Link>
            </div>
          </div>

          {/* Feature Preview */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <FeatureCard
              icon={<FaChartLine className="text-3xl text-pink-500" />}
              title="Growth Tracking"
              description="Pantau grafik perkembangan sesuai standar WHO dengan visualisasi interaktif"
              gradient="from-pink-100 to-pink-50"
            />
            <FeatureCard
              icon={<FaBookMedical className="text-3xl text-blue-500" />}
              title="Edukasi Kesehatan"
              description="Artikel dan panduan dari tenaga kesehatan terpercaya"
              gradient="from-blue-100 to-blue-50"
            />
            <FeatureCard
              icon={<FaUsers className="text-3xl text-emerald-500" />}
              title="Dukungan Profesional"
              description="Monitoring oleh puskesmas dan notifikasi penting"
              gradient="from-emerald-100 to-emerald-50"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-500/5 via-white to-blue-500/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Mulai Perjalanan Kesehatan Si Kecil</h2>
          <p className="text-gray-600 mb-8">
            Bergabung dengan ratusan orang tua yang telah mempercayakan pemantauan gizi anak mereka
          </p>
          <Link href="/auth/register" className="btn-secondary inline-flex items-center gap-2">
            <GiGrowth className="text-xl" />
            Daftar Gratis Sekarang
          </Link>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description, gradient }: any) {
  return (
    <div className={`card border-0 bg-gradient-to-br ${gradient}`}>
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3 text-gray-800">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}