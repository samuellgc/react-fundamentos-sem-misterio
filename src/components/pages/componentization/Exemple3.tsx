import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Code } from "lucide-react";
import { CustomButton } from "./CustomButton";

export const Exemple3 = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code size={20} />
          Componente com Estado
        </CardTitle>
        <CardDescription>
          Estado permite que o componente "lembre" de informações e mude ao
          longo do tempo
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
                <CustomButton variant="primary">Botão Primário</CustomButton>
                <CustomButton variant="secondary">
                  Botão Secundário
                </CustomButton>
                <CustomButton variant="danger">Botão de Perigo</CustomButton>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-semibold text-purple-900 mb-2">
              🔄 Como funciona o Estado
            </h4>
            <p className="text-purple-800">
              Cada vez que você clica no botão, o React "re-renderiza" o
              componente com o novo valor. É como se ele redesenhasse apenas
              essa parte da tela!
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
