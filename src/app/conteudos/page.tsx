import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Lock, Search, Filter, Clock, Eye, Star, TrendingUp, DollarSign, Brain, Target, Users, BookOpen } from "lucide-react"

export default function ConteudosPage() {
  const allContent = [
    // Mentalidade Milionária
    {
      id: 1,
      title: "Os 7 Hábitos dos Milionários",
      description: "Descubra os hábitos diários que separam os ricos dos pobres. Baseado em estudos com mais de 1000 milionários.",
      category: "Mentalidade",
      duration: "45 min",
      thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=225&fit=crop",
      premium: true,
      views: "12.5k",
      rating: 4.9,
      level: "Iniciante",
      topics: ["Disciplina", "Rotina", "Mindset", "Produtividade"]
    },
    {
      id: 2,
      title: "Mentalidade de Abundância vs Escassez",
      description: "Como reprogramar sua mente para pensar como os ricos e atrair oportunidades.",
      category: "Mentalidade",
      duration: "38 min",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop",
      premium: true,
      views: "9.8k",
      rating: 4.8,
      level: "Intermediário",
      topics: ["Psicologia", "Crenças", "Autoconfiança"]
    },
    {
      id: 3,
      title: "O Poder da Visualização Financeira",
      description: "Técnicas de visualização usadas por atletas olímpicos aplicadas às finanças.",
      category: "Mentalidade",
      duration: "32 min",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop",
      premium: false,
      views: "15.2k",
      rating: 4.7,
      level: "Iniciante",
      topics: ["Visualização", "Metas", "Foco"]
    },

    // Investimentos
    {
      id: 4,
      title: "Investimentos para Iniciantes",
      description: "Como começar a investir com apenas R$ 100. Passo a passo completo para seu primeiro investimento.",
      category: "Investimentos",
      duration: "52 min",
      thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=225&fit=crop",
      premium: false,
      views: "18.7k",
      rating: 4.9,
      level: "Iniciante",
      topics: ["Tesouro Direto", "CDB", "Fundos", "Corretoras"]
    },
    {
      id: 5,
      title: "Análise Fundamentalista de Ações",
      description: "Como analisar empresas como Warren Buffett e escolher ações vencedoras.",
      category: "Investimentos",
      duration: "67 min",
      thumbnail: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=225&fit=crop",
      premium: true,
      views: "11.3k",
      rating: 4.8,
      level: "Avançado",
      topics: ["Balanços", "DRE", "Valuation", "Múltiplos"]
    },
    {
      id: 6,
      title: "Diversificação Inteligente de Carteira",
      description: "Estratégias de diversificação que protegem e multiplicam seu patrimônio.",
      category: "Investimentos",
      duration: "43 min",
      thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=225&fit=crop",
      premium: true,
      views: "8.9k",
      rating: 4.7,
      level: "Intermediário",
      topics: ["Alocação", "Risco", "Rebalanceamento"]
    },

    // Renda Passiva
    {
      id: 7,
      title: "5 Estratégias de Renda Passiva",
      description: "Formas comprovadas de gerar renda enquanto dorme. Casos reais e números.",
      category: "Renda Passiva",
      duration: "58 min",
      thumbnail: "https://images.unsplash.com/photo-1554224154-26032fced8bd?w=400&h=225&fit=crop",
      premium: true,
      views: "22.1k",
      rating: 4.9,
      level: "Intermediário",
      topics: ["Dividendos", "Aluguel", "Royalties", "Negócios"]
    },
    {
      id: 8,
      title: "Fundos Imobiliários: Guia Completo",
      description: "Como construir uma carteira de FIIs que paga R$ 5.000/mês em dividendos.",
      category: "Renda Passiva",
      duration: "71 min",
      thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=225&fit=crop",
      premium: true,
      views: "16.4k",
      rating: 4.8,
      level: "Intermediário",
      topics: ["FIIs", "Dividendos", "Imóveis", "Yield"]
    },

    // Empreendedorismo
    {
      id: 9,
      title: "Do Zero ao Primeiro Milhão",
      description: "História real de como construí meu primeiro milhão aos 28 anos. Erros e acertos.",
      category: "Empreendedorismo",
      duration: "89 min",
      thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=225&fit=crop",
      premium: true,
      views: "31.2k",
      rating: 5.0,
      level: "Avançado",
      topics: ["Negócios", "Vendas", "Marketing", "Escalabilidade"]
    },
    {
      id: 10,
      title: "Validação de Ideias de Negócio",
      description: "Como testar suas ideias antes de investir tempo e dinheiro.",
      category: "Empreendedorismo",
      duration: "41 min",
      thumbnail: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=225&fit=crop",
      premium: false,
      views: "13.7k",
      rating: 4.6,
      level: "Iniciante",
      topics: ["MVP", "Pesquisa", "Mercado", "Clientes"]
    }
  ]

  const categories = [
    { name: "Todos", icon: BookOpen, count: allContent.length },
    { name: "Mentalidade", icon: Brain, count: 3 },
    { name: "Investimentos", icon: TrendingUp, count: 3 },
    { name: "Renda Passiva", icon: DollarSign, count: 2 },
    { name: "Empreendedorismo", icon: Target, count: 2 }
  ]

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante": return "bg-green-500"
      case "Intermediário": return "bg-yellow-500"
      case "Avançado": return "bg-red-500"
      default: return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Biblioteca de <span className="text-[#D4AF37]">Conteúdos</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Mais de 200 vídeos, cursos e materiais exclusivos para transformar sua vida financeira
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input 
                placeholder="Buscar conteúdos..." 
                className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-48 bg-gray-900 border-gray-700">
                <SelectValue placeholder="Nível" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os níveis</SelectItem>
                <SelectItem value="iniciante">Iniciante</SelectItem>
                <SelectItem value="intermediario">Intermediário</SelectItem>
                <SelectItem value="avancado">Avançado</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-48 bg-gray-900 border-gray-700">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recentes">Mais recentes</SelectItem>
                <SelectItem value="populares">Mais populares</SelectItem>
                <SelectItem value="avaliacao">Melhor avaliação</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className={`${index === 0 ? 'bg-[#D4AF37] text-black hover:bg-[#B8941F]' : 'border-gray-700 text-gray-300 hover:border-[#D4AF37] hover:text-[#D4AF37]'}`}
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allContent.map((content) => (
              <Card key={content.id} className="bg-gray-900 border-gray-800 hover:border-[#D4AF37] transition-all group overflow-hidden">
                <div className="relative">
                  <img 
                    src={content.thumbnail} 
                    alt={content.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="sm" className="bg-[#D4AF37] hover:bg-[#B8941F] text-black">
                      <Play className="w-4 h-4 mr-2" />
                      {content.premium ? 'Assinar para Assistir' : 'Assistir Grátis'}
                    </Button>
                  </div>
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className={`${getLevelColor(content.level)} text-white text-xs`}>
                      {content.level}
                    </Badge>
                  </div>
                  
                  {content.premium && (
                    <Badge className="absolute top-3 right-3 bg-[#D4AF37] text-black">
                      <Lock className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                  
                  <div className="absolute bottom-3 left-3 bg-black/80 px-2 py-1 rounded text-sm flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {content.duration}
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-gray-800 text-gray-300">
                      {content.category}
                    </Badge>
                    <div className="flex items-center text-sm text-gray-400">
                      <Eye className="w-3 h-3 mr-1" />
                      {content.views}
                    </div>
                  </div>
                  
                  <CardTitle className="text-lg group-hover:text-[#D4AF37] transition-colors line-clamp-2">
                    {content.title}
                  </CardTitle>
                  
                  <CardDescription className="text-gray-400 line-clamp-2">
                    {content.description}
                  </CardDescription>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-[#D4AF37] mr-1" />
                      <span className="text-sm font-medium">{content.rating}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {content.topics.slice(0, 2).map((topic, index) => (
                        <Badge key={index} variant="outline" className="text-xs border-gray-700 text-gray-400">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
          
          {/* Load More */}
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black">
              Carregar Mais Conteúdos
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Premium */}
      <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-[#D4AF37] to-yellow-500 p-8 rounded-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Desbloqueie Todo o Conteúdo Premium
            </h2>
            <p className="text-xl text-black/80 mb-6">
              Acesse mais de 150 vídeos exclusivos, mentorias ao vivo e materiais para download
            </p>
            <Button size="lg" className="bg-black hover:bg-gray-900 text-white px-8 py-3">
              Assinar Agora - R$ 79,90/mês
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}