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
import { Input } from "@/components/ui/input";
import { Shuffle, Key, CheckCircle, XCircle } from "lucide-react";

// Componente para demonstrar problema sem keys
const ListWithoutKeys = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Ana", age: 25 },
    { id: 2, name: "Bruno", age: 30 },
    { id: 3, name: "Carlos", age: 28 },
  ]);
  const [renderCount, setRenderCount] = useState(0);

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: `Pessoa ${items.length + 1}`,
      age: Math.floor(Math.random() * 40) + 20,
    };
    setItems([newItem, ...items]); // Adiciona no início
    setRenderCount((prev) => prev + 1);
  };

  const removeFirst = () => {
    setItems(items.slice(1));
    setRenderCount((prev) => prev + 1);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-red-600 flex items-center gap-2">
          <XCircle size={20} />❌ Lista SEM Keys (Problemática)
        </CardTitle>
        <CardDescription>
          Renders: {renderCount} | React não consegue identificar elementos
          únicos
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={addItem} variant="destructive" size="sm">
            Adicionar no Início
          </Button>
          <Button onClick={removeFirst} variant="outline" size="sm">
            Remover Primeiro
          </Button>
        </div>

        <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <h4 className="font-semibold text-red-900 mb-2">
            ⚠️ Problemas sem keys:
          </h4>
          <ul className="text-red-800 text-sm space-y-1">
            <li>• React recria todos os elementos</li>
            <li>• Estado de inputs pode ser perdido</li>
            <li>• Performance ruim em listas grandes</li>
            <li>• Animações podem quebrar</li>
          </ul>
        </div>

        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index} // ❌ Usando index como key (problemático)
              className="p-3 bg-red-100 border border-red-300 rounded flex justify-between items-center"
            >
              <div>
                <strong>{item.name}</strong> - {item.age} anos
              </div>
              <Badge variant="outline" className="bg-red-200 text-red-800">
                key={index}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

// Componente para demonstrar lista com keys corretas
const ListWithKeys = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Ana", age: 25 },
    { id: 2, name: "Bruno", age: 30 },
    { id: 3, name: "Carlos", age: 28 },
  ]);
  const [renderCount, setRenderCount] = useState(0);

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: `Pessoa ${items.length + 1}`,
      age: Math.floor(Math.random() * 40) + 20,
    };
    setItems([newItem, ...items]); // Adiciona no início
    setRenderCount((prev) => prev + 1);
  };

  const removeFirst = () => {
    setItems(items.slice(1));
    setRenderCount((prev) => prev + 1);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-green-600 flex items-center gap-2">
          <CheckCircle size={20} />✅ Lista COM Keys (Otimizada)
        </CardTitle>
        <CardDescription>
          Renders: {renderCount} | React identifica cada elemento unicamente
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={addItem} size="sm">
            Adicionar no Início
          </Button>
          <Button onClick={removeFirst} variant="outline" size="sm">
            Remover Primeiro
          </Button>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <h4 className="font-semibold text-green-900 mb-2">
            ✅ Vantagens com keys:
          </h4>
          <ul className="text-green-800 text-sm space-y-1">
            <li>• React reutiliza elementos existentes</li>
            <li>• Estado de inputs é preservado</li>
            <li>• Performance otimizada</li>
            <li>• Animações funcionam corretamente</li>
          </ul>
        </div>

        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id} // ✅ Usando ID único como key
              className="p-3 bg-green-100 border border-green-300 rounded flex justify-between items-center"
            >
              <div>
                <strong>{item.name}</strong> - {item.age} anos
              </div>
              <Badge variant="outline" className="bg-green-200 text-green-800">
                key={item.id}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

