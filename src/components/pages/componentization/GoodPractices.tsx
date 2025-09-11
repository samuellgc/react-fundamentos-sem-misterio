import { Badge } from "@/components/ui/badge";

export const GoodPractices = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <Badge variant="outline" className="bg-green-100 text-green-800 mt-1">
          ✅
        </Badge>
        <div>
          <h4 className="font-semibold">Uma responsabilidade por componente</h4>
          <p className="text-sm text-gray-600">
            Cada componente deve fazer apenas uma coisa bem feita
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Badge variant="outline" className="bg-green-100 text-green-800 mt-1">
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
        <Badge variant="outline" className="bg-green-100 text-green-800 mt-1">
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
  );
};
