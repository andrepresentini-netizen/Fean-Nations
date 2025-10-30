import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Lock, Star, TrendingUp, DollarSign, Brain, Target, Users } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const featuredContent = [
    {
      id: 1,
      title: "Os 7 Hábitos dos Milionários",
      description: "Descubra os hábitos diários que separam os ricos dos pobres",
      category: "Mentalidade",
      duration: "45 min",
      thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=225&fit=crop",
      premium: true,
      views: "12.5k"
    },
    {
      id: 2,
      title: "Investimentos para Iniciantes",
      description: "Como começar a investir com apenas R$ 100",
      category: "Investimentos",
      duration: "32 min",
      thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=225&fit=crop",
      premium: false,
      views: "8.2k"
    },
    {
      id: 3,
      title: "Estratégias de Renda Passiva",
      description: "5 formas comprovadas de gerar renda enquanto dorme",
      category: "Renda Passiva",
      duration: "38 min",
      thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=225&fit=crop",
      premium: true,
      views: "15.7k"
    }
  ]

  const categories = [
    { name: "Mentalidade", icon: Brain, count: 24, color: "bg-purple-500" },
    { name: "Investimentos", icon: TrendingUp, count: 18, color: "bg-green-500" },
    { name: "Renda Passiva", icon: DollarSign, count: 12, color: "bg-blue-500" },
    { name: "Empreendedorismo", icon: Target, count: 15, color: "bg-orange-500" },
    { name: "Networking", icon: Users, count: 9, color: "bg-pink-500" }
  ]

  const plans = [
    {
      name: "Básico",
      price: "R$ 29,90",
      period: "/mês",
      features: [
        "Acesso a conteúdos básicos",
        "5 vídeos por mês",
        "Comunidade exclusiva",
        "Suporte por email"
      ],
      popular: false
    },
    {
      name: "Pro",
      price: "R$ 79,90",
      period: "/mês",
      features: [
        "Acesso total aos conteúdos",
        "Vídeos ilimitados",
        "Mentorias ao vivo mensais",
        "Comunidade VIP",
        "Suporte prioritário",
        "Materiais para download"
      ],
      popular: true
    },
    {
      name: "Elite",
      price: "R$ 149,90",
      period: "/mês",
      features: [
        "Tudo do plano Pro",
        "Mentoria 1:1 mensal",
        "Acesso antecipado",
        "Grupo privado no Telegram",
        "Consultoria personalizada",
        "Certificados de conclusão"
      ],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-4xl mx-auto">
          <Badge className="mb-6 bg-[#D4AF37] text-black font-semibold">
            🏆 Plataforma #1 em Educação Financeira
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#D4AF37] to-yellow-200 bg-clip-text text-transparent">
            Fean Nations
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Transforme sua mentalidade financeira e construa riqueza real com estratégias comprovadas dos maiores investidores do mundo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#D4AF37] hover:bg-[#B8941F] text-black font-semibold px-8 py-4 text-lg">
              Começar Agora
            </Button>
            <Button size="lg" variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black px-8 py-4 text-lg">
              Ver Conteúdos Gratuitos
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">50k+</div>
              <div className="text-gray-400">Membros Ativos</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">200+</div>
              <div className="text-gray-400">Vídeos Exclusivos</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">R$ 2.5M</div>
              <div className="text-gray-400">Gerados pelos Alunos</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">98%</div>
              <div className="text-gray-400">Satisfação</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Categorias de <span className="text-[#D4AF37]">Conteúdo</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-[#D4AF37] transition-all cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-400">{category.count} conteúdos</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Conteúdos em <span className="text-[#D4AF37]">Destaque</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredContent.map((content) => (
              <Card key={content.id} className="bg-black border-gray-800 hover:border-[#D4AF37] transition-all group overflow-hidden">
                <div className="relative">
                  <img 
                    src={content.thumbnail} 
                    alt={content.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="sm" className="bg-[#D4AF37] hover:bg-[#B8941F] text-black">
                      <Play className="w-4 h-4 mr-2" />
                      Assistir
                    </Button>
                  </div>
                  {content.premium && (
                    <Badge className="absolute top-3 right-3 bg-[#D4AF37] text-black">
                      <Lock className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/80 px-2 py-1 rounded text-sm">
                    {content.duration}
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-gray-800 text-gray-300">
                      {content.category}
                    </Badge>
                    <span className="text-sm text-gray-400">{content.views} views</span>
                  </div>
                  <CardTitle className="text-lg group-hover:text-[#D4AF37] transition-colors">
                    {content.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {content.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">
              Ver Todos os Conteúdos
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Escolha Seu <span className="text-[#D4AF37]">Plano</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Invista em você mesmo e acelere sua jornada rumo à independência financeira
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative bg-gray-900 border-gray-800 ${plan.popular ? 'border-[#D4AF37] scale-105' : ''} transition-all`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#D4AF37] text-black">
                    <Star className="w-3 h-3 mr-1" />
                    Mais Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-4">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-[#D4AF37]">{plan.price}</span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-[#D4AF37] hover:bg-[#B8941F] text-black' : 'bg-gray-800 hover:bg-gray-700'}`}
                    size="lg"
                  >
                    Começar Agora
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#D4AF37] to-yellow-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-black mb-6">
            Pronto para Transformar sua Vida Financeira?
          </h2>
          <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que já mudaram sua relação com o dinheiro e construíram patrimônio real
          </p>
          <Button size="lg" className="bg-black hover:bg-gray-900 text-white px-12 py-4 text-lg">
            Começar Minha Jornada Agora
          </Button>
        </div>
      </section>
    </div>
  )
}