// Componente para demonstrar reconciliation com inputs
const InputReconciliation = () => {
  const [showInputs, setShowInputs] = useState(true);
  const [useKeys, setUseKeys] = useState(false);

  const toggleInputs = () => {
    setShowInputs(!showInputs);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>🔄 Reconciliation com Inputs</CardTitle>
        <CardDescription>
          Veja como keys afetam o estado de componentes
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Button onClick={toggleInputs} variant="outline">
            {showInputs ? "Esconder" : "Mostrar"} Inputs
          </Button>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={useKeys}
              onChange={(e) => setUseKeys(e.target.checked)}
            />
            Usar keys únicas
          </label>
        </div>

        {showInputs && (
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold">Digite algo nos campos abaixo:</h4>

            {useKeys ? (
              // Com keys únicas
              <div className="space-y-2">
                <Input key="name" placeholder="Nome (com key única)" />
                <Input key="email" placeholder="Email (com key única)" />
                <Input key="phone" placeholder="Telefone (com key única)" />
              </div>
            ) : (
              // Sem keys ou com keys baseadas em posição
              <div className="space-y-2">
                <Input placeholder="Nome (sem key)" />
                <Input placeholder="Email (sem key)" />
                <Input placeholder="Telefone (sem key)" />
              </div>
            )}
          </div>
        )}

        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-900 mb-2">🧪 Experimento:</h4>
          <ol className="text-blue-800 text-sm space-y-1">
            <li>1. Digite algo nos campos de input</li>
            <li>2. Clique em "Esconder Inputs"</li>
            <li>3. Clique em "Mostrar Inputs"</li>
            <li>4. Ative/desative "Usar keys únicas" e repita</li>
          </ol>
          <p className="text-blue-800 text-sm mt-2">
            <strong>Resultado:</strong> Com keys únicas, o React preserva o
            estado dos inputs!
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// Visualização do algoritmo de reconciliation
const ReconciliationVisualization = () => {
  const [step, setStep] = useState(0);

  const scenarios = [
    {
      title: "Cenário 1: Lista Simples",
      before: [
        { key: "a", value: "Item A" },
        { key: "b", value: "Item B" },
        { key: "c", value: "Item C" },
      ],
      after: [
        { key: "a", value: "Item A" },
        { key: "d", value: "Item D" }, // Novo item
        { key: "b", value: "Item B" },
        { key: "c", value: "Item C" },
      ],
      operations: [
        "✅ Reutilizar Item A (key='a')",
        "🆕 Criar Item D (key='d')",
        "✅ Reutilizar Item B (key='b')",
        "✅ Reutilizar Item C (key='c')",
      ],
    },
    {
      title: "Cenário 2: Reordenação",
      before: [
        { key: "1", value: "Primeiro" },
        { key: "2", value: "Segundo" },
        { key: "3", value: "Terceiro" },
      ],
      after: [
        { key: "3", value: "Terceiro" },
        { key: "1", value: "Primeiro" },
        { key: "2", value: "Segundo" },
      ],
      operations: [
        "🔄 Mover Terceiro para posição 0",
        "🔄 Mover Primeiro para posição 1",
        "🔄 Mover Segundo para posição 2",
      ],
    },
    {
      title: "Cenário 3: Remoção",
      before: [
        { key: "x", value: "Item X" },
        { key: "y", value: "Item Y" },
        { key: "z", value: "Item Z" },
      ],
      after: [
        { key: "x", value: "Item X" },
        { key: "z", value: "Item Z" },
      ],
      operations: [
        "✅ Manter Item X (key='x')",
        "🗑️ Remover Item Y (key='y')",
        "✅ Manter Item Z (key='z')",
      ],
    },
  ];

  const currentScenario = scenarios[step];

  return (
    <Card>
      <CardHeader>
        <CardTitle>🔍 Visualização do Algoritmo</CardTitle>
        <CardDescription>
          Como o React decide o que fazer com cada elemento
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">{currentScenario.title}</h3>
          <div className="flex gap-2">
            <Button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              variant="outline"
              size="sm"
            >
              Anterior
            </Button>
            <Button
              onClick={() => setStep(Math.min(scenarios.length - 1, step + 1))}
              disabled={step === scenarios.length - 1}
              size="sm"
            >
              Próximo
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-blue-600">
              Antes (Virtual DOM antigo)
            </h4>
            <div className="space-y-2">
              {currentScenario.before.map((item) => (
                <div
                  key={item.key}
                  className="p-2 bg-blue-100 border border-blue-300 rounded text-sm"
                >
                  <div className="font-mono">key="{item.key}"</div>
                  <div>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-green-600">
              Depois (Virtual DOM novo)
            </h4>
            <div className="space-y-2">
              {currentScenario.after.map((item) => (
                <div
                  key={item.key}
                  className="p-2 bg-green-100 border border-green-300 rounded text-sm"
                >
                  <div className="font-mono">key="{item.key}"</div>
                  <div>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-purple-600">
              Operações do React
            </h4>
            <div className="space-y-2">
              {currentScenario.operations.map((operation, index) => (
                <div
                  key={index}
                  className="p-2 bg-purple-50 border border-purple-200 rounded text-sm"
                >
                  {operation}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const Reconciliation = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-600 to-pink-700 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Shuffle />
            Reconciliation
          </CardTitle>
          <CardDescription className="text-purple-100 text-lg">
            Como o React decide o que atualizar e quando atualizar
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Conceito Principal */}
      <Card>
        <CardHeader>
          <CardTitle>🤔 O que é Reconciliation?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 text-lg">
            Reconciliation é o <strong>algoritmo que o React usa</strong> para
            comparar o Virtual DOM antigo com o novo e decidir quais mudanças
            realmente precisam ser feitas no DOM real.
          </p>

          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-semibold text-purple-900 mb-2">
              🕵️ Analogia do Detetive
            </h4>
            <p className="text-purple-800">
              Imagine um detetive comparando duas fotos de uma sala para
              encontrar as diferenças. O React é como esse detetive: ele compara
              o "antes" e "depois" e identifica exatamente o que mudou, onde
              mudou, e qual a forma mais eficiente de fazer as alterações.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="text-3xl mb-2">🔍</div>
              <h4 className="font-semibold text-blue-900">Comparar</h4>
              <p className="text-sm text-blue-700">
                Virtual DOM antigo vs novo
              </p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-semibold text-green-900">Identificar</h4>
              <p className="text-sm text-green-700">Quais elementos mudaram</p>
            </div>

            <div className="text-center p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-semibold text-orange-900">Otimizar</h4>
              <p className="text-sm text-orange-700">
                Mínimas operações no DOM
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Importância das Keys */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key />
            🔑 A Importância das Keys
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">
            Keys são <strong>identificadores únicos</strong> que ajudam o React
            a entender qual elemento é qual durante o processo de
            reconciliation.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-green-600">✅ Keys Boas:</h4>
              <div className="space-y-2">
                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                  <code className="text-sm">key={`{user.id}`}</code>
                  <p className="text-xs text-green-700 mt-1">
                    ID único do banco de dados
                  </p>
                </div>
                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                  <code className="text-sm">key={`{product.sku}`}</code>
                  <p className="text-xs text-green-700 mt-1">
                    Código único do produto
                  </p>
                </div>
                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                  <code className="text-sm">key={`{email}`}</code>
                  <p className="text-xs text-green-700 mt-1">
                    Email (se único na lista)
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-red-600">❌ Keys Ruins:</h4>
              <div className="space-y-2">
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                  <code className="text-sm">key={`{index}`}</code>
                  <p className="text-xs text-red-700 mt-1">
                    Índice do array (problemático)
                  </p>
                </div>
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                  <code className="text-sm">key={`{Math.random()}`}</code>
                  <p className="text-xs text-red-700 mt-1">
                    Valor aleatório (muito ruim)
                  </p>
                </div>
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                  <code className="text-sm">key={`{Date.now()}`}</code>
                  <p className="text-xs text-red-700 mt-1">
                    Timestamp (muda sempre)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exemplos Práticos */}
      <Tabs defaultValue="comparacao" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comparacao">Comparação</TabsTrigger>
          <TabsTrigger value="inputs">Inputs</TabsTrigger>
          <TabsTrigger value="algoritmo">Algoritmo</TabsTrigger>
        </TabsList>

        <TabsContent value="comparacao" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <ListWithoutKeys />
            <ListWithKeys />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>📊 Comparação de Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Operação</th>
                      <th className="text-left p-3 font-semibold text-red-600">
                        Sem Keys
                      </th>
                      <th className="text-left p-3 font-semibold text-green-600">
                        Com Keys
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Adicionar no início</td>
                      <td className="p-3 text-red-700">
                        Recria todos os elementos
                      </td>
                      <td className="p-3 text-green-700">
                        Cria apenas o novo elemento
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Reordenar lista</td>
                      <td className="p-3 text-red-700">
                        Atualiza conteúdo de todos
                      </td>
                      <td className="p-3 text-green-700">
                        Move elementos existentes
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Remover item</td>
                      <td className="p-3 text-red-700">
                        Atualiza elementos seguintes
                      </td>
                      <td className="p-3 text-green-700">
                        Remove apenas o elemento
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Estado de inputs</td>
                      <td className="p-3 text-red-700">Pode ser perdido</td>
                      <td className="p-3 text-green-700">
                        Preservado corretamente
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inputs" className="space-y-6">
          <InputReconciliation />

          <Card>
            <CardHeader>
              <CardTitle>🧠 Por que isso acontece?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-red-600 mb-3">
                    ❌ Sem keys únicas:
                  </h4>
                  <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                    <ol className="text-red-800 text-sm space-y-2">
                      <li>1. React vê que os inputs "sumiram"</li>
                      <li>2. Quando reaparecem, React cria novos elementos</li>
                      <li>3. Novos elementos = estado zerado</li>
                      <li>4. Seu texto digitado se perde 😢</li>
                    </ol>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-green-600 mb-3">
                    ✅ Com keys únicas:
                  </h4>
                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                    <ol className="text-green-800 text-sm space-y-2">
                      <li>1. React identifica cada input pela key</li>
                      <li>
                        2. Quando reaparecem, React reconhece os elementos
                      </li>
                      <li>3. Elementos reconhecidos = estado preservado</li>
                      <li>4. Seu texto digitado permanece! 🎉</li>
                    </ol>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="algoritmo" className="space-y-6">
          <ReconciliationVisualization />

          <Card>
            <CardHeader>
              <CardTitle>⚙️ Como o Algoritmo Funciona</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">
                    🔄 Processo de Reconciliation:
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        1
                      </div>
                      <div>
                        <h5 className="font-medium">Comparação por Tipo</h5>
                        <p className="text-sm text-gray-600">
                          Se o tipo mudou (div → span), recria o elemento
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        2
                      </div>
                      <div>
                        <h5 className="font-medium">Comparação por Key</h5>
                        <p className="text-sm text-gray-600">
                          Usa keys para identificar elementos únicos
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        3
                      </div>
                      <div>
                        <h5 className="font-medium">Comparação por Props</h5>
                        <p className="text-sm text-gray-600">
                          Atualiza apenas props que mudaram
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        4
                      </div>
                      <div>
                        <h5 className="font-medium">Recursão nos Filhos</h5>
                        <p className="text-sm text-gray-600">
                          Aplica o mesmo processo nos elementos filhos
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">🎯 Otimizações:</h4>
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                      <h5 className="font-medium text-blue-900">Heurísticas</h5>
                      <p className="text-sm text-blue-800">
                        Assume que elementos do mesmo tipo em posições similares
                        são os mesmos
                      </p>
                    </div>

                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <h5 className="font-medium text-green-900">Batching</h5>
                      <p className="text-sm text-green-800">
                        Agrupa múltiplas mudanças em uma única atualização
                      </p>
                    </div>

                    <div className="bg-purple-50 p-3 rounded border-l-4 border-purple-500">
                      <h5 className="font-medium text-purple-900">Bailout</h5>
                      <p className="text-sm text-purple-800">
                        Para a comparação se nada mudou em um subtree
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Resumo e Boas Práticas */}
      <Card>
        <CardHeader>
          <CardTitle>📝 Resumo e Boas Práticas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-green-600 mb-3">✅ Faça:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>Use keys únicas e estáveis (IDs do banco, SKUs)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>Mantenha a estrutura de componentes consistente</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>
                    Evite criar componentes dentro de render functions
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>
                    Use React.memo para otimizar re-renders desnecessários
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-red-600 mb-3">❌ Evite:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>
                    Usar índices de array como keys em listas dinâmicas
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Gerar keys aleatórias ou baseadas em timestamp</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Mudar tipos de elementos condicionalmente</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Criar objetos ou funções dentro do JSX</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">💡 Lembre-se:</h4>
            <p className="text-blue-800 text-sm">
              O algoritmo de Reconciliation é uma das principais razões pelas
              quais o React é tão eficiente. Entender como ele funciona te ajuda
              a escrever código mais performático e evitar bugs sutis
              relacionados ao estado de componentes.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reconciliation;
