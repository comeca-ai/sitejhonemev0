import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowDown } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Sophisticated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50/30 to-primary-50/20"></div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-[url('/binary-bg-light.png')] bg-cover bg-center opacity-5"></div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-primary-100/30 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-blue-100/40 rounded-full opacity-40 blur-3xl"></div>

      <div className="container mx-auto px-4 z-10 pt-24 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Content column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-block bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <span className="text-primary-700 font-medium">Especialista em Inteligência Artificial</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-gray-800 leading-tight">
              Separando{" "}
              <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                O Joio do Trigo
              </span>{" "}
              em IA
            </h1>

            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl bg-white/60 backdrop-blur-sm p-4 rounded-xl">
              Transformando dados em decisões inteligentes para maximizar resultados. Como especialista em inteligência
              artificial, ajudo empresas e líderes a navegarem no mundo complexo dos dados com clareza e precisão.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link href="/vamos-conversar">Vamos Conversar</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-primary-600 bg-white/80 backdrop-blur-sm text-primary-700 hover:bg-white px-8 py-6 text-lg rounded-full shadow-md hover:shadow-lg transition-all duration-300"
              >
                <Link href="#about">Conheça Mais</Link>
              </Button>
            </div>
          </div>

          {/* Image column */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-full border-2 border-primary-200/50 border-dashed"></div>

              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-100/50 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100/50 rounded-full blur-xl"></div>

              {/* Image container with glass effect */}
              <div className="relative rounded-full overflow-hidden border-8 border-white/90 shadow-2xl aspect-square">
                <Image
                  src="/jhoneme.jpeg"
                  alt="Jhonata Emerick - Especialista em IA"
                  fill
                  className="object-cover"
                  priority
                />

                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/10 to-transparent"></div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 right-4 bg-white rounded-full shadow-lg p-4">
                <div className="bg-primary-600 text-white h-16 w-16 rounded-full flex items-center justify-center font-bold text-xl">
                  500+
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white text-xs text-primary-800 font-medium py-1 px-2 rounded-full shadow-sm">
                  Projetos de IA
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center">
            <span className="text-primary-700 text-sm font-medium mb-2">Explore</span>
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-md border border-primary-100 text-primary-600 animate-bounce">
              <ArrowDown size={20} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
