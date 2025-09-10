import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, MessageCircle, Share2, Code, Layers } from "lucide-react";

// Componente de exemplo - Card de usuário
type UserCardProps = {
  name: string;
  role: string;
  avatar?: string;
  isOnline: boolean;
};

const UserCard = ({ name, role, avatar, isOnline }: UserCardProps) => {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="relative mx-auto">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
            {avatar || name.charAt(0)}
          </div>
          {isOnline && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
          )}
        </div>
        <CardTitle className="text-lg">{name}</CardTitle>
        <CardDescription>{role}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <Button
            variant={isLiked ? "default" : "outline"}
            size="sm"
            onClick={handleLike}
            className="flex items-center gap-2"
          >
            <Heart size={16} className={isLiked ? "fill-current" : ""} />
            {likes}
          </Button>
          <Button variant="outline" size="sm">
            <MessageCircle size={16} />
          </Button>
          <Button variant="outline" size="sm">
            <Share2 size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Componente de exemplo - Botão customizado
type CustomButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  size?: "small" | "medium" | "large";
  onClick?: () => void;
  disabled?: boolean;
};

const CustomButton = ({
  children,
  variant = "primary",
  size = "medium",
  onClick,
  disabled,
}: CustomButtonProps) => {
  const baseClasses =
    "font-medium rounded-lg transition-colors focus:outline-none focus:ring-2";

  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500",
    secondary:
      "bg-gray-200 hover:bg-gray-300 text-gray-900 focus:ring-gray-500",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
  };

  const sizes = {
    small: "px-3 py-1.5 text-sm",
    medium: "px-4 py-2 text-base",
    large: "px-6 py-3 text-lg",
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${
    disabled ? "opacity-50 cursor-not-allowed" : ""
  }`;

  return (
    <button className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

const Componentizacao = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Layers />
            Componentização
          </CardTitle>
          <CardDescription className="text-blue-100 text-lg">
            Aprenda a criar componentes reutilizáveis e organizados
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Conceitos */}
      <Card>
        <CardHeader>
          <CardTitle>🧩 O que são Componentes?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">
            Componentes são como <strong>peças de LEGO</strong> do seu
            aplicativo. Cada componente é uma função JavaScript que retorna JSX
            (uma sintaxe que parece HTML, mas é JavaScript).
          </p>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">💡 Analogia</h4>
            <p className="text-blue-800">
              Imagine que você está construindo uma casa. Em vez de construir
              tudo do zero, você usa peças pré-fabricadas: janelas, portas,
              tijolos. No React, os componentes são essas "peças pré-fabricadas"
              que você pode reutilizar em diferentes partes do seu app.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Exemplos Práticos */}
      <Tabs defaultValue="exemplo1" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="exemplo1">Componente Simples</TabsTrigger>
          <TabsTrigger value="exemplo2">Com Props</TabsTrigger>
          <TabsTrigger value="exemplo3">Com Estado</TabsTrigger>
        </TabsList>

        <TabsContent value="exemplo1" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code size={20} />
                Componente Simples
              </CardTitle>
              <CardDescription>
                Um componente básico que sempre renderiza a mesma coisa
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Código:</h4>
                  <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                    {`function WelcomeMessage() {
  return (
    <div className="text-center p-4 
                    bg-blue-100 rounded-lg">
      <h2>Bem-vindo ao React!</h2>
      <p>Você está aprendendo componentização</p>
    </div>
  )
}`}
                  </pre>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Resultado:</h4>
                  <div className="text-center p-4 bg-blue-100 rounded-lg">
                    <h2 className="text-xl font-bold text-blue-900">
                      Bem-vindo ao React!
                    </h2>
                    <p className="text-blue-700">
                      Você está aprendendo componentização
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemplo2" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code size={20} />
                Componente com Props
              </CardTitle>
              <CardDescription>
                Props são como "argumentos" que você passa para um componente
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Código:</h4>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                      {`function UserCard({ name, role, isOnline }) {
  return (
    <div className="p-4 border rounded-lg">
      <h3>{name}</h3>
      <p>{role}</p>
      <span className={isOnline ? 
        "text-green-600" : "text-gray-500"}>
        {isOnline ? "Online" : "Offline"}
      </span>
    </div>
  )
}

// Uso:
<UserCard 
  name="Ana Silva" 
  role="Desenvolvedora" 
  isOnline={true} 
/>`}
                    </pre>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Resultado:</h4>
                    <div className="space-y-4">
                      <UserCard
                        name="Ana Silva"
                        role="Desenvolvedora Frontend"
                        isOnline={true}
                      />
                      <UserCard
                        name="João Santos"
                        role="Designer UX"
                        isOnline={false}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <h4 className="font-semibold text-green-900 mb-2">
                    ✅ Vantagem das Props
                  </h4>
                  <p className="text-green-800">
                    Com props, você pode reutilizar o mesmo componente com dados
                    diferentes. É como ter um molde que pode criar diferentes
                    objetos!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemplo3" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code size={20} />
                Componente com Estado
              </CardTitle>
              <CardDescription>
                Estado permite que o componente "lembre" de informações e mude
                ao longo do tempo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Código:</h4>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                      {`function CustomButton({ children, variant }) {
    const [clicks, setClicks] = useState(0)
    
    const handleClick = () => {
      setClicks(clicks + 1)
    }
    
    return (
      <button 
        onClick={handleClick}
        className="px-4 py-2 rounded"
      >
        {children} (clicado {clicks}x)
      </button>
    )
  }`}
                    </pre>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Resultado:</h4>
                    <div className="space-y-4">
                      <CustomButton variant="primary">
                        Botão Primário
                      </CustomButton>
                      <CustomButton variant="secondary">
                        Botão Secundário
                      </CustomButton>
                      <CustomButton variant="danger">
                        Botão de Perigo
                      </CustomButton>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
                  <h4 className="font-semibold text-purple-900 mb-2">
                    🔄 Como funciona o Estado
                  </h4>
                  <p className="text-purple-800">
                    Cada vez que você clica no botão, o React "re-renderiza" o
                    componente com o novo valor. É como se ele redesenhasse
                    apenas essa parte da tela!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Boas Práticas */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Boas Práticas de Componentização</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-800 mt-1"
                >
                  ✅
                </Badge>
                <div>
                  <h4 className="font-semibold">
                    Uma responsabilidade por componente
                  </h4>
                  <p className="text-sm text-gray-600">
                    Cada componente deve fazer apenas uma coisa bem feita
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-800 mt-1"
                >
                  ✅
                </Badge>
                <div>
                  <h4 className="font-semibold">Nomes descritivos</h4>
                  <p className="text-sm text-gray-600">
                    Use nomes que deixem claro o que o componente faz
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-800 mt-1"
                >
                  ✅
                </Badge>
                <div>
                  <h4 className="font-semibold">Componentes pequenos</h4>
                  <p className="text-sm text-gray-600">
                    Prefira vários componentes pequenos a um grande
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Badge
                  variant="outline"
                  className="bg-red-100 text-red-800 mt-1"
                >
                  ❌
                </Badge>
                <div>
                  <h4 className="font-semibold">Componentes gigantes</h4>
                  <p className="text-sm text-gray-600">
                    Evite componentes com mais de 200 linhas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Badge
                  variant="outline"
                  className="bg-red-100 text-red-800 mt-1"
                >
                  ❌
                </Badge>
                <div>
                  <h4 className="font-semibold">Muitas props</h4>
                  <p className="text-sm text-gray-600">
                    Se tem mais de 5-7 props, talvez precise dividir
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Badge
                  variant="outline"
                  className="bg-red-100 text-red-800 mt-1"
                >
                  ❌
                </Badge>
                <div>
                  <h4 className="font-semibold">Lógica complexa misturada</h4>
                  <p className="text-sm text-gray-600">
                    Separe lógica de negócio da apresentação
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Componentizacao;
