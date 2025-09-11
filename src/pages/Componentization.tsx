import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Layers } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Exemple1 } from "@/components/pages/componentization/Exemple1";
import { Exemple2 } from "@/components/pages/componentization/Exemple2";
import { Exemple3 } from "@/components/pages/componentization/Exemple3";
import { GoodPractices } from "@/components/pages/componentization/GoodPractices";
import { BadPractices } from "@/components/pages/componentization/BadPractices";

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
          <Exemple1 />
        </TabsContent>

        <TabsContent value="exemplo2" className="space-y-4">
          <Exemple2 />
        </TabsContent>

        <TabsContent value="exemplo3" className="space-y-4">
          <Exemple3 />
        </TabsContent>
      </Tabs>

      {/* Boas Práticas */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Boas Práticas de Componentização</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <GoodPractices />

            <BadPractices />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Componentizacao;
