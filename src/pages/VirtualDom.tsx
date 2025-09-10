import { useState, useRef } from "react";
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
import { Eye } from "lucide-react";

// Componente para demonstrar manipulação DOM manual
const ManualDOMExample = () => {
  const listRef = useRef<HTMLUListElement>(null);
  const [items, setItems] = useState(["Item 1", "Item 2", "Item 3"]);

  const addItemManual = () => {
    const newItem = `Item ${items.length + 1}`;

    // Manipulação DOM manual (não recomendado no React)
    const li = document.createElement("li");
    li.textContent = newItem;
    li.className = "p-2 bg-red-100 border border-red-300 rounded mb-2";
    listRef.current?.appendChild(li);

    setItems([...items, newItem]);
  };

  const clearManual = () => {
    if (listRef.current) {
      listRef.current.innerHTML = "";
    }
    setItems([]);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-red-600">
          ❌ DOM Manual (Não faça isso!)
        </CardTitle>
        <CardDescription>Exemplo de como NÃO fazer no React</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={addItemManual} variant="destructive" size="sm">
            Adicionar Item (Manual)
          </Button>
          <Button onClick={clearManual} variant="outline" size="sm">
            Limpar
          </Button>
        </div>
        <ul
          ref={listRef}
          className="space-y-2 min-h-[100px] border-2 border-dashed border-red-300 p-4 rounded"
        >
          {/* Items serão adicionados manualmente aqui */}
        </ul>
        <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
          <p className="text-red-800 text-sm">
            <strong>Problema:</strong> Mistura React com DOM manual causa
            inconsistências e bugs!
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// Componente para demonstrar a forma React
const ReactWayExample = () => {
  const [items, setItems] = useState(["Item 1", "Item 2", "Item 3"]);

  const addItem = () => {
    const newItem = `Item ${items.length + 1}`;
    setItems([...items, newItem]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const clearItems = () => {
    setItems([]);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-green-600">
          ✅ Forma React (Recomendado)
        </CardTitle>
        <CardDescription>Deixe o React gerenciar o DOM</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={addItem} size="sm">
            Adicionar Item
          </Button>
          <Button onClick={clearItems} variant="outline" size="sm">
            Limpar
          </Button>
        </div>
        <ul className="space-y-2 min-h-[100px] border-2 border-dashed border-green-300 p-4 rounded">
          {items.map((item, index) => (
            <li
              key={index}
              className="p-2 bg-green-100 border border-green-300 rounded flex justify-between items-center"
            >
              {item}
              <Button
                onClick={() => removeItem(index)}
                variant="outline"
                size="sm"
              >
                Remover
              </Button>
            </li>
          ))}
        </ul>
        <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
          <p className="text-green-800 text-sm">
            <strong>Vantagem:</strong> React gerencia tudo automaticamente e de
            forma otimizada!
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// Simulação simples do Virtual DOM
const VirtualDOMSimulation = () => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "1. Estado Inicial",
      description: "Componente com lista de 3 items",
      virtualDOM: {
        type: "ul",
        children: [
          { type: "li", props: { key: 0 }, children: "Item 1" },
          { type: "li", props: { key: 1 }, children: "Item 2" },
          { type: "li", props: { key: 2 }, children: "Item 3" },
        ],
      },
      realDOM: ["Item 1", "Item 2", "Item 3"],
    },
    {
      title: "2. Mudança de Estado",
      description: "Usuário adiciona um novo item",
      virtualDOM: {
        type: "ul",
        children: [
          { type: "li", props: { key: 0 }, children: "Item 1" },
          { type: "li", props: { key: 1 }, children: "Item 2" },
          { type: "li", props: { key: 2 }, children: "Item 3" },
          { type: "li", props: { key: 3 }, children: "Item 4", isNew: true },
        ],
      },
      realDOM: ["Item 1", "Item 2", "Item 3", "Item 4"],
    },
    {
      title: "3. Diff Algorithm",
      description: "React compara Virtual DOMs",
      virtualDOM: {
        type: "ul",
        children: [
          { type: "li", props: { key: 0 }, children: "Item 1" },
          { type: "li", props: { key: 1 }, children: "Item 2" },
          { type: "li", props: { key: 2 }, children: "Item 3" },
          {
            type: "li",
            props: { key: 3 },
            children: "Item 4",
            isNew: true,
            isDiff: true,
          },
        ],
      },
      realDOM: ["Item 1", "Item 2", "Item 3", "Item 4"],
    },
    {
      title: "4. Atualização Otimizada",
      description: "Apenas o novo elemento é adicionado ao DOM real",
      virtualDOM: {
        type: "ul",
        children: [
          { type: "li", props: { key: 0 }, children: "Item 1" },
          { type: "li", props: { key: 1 }, children: "Item 2" },
          { type: "li", props: { key: 2 }, children: "Item 3" },
          { type: "li", props: { key: 3 }, children: "Item 4" },
        ],
      },
      realDOM: ["Item 1", "Item 2", "Item 3", "Item 4"],
    },
  ];

  const currentStep = steps[step];

  return (
    <Card>
      <CardHeader>
        <CardTitle>🔍 Simulação do Virtual DOM</CardTitle>
        <CardDescription>
          Veja como o React otimiza as atualizações
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">{currentStep.title}</h3>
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
              onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
              disabled={step === steps.length - 1}
              size="sm"
            >
              Próximo
            </Button>
          </div>
        </div>

        <p className="text-gray-600">{currentStep.description}</p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-blue-600">
              Virtual DOM (Memória)
            </h4>
            <div className="bg-blue-50 p-4 rounded-lg border">
              <pre className="text-sm">
                {JSON.stringify(currentStep.virtualDOM, null, 2)}
              </pre>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-green-600">
              DOM Real (Navegador)
            </h4>
            <div className="bg-green-50 p-4 rounded-lg border">
              <ul className="space-y-2">
                {currentStep.realDOM.map((item, index) => (
                  <li
                    key={index}
                    className={`p-2 rounded ${
                      step === 3 && index === 3
                        ? "bg-yellow-200 border-2 border-yellow-400 animate-pulse"
                        : "bg-white border"
                    }`}
                  >
                    {item}
                    {step === 3 && index === 3 && (
                      <Badge className="ml-2 bg-yellow-500">Novo!</Badge>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {step === 2 && (
          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-semibold text-purple-900 mb-2">
              🔄 Diff Algorithm em ação:
            </h4>
            <p className="text-purple-800 text-sm">
              React compara o Virtual DOM antigo com o novo e identifica que
              apenas um novo item foi adicionado. Não precisa recriar toda a
              lista!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const VirtualDOM = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-gradient-to-r from-green-600 to-teal-700 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Eye />
            Virtual DOM
          </CardTitle>
          <CardDescription className="text-green-100 text-lg">
            Descubra como o React otimiza a performance da sua aplicação
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Conceito Principal */}
      <Card>
        <CardHeader>
          <CardTitle>🤔 O que é o Virtual DOM?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 text-lg">
            O Virtual DOM é uma <strong>representação em JavaScript</strong> do
            DOM real. É como ter uma "cópia leve" da sua interface na memória.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
              <div className="text-3xl mb-2">🐌</div>
              <h4 className="font-semibold text-red-900">DOM Real</h4>
              <p className="text-sm text-red-700">Lento para manipular</p>
              <p className="text-sm text-red-700">Causa reflows/repaints</p>
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-semibold text-blue-900">Virtual DOM</h4>
              <p className="text-sm text-blue-700">Rápido (só JavaScript)</p>
              <p className="text-sm text-blue-700">Permite otimizações</p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-semibold text-green-900">Resultado</h4>
              <p className="text-sm text-green-700">Interface mais rápida</p>
              <p className="text-sm text-green-700">Melhor experiência</p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">
              🏗️ Analogia da Construção
            </h4>
            <p className="text-blue-800">
              Imagine que você quer reformar sua casa. Em vez de mexer
              diretamente na casa real (caro e demorado), você primeiro faz um
              projeto no papel, planeja todas as mudanças, e só depois executa o
              mínimo necessário na casa real. O Virtual DOM é esse "projeto no
              papel"!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Como Funciona */}
      <Card>
        <CardHeader>
          <CardTitle>⚙️ Como o Virtual DOM Funciona?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold">
                1
              </div>
              <h4 className="font-semibold mb-1">Render</h4>
              <p className="text-sm text-gray-600">React cria Virtual DOM</p>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold">
                2
              </div>
              <h4 className="font-semibold mb-1">Diff</h4>
              <p className="text-sm text-gray-600">
                Compara com versão anterior
              </p>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold">
                3
              </div>
              <h4 className="font-semibold mb-1">Reconcile</h4>
              <p className="text-sm text-gray-600">Calcula mudanças mínimas</p>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold">
                4
              </div>
              <h4 className="font-semibold mb-1">Commit</h4>
              <p className="text-sm text-gray-600">Atualiza DOM real</p>
            </div>
          </div>

          <VirtualDOMSimulation />
        </CardContent>
      </Card>

      {/* Exemplos Práticos */}
      <Tabs defaultValue="comparacao" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="comparacao">Comparação Prática</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="comparacao" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <ManualDOMExample />
            <ReactWayExample />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>📊 Diferenças Principais</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Aspecto</th>
                      <th className="text-left p-3 font-semibold text-red-600">
                        DOM Manual
                      </th>
                      <th className="text-left p-3 font-semibold text-green-600">
                        Virtual DOM
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Performance</td>
                      <td className="p-3 text-red-700">
                        Lenta - cada mudança é direta
                      </td>
                      <td className="p-3 text-green-700">
                        Rápida - mudanças em lote
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Complexidade</td>
                      <td className="p-3 text-red-700">
                        Alta - você gerencia tudo
                      </td>
                      <td className="p-3 text-green-700">
                        Baixa - React gerencia
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Bugs</td>
                      <td className="p-3 text-red-700">
                        Muitos - estado inconsistente
                      </td>
                      <td className="p-3 text-green-700">
                        Poucos - estado previsível
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Manutenção</td>
                      <td className="p-3 text-red-700">
                        Difícil - código espalhado
                      </td>
                      <td className="p-3 text-green-700">
                        Fácil - código organizado
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>🚀 Por que o Virtual DOM é mais rápido?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-red-600">
                    ❌ Sem Virtual DOM:
                  </h4>
                  <div className="space-y-2">
                    <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                      <code className="text-sm">
                        element.innerHTML = newHTML
                      </code>
                      <p className="text-xs text-red-700 mt-1">
                        Recria todo o conteúdo
                      </p>
                    </div>
                    <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                      <code className="text-sm">
                        document.createElement('div')
                      </code>
                      <p className="text-xs text-red-700 mt-1">
                        Cria elementos um por um
                      </p>
                    </div>
                    <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                      <code className="text-sm">
                        element.style.color = 'red'
                      </code>
                      <p className="text-xs text-red-700 mt-1">
                        Cada mudança causa repaint
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-green-600">
                    ✅ Com Virtual DOM:
                  </h4>
                  <div className="space-y-2">
                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <code className="text-sm">Diff Algorithm</code>
                      <p className="text-xs text-green-700 mt-1">
                        Identifica apenas mudanças
                      </p>
                    </div>
                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <code className="text-sm">Batch Updates</code>
                      <p className="text-xs text-green-700 mt-1">
                        Agrupa mudanças em lote
                      </p>
                    </div>
                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <code className="text-sm">Minimal DOM Operations</code>
                      <p className="text-xs text-green-700 mt-1">
                        Mínimas operações no DOM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                <h4 className="font-semibold text-yellow-900 mb-2">
                  ⚡ Exemplo de Otimização
                </h4>
                <p className="text-yellow-800 text-sm mb-2">
                  Se você tem uma lista de 1000 items e muda apenas 1:
                </p>
                <ul className="text-yellow-800 text-sm space-y-1">
                  <li>
                    <strong>Sem Virtual DOM:</strong> Recria toda a lista (1000
                    operações)
                  </li>
                  <li>
                    <strong>Com Virtual DOM:</strong> Atualiza apenas 1 item (1
                    operação)
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-900 mb-2">
                  🧠 Curiosidade
                </h4>
                <p className="text-blue-800 text-sm">
                  O Virtual DOM não é sempre mais rápido que manipulação DOM
                  manual bem otimizada. Mas ele é{" "}
                  <strong>consistentemente rápido</strong> e muito mais fácil de
                  usar, o que é mais importante na maioria dos casos!
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Resumo */}
      <Card>
        <CardHeader>
          <CardTitle>📝 Resumo do Virtual DOM</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <h4 className="font-semibold mb-2">O que é</h4>
              <p className="text-sm text-gray-600">
                Representação JavaScript do DOM real, mantida na memória
              </p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <h4 className="font-semibold mb-2">Por que usar</h4>
              <p className="text-sm text-gray-600">
                Performance otimizada e desenvolvimento mais simples
              </p>
            </div>

            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🔄</div>
              <h4 className="font-semibold mb-2">Como funciona</h4>
              <p className="text-sm text-gray-600">
                Diff → Reconcile → Minimal DOM Updates
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VirtualDOM;
