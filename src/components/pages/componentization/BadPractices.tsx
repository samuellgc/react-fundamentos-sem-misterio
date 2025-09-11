import { Badge } from "@/components/ui/badge";

export const BadPractices = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <Badge variant="outline" className="bg-red-100 text-red-800 mt-1">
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
        <Badge variant="outline" className="bg-red-100 text-red-800 mt-1">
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
        <Badge variant="outline" className="bg-red-100 text-red-800 mt-1">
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
  );
};
