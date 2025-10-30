import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-black/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-[#D4AF37] to-yellow-500 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xl">F</span>
            </div>
            <span className="text-2xl font-bold text-[#D4AF37]">Fean Nations</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
              Início
            </Link>
            <Link href="/conteudos" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
              Conteúdos
            </Link>
            <Link href="/planos" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
              Planos
            </Link>
            <Link href="/sobre" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
              Sobre
            </Link>
            <Link href="/contato" className="text-gray-300 hover:text-[#D4AF37] transition-colors">
              Contato
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-300 hover:text-[#D4AF37]">
              Entrar
            </Button>
            <Button className="bg-[#D4AF37] hover:bg-[#B8941F] text-black font-semibold">
              Assinar Agora
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-[#D4AF37]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>
              <Link 
                href="/conteudos" 
                className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Conteúdos
              </Link>
              <Link 
                href="/planos" 
                className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Planos
              </Link>
              <Link 
                href="/sobre" 
                className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
              <Link 
                href="/contato" 
                className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-800">
                <Button variant="ghost" className="text-gray-300 hover:text-[#D4AF37] justify-start">
                  Entrar
                </Button>
                <Button className="bg-[#D4AF37] hover:bg-[#B8941F] text-black font-semibold">
                  Assinar Agora
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}