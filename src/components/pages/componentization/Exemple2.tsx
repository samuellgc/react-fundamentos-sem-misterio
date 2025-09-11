import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Code } from "lucide-react";
import { UserCard } from "./UserCard";

export const Exemple2 = () => {
  return (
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
              diferentes. É como ter um molde que pode criar diferentes objetos!
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
