import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { RefreshCw, Pause, Play, RotateCcw, AlertTriangle } from "lucide-react";

// Componente para simular trabalho pesado
type HeavyComponentProps = {
  shouldRender: boolean;
  priority?: "high" | "normal" | "low";
};

const HeavyComponent = ({
  shouldRender,
  priority = "normal",
}: HeavyComponentProps) => {
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (shouldRender && !isProcessing) {
      setIsProcessing(true);
      setProgress(0);

      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsProcessing(false);
            return 100;
          }
          // Simula diferentes velocidades baseadas na prioridade
          const increment =
            priority === "high" ? 10 : priority === "low" ? 2 : 5;
          return prev + increment;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [shouldRender, priority, isProcessing]);

  if (!shouldRender) return null;

  return (
    <Card
      className={`${
        priority === "high"
          ? "border-red-500"
          : priority === "low"
          ? "border-gray-300"
          : "border-blue-500"
      }`}
    >
      <CardHeader>
        <CardTitle className="text-sm">
          Componente{" "}
          {priority === "high"
            ? "Crítico"
            : priority === "low"
            ? "Baixa Prioridade"
            : "Normal"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Progress value={progress} className="w-full" />
          <p className="text-xs text-gray-600">
            {isProcessing ? `Processando... ${progress}%` : "Concluído!"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// Simulação de priorização do Fiber
const FiberPriorityDemo = () => {
  const [activeComponents, setActiveComponents] = useState({
    high: false,
    normal: false,
    low: false,
  });

  const toggleComponent = (priority: "high" | "normal" | "low") => {
    setActiveComponents((prev) => ({
      ...prev,
      [priority]: !prev[priority],
    }));
  };

  const startAll = () => {
    setActiveComponents({ high: true, normal: true, low: true });
  };

  const resetAll = () => {
    setActiveComponents({ high: false, normal: false, low: false });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>🎯 Demonstração de Prioridades do Fiber</CardTitle>
        <CardDescription>
          Veja como o Fiber prioriza diferentes tipos de atualizações
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => toggleComponent("high")}
            variant="destructive"
            size="sm"
          >
            {activeComponents.high ? "Parar" : "Iniciar"} Crítico
          </Button>
          <Button onClick={() => toggleComponent("normal")} size="sm">
            {activeComponents.normal ? "Parar" : "Iniciar"} Normal
          </Button>
          <Button
            onClick={() => toggleComponent("low")}
            variant="outline"
            size="sm"
          >
            {activeComponents.low ? "Parar" : "Iniciar"} Baixa Prioridade
          </Button>
          <Button onClick={startAll} variant="secondary" size="sm">
            Iniciar Todos
          </Button>
          <Button onClick={resetAll} variant="outline" size="sm">
            <RotateCcw size={16} />
            Reset
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <HeavyComponent
            shouldRender={activeComponents.high}
            priority="high"
          />
          <HeavyComponent
            shouldRender={activeComponents.normal}
            priority="normal"
          />
          <HeavyComponent shouldRender={activeComponents.low} priority="low" />
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-900 mb-2">
            🔍 O que está acontecendo:
          </h4>
          <ul className="text-blue-800 text-sm space-y-1">
            <li>
              • <strong>Crítico (vermelho):</strong> Processado primeiro -
              interações do usuário
            </li>
            <li>
              • <strong>Normal (azul):</strong> Processado em seguida -
              atualizações de estado
            </li>
            <li>
              • <strong>Baixa Prioridade (cinza):</strong> Processado por último
              - analytics, logs
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

// Comparação React 15 vs React 16+ (Fiber)
const FiberComparison = () => {
  const [isOldReact, setIsOldReact] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [canInterrupt, setCanInterrupt] = useState(true);

  const startProcess = () => {
    setIsRunning(true);
    setProgress(0);
    setCanInterrupt(true);

    const totalSteps = 10;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setProgress((currentStep / totalSteps) * 100);

      // No React antigo, não pode ser interrompido
      if (isOldReact) {
        setCanInterrupt(false);
      }

      if (currentStep >= totalSteps) {
        clearInterval(interval);
        setIsRunning(false);
        setCanInterrupt(true);
      }
    }, 500);
  };

  const interruptProcess = () => {
    if (canInterrupt || !isOldReact) {
      setIsRunning(false);
      setProgress(0);
      setCanInterrupt(true);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>⚡ React 15 vs React 16+ (Fiber)</CardTitle>
        <CardDescription>
          Compare o comportamento antes e depois do Fiber
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Button
            onClick={() => setIsOldReact(!isOldReact)}
            variant={isOldReact ? "destructive" : "default"}
          >
            {isOldReact ? "React 15 (Stack)" : "React 16+ (Fiber)"}
          </Button>
          <Button onClick={startProcess} disabled={isRunning}>
            <Play size={16} />
            Iniciar Render
          </Button>
          <Button
            onClick={interruptProcess}
            disabled={!isRunning || (isOldReact && !canInterrupt)}
            variant="outline"
          >
            <Pause size={16} />
            Interromper
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Progresso do Render:</span>
            <span className="text-sm">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        <div
          className={`p-4 rounded-lg border-l-4 ${
            isOldReact
              ? "bg-red-50 border-red-500"
              : "bg-green-50 border-green-500"
          }`}
        >
          <h4
            className={`font-semibold mb-2 ${
              isOldReact ? "text-red-900" : "text-green-900"
            }`}
          >
            {isOldReact
              ? "❌ React 15 (Stack Reconciler)"
              : "✅ React 16+ (Fiber)"}
          </h4>
          <ul
            className={`text-sm space-y-1 ${
              isOldReact ? "text-red-800" : "text-green-800"
            }`}
          >
            {isOldReact ? (
              <>
                <li>
                  • Render é <strong>síncrono</strong> e{" "}
                  <strong>não pode ser interrompido</strong>
                </li>
                <li>• Interface pode travar durante renders longos</li>
                <li>• Todas as atualizações têm a mesma prioridade</li>
                <li>• Pode causar frame drops e jank</li>
              </>
            ) : (
              <>
                <li>
                  • Render é <strong>assíncrono</strong> e{" "}
                  <strong>pode ser interrompido</strong>
                </li>
                <li>• Interface permanece responsiva</li>
                <li>• Atualizações têm diferentes prioridades</li>
                <li>• Melhor performance e experiência do usuário</li>
              </>
            )}
          </ul>
        </div>

        {isRunning && isOldReact && (
          <div className="bg-yellow-50 p-3 rounded border-l-4 border-yellow-500">
            <div className="flex items-center gap-2">
              <AlertTriangle size={16} className="text-yellow-600" />
              <span className="text-yellow-800 text-sm">
                <strong>Interface Travada!</strong> No React 15, você não
                consegue interromper o render.
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const Fiber = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <RefreshCw />
            React Fiber
          </CardTitle>
          <CardDescription className="text-indigo-100 text-lg">
            A revolução na arquitetura do React que tornou tudo mais rápido e
            responsivo
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Conceito Principal */}
      <Card>
        <CardHeader>
          <CardTitle>🚀 O que é o React Fiber?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 text-lg">
            React Fiber é a <strong>nova arquitetura de reconciliação</strong>{" "}
            do React, introduzida na versão 16. É uma reescrita completa do
            algoritmo de renderização que torna o React mais rápido e
            responsivo.
          </p>

          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-semibold text-purple-900 mb-2">
              🧵 Analogia da Costura
            </h4>
            <p className="text-purple-800">
              Imagine que você está costurando uma colcha complexa. No método
              antigo (Stack), você tinha que terminar toda a colcha de uma vez,
              sem parar. Com o Fiber, é como ter a habilidade de pausar a
              costura, atender uma ligação urgente, e depois voltar exatamente
              onde parou. Isso torna todo o processo mais flexível e responsivo!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
              <div className="text-3xl mb-2">🐌</div>
              <h4 className="font-semibold text-red-900">React 15 (Stack)</h4>
              <p className="text-sm text-red-700">Síncrono, bloqueante</p>
              <p className="text-sm text-red-700">Interface pode travar</p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-semibold text-green-900">
                React 16+ (Fiber)
              </h4>
              <p className="text-sm text-green-700">
                Assíncrono, interruptível
              </p>
              <p className="text-sm text-green-700">
                Interface sempre responsiva
              </p>
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-semibold text-blue-900">Resultado</h4>
              <p className="text-sm text-blue-700">Melhor UX</p>
              <p className="text-sm text-blue-700">Apps mais fluidas</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Principais Características */}
      <Card>
        <CardHeader>
          <CardTitle>🎯 Principais Características do Fiber</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Renderização Interruptível</h4>
                  <p className="text-sm text-gray-600">
                    Pode pausar, abortar ou retomar o trabalho de renderização
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">Priorização de Tarefas</h4>
                  <p className="text-sm text-gray-600">
                    Diferentes tipos de atualizações têm diferentes prioridades
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">Time Slicing</h4>
                  <p className="text-sm text-gray-600">
                    Divide o trabalho em pequenos pedaços para manter a
                    interface responsiva
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  4
                </div>
                <div>
                  <h4 className="font-semibold">Concurrent Features</h4>
                  <p className="text-sm text-gray-600">
                    Suspense, Error Boundaries, e outras funcionalidades
                    avançadas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  5
                </div>
                <div>
                  <h4 className="font-semibold">Melhor Performance</h4>
                  <p className="text-sm text-gray-600">
                    60fps consistente mesmo com atualizações complexas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  6
                </div>
                <div>
                  <h4 className="font-semibold">Backward Compatibility</h4>
                  <p className="text-sm text-gray-600">
                    Funciona com código React existente sem mudanças
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Demonstrações Práticas */}
      <Tabs defaultValue="priority" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="priority">Priorização</TabsTrigger>
          <TabsTrigger value="comparison">Comparação</TabsTrigger>
        </TabsList>

        <TabsContent value="priority" className="space-y-6">
          <FiberPriorityDemo />

          <Card>
            <CardHeader>
              <CardTitle>🎯 Sistema de Prioridades do Fiber</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                    <h4 className="font-semibold text-red-900 mb-2">
                      🚨 Alta Prioridade
                    </h4>
                    <ul className="text-red-800 text-sm space-y-1">
                      <li>• Interações do usuário (cliques, digitação)</li>
                      <li>• Animações críticas</li>
                      <li>• Atualizações de input</li>
                      <li>• Processado imediatamente</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-semibold text-blue-900 mb-2">
                      ⚡ Prioridade Normal
                    </h4>
                    <ul className="text-blue-800 text-sm space-y-1">
                      <li>• Atualizações de estado</li>
                      <li>• Re-renders de componentes</li>
                      <li>• Fetch de dados</li>
                      <li>• Processado após alta prioridade</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-500">
                    <h4 className="font-semibold text-gray-900 mb-2">
                      🐌 Baixa Prioridade
                    </h4>
                    <ul className="text-gray-800 text-sm space-y-1">
                      <li>• Analytics e logging</li>
                      <li>• Pré-carregamento de dados</li>
                      <li>• Atualizações não críticas</li>
                      <li>• Processado quando possível</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                  <h4 className="font-semibold text-yellow-900 mb-2">
                    ⏰ Time Slicing
                  </h4>
                  <p className="text-yellow-800 text-sm">
                    O Fiber divide o trabalho em pequenos "fatias" de tempo
                    (geralmente 5ms). Se uma fatia demora muito, o Fiber pausa o
                    trabalho, permite que o browser processe eventos do usuário,
                    e depois retoma de onde parou.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <FiberComparison />

          <Card>
            <CardHeader>
              <CardTitle>📊 Comparação Detalhada</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">Aspecto</th>
                      <th className="text-left p-3 font-semibold text-red-600">
                        React 15 (Stack)
                      </th>
                      <th className="text-left p-3 font-semibold text-green-600">
                        React 16+ (Fiber)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Renderização</td>
                      <td className="p-3 text-red-700">Síncrona, bloqueante</td>
                      <td className="p-3 text-green-700">
                        Assíncrona, interruptível
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Priorização</td>
                      <td className="p-3 text-red-700">Todas iguais</td>
                      <td className="p-3 text-green-700">
                        Sistema de prioridades
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Performance</td>
                      <td className="p-3 text-red-700">Pode travar a UI</td>
                      <td className="p-3 text-green-700">60fps consistente</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Funcionalidades</td>
                      <td className="p-3 text-red-700">Limitadas</td>
                      <td className="p-3 text-green-700">
                        Suspense, Concurrent Mode
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Experiência</td>
                      <td className="p-3 text-red-700">Pode ser frustrante</td>
                      <td className="p-3 text-green-700">Sempre responsiva</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Impacto no Desenvolvimento */}
      <Card>
        <CardHeader>
          <CardTitle>💻 Impacto no Desenvolvimento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-green-600 mb-3">
                ✅ O que melhorou:
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>
                    <strong>Performance:</strong> Apps mais rápidas e
                    responsivas
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>
                    <strong>UX:</strong> Interface nunca trava, mesmo com
                    renders pesados
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>
                    <strong>Funcionalidades:</strong> Suspense, Error
                    Boundaries, Concurrent Mode
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  <span>
                    <strong>Debugging:</strong> Melhor stack traces e dev tools
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-blue-600 mb-3">
                🔧 Para desenvolvedores:
              </h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>
                    <strong>Compatibilidade:</strong> Código existente funciona
                    sem mudanças
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>
                    <strong>Novas APIs:</strong> startTransition,
                    useDeferredValue, etc.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>
                    <strong>Otimizações:</strong> React.memo, useMemo mais
                    eficazes
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>
                    <strong>Futuro:</strong> Base para Server Components e
                    outras inovações
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
            <h4 className="font-semibold text-indigo-900 mb-2">
              🚀 O Futuro com Fiber
            </h4>
            <p className="text-indigo-800 text-sm">
              O React Fiber não é apenas uma melhoria de performance - é a
              fundação para o futuro do React. Funcionalidades como Server
              Components, Streaming SSR, e Concurrent Features só são possíveis
              graças à arquitetura flexível do Fiber. É uma revolução que
              continua evoluindo!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Resumo */}
      <Card>
        <CardHeader>
          <CardTitle>📝 Resumo do React Fiber</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🧵</div>
              <h4 className="font-semibold mb-2">O que é</h4>
              <p className="text-sm text-gray-600">
                Nova arquitetura de reconciliação assíncrona e interruptível
              </p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <h4 className="font-semibold mb-2">Por que usar</h4>
              <p className="text-sm text-gray-600">
                Interface sempre responsiva, melhor UX e performance
              </p>
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <h4 className="font-semibold mb-2">Como funciona</h4>
              <p className="text-sm text-gray-600">
                Priorização + Time Slicing + Renderização Interruptível
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Fiber;
