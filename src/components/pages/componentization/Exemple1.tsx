import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Code } from "lucide-react";

export const Exemple1 = () => {
  return (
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
  );
};
