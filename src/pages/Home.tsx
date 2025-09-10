import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router";
import {
  Layers,
  Zap,
  Eye,
  Shuffle,
  Wrench,
  Target,
  BookOpen,
  Users,
  Lightbulb,
} from "lucide-react";

const Home = () => {
  const sections = [
    {
      path: "/componentizacao",
      title: "Componentização",
      description: "Aprenda a criar e organizar componentes React",
      icon: Layers,
      color: "bg-blue-500",
    },
    {
      path: "/estado-eventos",
      title: "Estado & Eventos",
      description: "Entenda como gerenciar estado e eventos",
      icon: Zap,
      color: "bg-yellow-500",
    },
    {
      path: "/virtual-dom",
      title: "Virtual DOM",
      description: "Descubra como o Virtual DOM otimiza a performance",
      icon: Eye,
      color: "bg-green-500",
    },
    {
      path: "/reconciliation",
      title: "Reconciliation",
      description: "Veja como o React decide o que atualizar",
      icon: Shuffle,
      color: "bg-purple-500",
    },
    {
      path: "/hooks",
      title: "Hooks",
      description: "Explore os Hooks e suas regras fundamentais",
      icon: Wrench,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <CardHeader className="text-center py-12">
          <CardTitle className="text-4xl font-bold mb-4">
            🧑‍💻 Workshop: React para iniciantes
          </CardTitle>
          <CardDescription className="text-xl text-blue-100 max-w-3xl mx-auto">
            Entenda os fundamentos do React de forma prática e descomplicada,
            descobrindo não só como usar, mas também o que acontece por baixo
            dos panos.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Objetivos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="text-blue-600" />
            🎯 Objetivos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                1
              </Badge>
              <span>
                Apresentar os fundamentos essenciais do React: componentização,
                props, estado e eventos.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                2
              </Badge>
              <span>
                Explicar de forma simples como o Virtual DOM otimiza a
                atualização da interface.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                3
              </Badge>
              <span>
                Mostrar como o React decide o que atualizar e quando atualizar
                através do Reconciliation.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                4
              </Badge>
              <span>
                Introduzir o React Fiber, entendendo como ele melhora a
                performance de apps modernos.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                5
              </Badge>
              <span>
                Demonstrar erros e boas práticas com Hooks, entendendo os
                bastidores de sua execução.
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Metodologia */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="text-green-600" />
              📚 Metodologia
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <span>Aulas expositivas curtas com analogias visuais</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <span>Demonstrações práticas organizadas por rotas</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <span>Exemplos progressivos: do DOM manual até Virtual DOM</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <span>Material completo para consulta e prática</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="text-purple-600" />
              🚀 Público-alvo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <span>
                Iniciantes em React que querem aprender de forma clara
              </span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <span>
                Desenvolvedores que querem entender como o React funciona
              </span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <span>Quem quer ir além do "copiar e colar código"</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Seções do Workshop */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-orange-600" />
            📌 Conteúdo do Workshop
          </CardTitle>
          <CardDescription>
            Clique em qualquer seção para começar a explorar os conceitos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Link key={section.path} to={section.path}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardHeader className="text-center">
                      <div
                        className={`w-12 h-12 ${section.color} rounded-lg flex items-center justify-center mx-auto mb-2`}
                      >
                        <Icon className="text-white" size={24} />
                      </div>
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                      <CardDescription>{section.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Pré-requisitos */}
      <Card>
        <CardHeader>
          <CardTitle>🛠 Pré-requisitos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">📝</div>
              <h3 className="font-semibold mb-1">JavaScript</h3>
              <p className="text-sm text-gray-600">Conhecimentos básicos</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">🎨</div>
              <h3 className="font-semibold mb-1">HTML/CSS</h3>
              <p className="text-sm text-gray-600">Fundamentos essenciais</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">🚀</div>
              <h3 className="font-semibold mb-1">Vontade</h3>
              <p className="text-sm text-gray-600">De aprender!</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;
