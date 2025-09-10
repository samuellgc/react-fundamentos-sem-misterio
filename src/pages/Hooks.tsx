import { useState, useEffect, useCallback } from "react";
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
import { Wrench, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

// Exemplo de Hook mal usado (quebra regras)
const BadHookExample = () => {
  const [count, setCount] = useState(0);
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-red-600 flex items-center gap-2">
          <XCircle size={20} />❌ Exemplo de Uso Incorreto
        </CardTitle>
        <CardDescription>
          Este código quebraria as regras dos Hooks (comentado para não quebrar)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <h4 className="font-semibold text-red-900 mb-2">
            ⚠️ Problemas neste código:
          </h4>
          <ul className="text-red-800 text-sm space-y-1">
            <li>• Hook useState dentro de uma condição</li>
            <li>• Ordem dos Hooks pode mudar entre renders</li>
            <li>• React não consegue rastrear o estado corretamente</li>
            <li>• Pode causar bugs difíceis de debugar</li>
          </ul>
        </div>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
          {`// ❌ NUNCA faça isso!
const BadComponent = () => {
  const [count, setCount] = useState(0)
  
  if (someCondition) {
    const [name, setName] = useState('') // ERRO!
    // Hook dentro de condição
  }
  
  for (let i = 0; i < items.length; i++) {
    const [item, setItem] = useState(items[i]) // ERRO!
    // Hook dentro de loop
  }
  
  return <div>...</div>
}`}
        </pre>

        <div className="flex gap-2">
          <Button onClick={() => setCount(count + 1)}>Contador: {count}</Button>
          <Button
            onClick={() => setShowAdvanced(!showAdvanced)}
            variant="outline"
          >
            {showAdvanced ? "Esconder" : "Mostrar"} Avançado
          </Button>
        </div>

        {/* Simulação do que aconteceria (sem quebrar as regras) */}
        {showAdvanced && (
          <div className="bg-red-100 p-3 rounded">
            <p className="text-red-800 text-sm">
              Se o Hook estivesse aqui dentro, causaria erro: "Rendered more
              hooks than during the previous render"
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Exemplo de Hook bem usado
const GoodHookExample = () => {
  // ✅ Todos os Hooks no topo, sempre na mesma ordem
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [advancedCount, setAdvancedCount] = useState(100);

  // ✅ useEffect também no topo
  useEffect(() => {
    document.title = `Contador: ${count}`;
    return () => {
      document.title = "Workshop React";
    };
  }, [count]);

  // ✅ Lógica condicional DEPOIS dos Hooks
  const renderAdvanced = () => {
    if (!showAdvanced) return null;

    return (
      <div className="bg-green-100 p-3 rounded">
        <p>Contador avançado: {advancedCount}</p>
        <Button onClick={() => setAdvancedCount(advancedCount + 1)}>
          Incrementar Avançado
        </Button>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-green-600 flex items-center gap-2">
          <CheckCircle size={20} />✅ Exemplo de Uso Correto
        </CardTitle>
        <CardDescription>Hooks sempre no topo, na mesma ordem</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <h4 className="font-semibold text-green-900 mb-2">
            ✅ Boas práticas neste código:
          </h4>
          <ul className="text-green-800 text-sm space-y-1">
            <li>• Todos os Hooks no topo da função</li>
            <li>• Sempre na mesma ordem, independente de condições</li>
            <li>• Lógica condicional DEPOIS dos Hooks</li>
            <li>• React consegue rastrear tudo corretamente</li>
          </ul>
        </div>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
          {`// ✅ Faça assim!
const GoodComponent = () => {
  // Todos os Hooks no topo
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)
  
  useEffect(() => {
    // Efeitos também no topo
  }, [count])
  
  // Lógica condicional DEPOIS
  if (someCondition) {
    // Renderização condicional aqui é OK
    return <div>Condição especial</div>
  }
  
  return <div>...</div>
}`}
        </pre>

        <div className="space-y-3">
          <div className="flex gap-2">
            <Button onClick={() => setCount(count + 1)}>
              Contador: {count}
            </Button>
            <Button
              onClick={() => setShowAdvanced(!showAdvanced)}
              variant="outline"
            >
              {showAdvanced ? "Esconder" : "Mostrar"} Avançado
            </Button>
          </div>

          <div>
            <Input
              placeholder="Digite seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {name && <p className="text-sm text-gray-600 mt-1">Olá, {name}!</p>}
          </div>

          {renderAdvanced()}
        </div>
      </CardContent>
    </Card>
  );
};

// Demonstração de como os Hooks funcionam internamente
const HookInternalsDemo = () => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "1. Primeira Renderização",
      description: "React cria uma lista interna de Hooks",
      hooksList: [
        { index: 0, type: "useState", value: "0", id: "count" },
        { index: 1, type: "useState", value: "''", id: "name" },
        { index: 2, type: "useEffect", value: "effect1", id: "titleEffect" },
      ],
      code: `const [count, setCount] = useState(0)        // Hook #0
const [name, setName] = useState('')         // Hook #1  
useEffect(() => { /* código aqui */ }, [count])           // Hook #2 ✅`,
    },
    {
      title: "2. Segunda Renderização",
      description: "React usa a mesma ordem para acessar os Hooks",
      hooksList: [
        { index: 0, type: "useState", value: "1", id: "count" },
        { index: 1, type: "useState", value: "'João'", id: "name" },
        { index: 2, type: "useEffect", value: "effect1", id: "titleEffect" },
      ],
      code: `const [count, setCount] = useState(0)        // Hook #0 ✅
const [name, setName] = useState('')         // Hook #1 ✅
useEffect(() => { /* código aqui */ }, [count])           // Hook #2 ✅`,
    },
    {
      title: "3. ❌ Se quebrássemos as regras",
      description: "Hook condicional causaria desalinhamento",
      hooksList: [
        { index: 0, type: "useState", value: "1", id: "count" },
        {
          index: 1,
          type: "useState",
          value: "0",
          id: "conditionalHook",
          error: true,
        },
        {
          index: 2,
          type: "useState",
          value: "'João'",
          id: "name",
          error: true,
        },
        {
          index: 3,
          type: "useEffect",
          value: "effect1",
          id: "titleEffect",
          error: true,
        },
      ],
      code: `const [count, setCount] = useState(0)        // Hook #0 ✅
if (condition) {
  const [temp, setTemp] = useState(0)        // Hook #1 ❌ Condicional!
}
const [name, setName] = useState('')         // Hook #2 ❌ Era #1!
useEffect(() => { /* código aqui */ }, [count])           // Hook #3 ❌ Era #2!`,
    },
  ];

  const currentStep = steps[step];

  return (
    <Card>
      <CardHeader>
        <CardTitle>🔍 Como os Hooks Funcionam Internamente</CardTitle>
        <CardDescription>
          Visualização da lista interna de Hooks do React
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
            <h4 className="font-semibold mb-3">Lista Interna de Hooks:</h4>
            <div className="space-y-2">
              {currentStep.hooksList.map((hook) => (
                <div
                  key={hook.index}
                  className={`p-3 rounded border ${
                    hook.error
                      ? "bg-red-100 border-red-300"
                      : "bg-blue-100 border-blue-300"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span
                      className={`font-mono text-sm ${
                        hook.error ? "text-red-800" : "text-blue-800"
                      }`}
                    >
                      #{hook.index}: {hook.type}
                    </span>
                    {hook.error && <Badge variant="destructive">Erro!</Badge>}
                  </div>
                  <div
                    className={`text-xs ${
                      hook.error ? "text-red-600" : "text-blue-600"
                    }`}
                  >
                    {hook.id} = {hook.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Código do Componente:</h4>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
              {currentStep.code}
            </pre>
          </div>
        </div>

        {step === 2 && (
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
            <h4 className="font-semibold text-red-900 mb-2">
              💥 O que acontece quando quebramos as regras:
            </h4>
            <ul className="text-red-800 text-sm space-y-1">
              <li>• React espera Hook #1 ser 'name', mas encontra 'temp'</li>
              <li>• O estado de 'name' vai para o lugar errado</li>
              <li>• useEffect pode não funcionar corretamente</li>
              <li>
                • Erro: "Rendered more hooks than during the previous render"
              </li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Exemplo de Hooks customizados
const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => setCount((c) => c + 1), []);
  const decrement = useCallback(() => setCount((c) => c - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);

  return { count, increment, decrement, reset };
};

const useLocalStorage = (
  key: string,
  initialValue: string | number | boolean | object
) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
  } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
  (value: string | number | boolean | object) => {
      try {
        setStoredValue(value);
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error("Erro ao salvar no localStorage:", error);
      }
    },
    [key]
  );

  return [storedValue, setValue];
};

const CustomHooksExample = () => {
  const { count, increment, decrement, reset } = useCounter(10);
  const [name, setName] = useLocalStorage("userName", "");

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wrench />
          🔧 Hooks Customizados
        </CardTitle>
        <CardDescription>Reutilize lógica entre componentes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3">useCounter Hook:</h4>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-2xl font-bold text-center mb-3">{count}</p>
              <div className="flex gap-2 justify-center">
                <Button onClick={decrement} variant="outline" size="sm">
                  -
                </Button>
                <Button onClick={reset} variant="outline" size="sm">
                  Reset
                </Button>
                <Button onClick={increment} size="sm">
                  +
                </Button>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">useLocalStorage Hook:</h4>
            <div className="bg-green-50 p-4 rounded-lg">
              <Input
                placeholder="Digite seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <p className="text-sm text-gray-600 mt-2">
                Valor salvo no localStorage: "{name}"
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-2">Código do useCounter:</h4>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
              {`const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue)
  
  const increment = useCallback(() => 
    setCount(c => c + 1), [])
  const decrement = useCallback(() => 
    setCount(c => c - 1), [])
  const reset = useCallback(() => 
    setCount(initialValue), [initialValue])
  
  return { count, increment, decrement, reset }
}`}
            </pre>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Código do useLocalStorage:</h4>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
              {`const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      setStoredValue(value)
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Erro:', error)
    }
  }, [key])

  return [storedValue, setValue]
}`}
            </pre>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <h4 className="font-semibold text-purple-900 mb-2">
            💡 Vantagens dos Hooks Customizados:
          </h4>
          <ul className="text-purple-800 text-sm space-y-1">
            <li>• Reutilização de lógica entre componentes</li>
            <li>• Código mais limpo e organizado</li>
            <li>• Fácil de testar isoladamente</li>
            <li>• Seguem as mesmas regras dos Hooks built-in</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

const Hooks = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-gradient-to-r from-red-600 to-pink-700 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Wrench />
            Hooks
          </CardTitle>
          <CardDescription className="text-red-100 text-lg">
            Entenda as regras fundamentais e o funcionamento interno dos Hooks
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Conceito Principal */}
      <Card>
        <CardHeader>
          <CardTitle>🪝 O que são Hooks?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 text-lg">
            Hooks são <strong>funções especiais</strong> que permitem
            "conectar-se" às funcionalidades do React (estado, ciclo de vida,
            contexto) dentro de componentes funcionais.
          </p>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">
              🎣 Analogia da Pescaria
            </h4>
            <p className="text-blue-800">
              Imagine que o React é um lago cheio de peixes (funcionalidades).
              Os Hooks são como "anzóis" que você usa para "pescar" essas
              funcionalidades e trazê-las para dentro do seu componente. Cada
              Hook "pesca" algo diferente: useState pesca estado, useEffect
              pesca efeitos colaterais, etc.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <div className="text-3xl mb-2">🔄</div>
              <h4 className="font-semibold text-green-900">useState</h4>
              <p className="text-sm text-green-700">Gerencia estado local</p>
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-semibold text-blue-900">useEffect</h4>
              <p className="text-sm text-blue-700">Efeitos colaterais</p>
            </div>

            <div className="text-center p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <div className="text-3xl mb-2">🧠</div>
              <h4 className="font-semibold text-purple-900">useMemo</h4>
              <p className="text-sm text-purple-700">Memoização de valores</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Regras dos Hooks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="text-orange-500" />
            📏 As Regras dos Hooks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">
            Os Hooks têm <strong>duas regras fundamentais</strong> que NUNCA
            podem ser quebradas:
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <h4 className="font-semibold text-red-900 mb-2">
                📍 Regra #1: Apenas no Topo
              </h4>
              <p className="text-red-800 text-sm mb-3">
                Nunca chame Hooks dentro de loops, condições ou funções
                aninhadas.
              </p>
              <div className="space-y-2">
                <div className="bg-white p-2 rounded text-xs">
                  <code className="text-red-600">
                    {/* ❌ if (condition) {useState(0)} */}
                  </code>
                </div>
                <div className="bg-white p-2 rounded text-xs">
                  <code className="text-red-600">
                    ❌ for loop com useEffect
                  </code>
                </div>
                <div className="bg-white p-2 rounded text-xs">
                  <code className="text-red-600">
                    {/* ❌ function inner() {useState(0)} */}
                  </code>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-900 mb-2">
                ⚛️ Regra #2: Apenas em React
              </h4>
              <p className="text-blue-800 text-sm mb-3">
                Apenas chame Hooks de componentes React ou Hooks customizados.
              </p>
              <div className="space-y-2">
                <div className="bg-white p-2 rounded text-xs">
                  <code className="text-green-600">
                    ✅ function MyComponent() {`{ /* ... */ }`}
                  </code>
                </div>
                <div className="bg-white p-2 rounded text-xs">
                  <code className="text-green-600">
                    ✅ function useMyHook() {`{ /* ... */ }`}
                  </code>
                </div>
                <div className="bg-white p-2 rounded text-xs">
                  <code className="text-red-600">
                    ❌ function regularFunction() {`{ /* ... */ }`}
                  </code>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
            <h4 className="font-semibold text-yellow-900 mb-2">
              🤔 Por que essas regras existem?
            </h4>
            <p className="text-yellow-800 text-sm">
              O React usa a <strong>ordem de chamada dos Hooks</strong> para
              associar cada Hook ao seu estado interno. Se a ordem mudar entre
              renders, o React perde o controle e não consegue mais gerenciar o
              estado corretamente!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Exemplos Práticos */}
      <Tabs defaultValue="comparacao" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comparacao">Certo vs Errado</TabsTrigger>
          <TabsTrigger value="internos">Como Funcionam</TabsTrigger>
          <TabsTrigger value="customizados">Hooks Customizados</TabsTrigger>
        </TabsList>

        <TabsContent value="comparacao" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <BadHookExample />
            <GoodHookExample />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>🚨 Erros Comuns com Hooks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-red-600 mb-3">
                    ❌ Erros Frequentes:
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                      <h5 className="font-medium text-red-900">
                        Hook em condição
                      </h5>
                      <code className="text-xs text-red-700">
                        {/* if (x) {useState(0)} */}
                      </code>
                    </div>

                    <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                      <h5 className="font-medium text-red-900">Hook em loop</h5>
                      <code className="text-xs text-red-700">
                        items.map(function() {`{ useState(0) }`})
                      </code>
                    </div>

                    <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                      <h5 className="font-medium text-red-900">
                        Hook em função regular
                      </h5>
                      <code className="text-xs text-red-700">
                        {/* function helper() {useState(0)} */}
                      </code>
                    </div>

                    <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                      <h5 className="font-medium text-red-900">
                        Hook após return
                      </h5>
                      <code className="text-xs text-red-700">
                        return <div />; useState(0)
                      </code>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-green-600 mb-3">
                    ✅ Formas Corretas:
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <h5 className="font-medium text-green-900">
                        Estado condicional
                      </h5>
                      <code className="text-xs text-green-700">
                        const [x] = useState(condition ? 'a' : 'b')
                      </code>
                    </div>

                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <h5 className="font-medium text-green-900">
                        Lista de estados
                      </h5>
                      <code className="text-xs text-green-700">
                        const [items] = useState([])
                      </code>
                    </div>

                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <h5 className="font-medium text-green-900">
                        Hook customizado
                      </h5>
                      <code className="text-xs text-green-700">
                        function useHelper() {`{ return useState(0) }`}
                      </code>
                    </div>

                    <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                      <h5 className="font-medium text-green-900">
                        Return condicional
                      </h5>
                      <code className="text-xs text-green-700">
                        if (loading) return <div>Loading...</div>
                      </code>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="internos" className="space-y-6">
          <HookInternalsDemo />

          <Card>
            <CardHeader>
              <CardTitle>🧠 Como o React Rastreia os Hooks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Internamente, o React mantém uma <strong>lista ligada</strong>{" "}
                de Hooks para cada componente:
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">🔗 Estrutura Interna:</h4>
                  <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm">
                    {`// Simplificado - estrutura real é mais complexa
const fiber = {
  memoizedState: {
    // Hook #0 (useState)
    memoizedState: 0,
    next: {
      // Hook #1 (useState)  
      memoizedState: '',
      next: {
        // Hook #2 (useEffect)
        memoizedState: effectObject,
        next: null
      }
    }
  }
}`}
                  </pre>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">⚙️ Processo de Render:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        1
                      </div>
                      <div>
                        <h5 className="font-medium">Inicialização</h5>
                        <p className="text-sm text-gray-600">
                          React cria ponteiro para o primeiro Hook
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        2
                      </div>
                      <div>
                        <h5 className="font-medium">Iteração</h5>
                        <p className="text-sm text-gray-600">
                          Cada Hook move o ponteiro para o próximo
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        3
                      </div>
                      <div>
                        <h5 className="font-medium">Associação</h5>
                        <p className="text-sm text-gray-600">
                          Hook atual = posição atual na lista
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        4
                      </div>
                      <div>
                        <h5 className="font-medium">Validação</h5>
                        <p className="text-sm text-gray-600">
                          Verifica se a ordem está consistente
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <h4 className="font-semibold text-red-900 mb-2">
                  💥 O que acontece quando quebramos as regras:
                </h4>
                <ul className="text-red-800 text-sm space-y-1">
                  <li>
                    • <strong>Hook condicional:</strong> Lista fica desalinhada
                    entre renders
                  </li>
                  <li>
                    • <strong>Hook em loop:</strong> Número de Hooks varia
                    dinamicamente
                  </li>
                  <li>
                    • <strong>Hook fora de componente:</strong> Não há contexto
                    de Fiber para anexar
                  </li>
                  <li>
                    • <strong>Resultado:</strong> Estado corrompido, bugs
                    difíceis de debugar
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customizados" className="space-y-6">
          <CustomHooksExample />

          <Card>
            <CardHeader>
              <CardTitle>🛠️ Criando Hooks Customizados</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">
                    📋 Regras para Hooks Customizados:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">•</span>
                      <span>
                        Nome deve começar com "use" (useCounter, useApi)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">•</span>
                      <span>Podem chamar outros Hooks internamente</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">•</span>
                      <span>Seguem as mesmas regras dos Hooks built-in</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">•</span>
                      <span>
                        Devem ser funções puras (sem efeitos colaterais diretos)
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">
                    💡 Casos de Uso Comuns:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Lógica de estado compartilhada (useCounter)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Integração com APIs (useFetch, useApi)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Persistência local (useLocalStorage)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Lógica de formulários (useForm)</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-900 mb-2">
                  🎯 Template para Hook Customizado:
                </h4>
                <pre className="bg-white p-3 rounded text-sm overflow-x-auto">
                  {`function useMyCustomHook(initialValue) {
  // 1. Todos os Hooks no topo
  const [state, setState] = useState(initialValue)
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    // Efeitos colaterais aqui
  }, [state])
  
  // 2. Funções auxiliares (podem usar useCallback)
  const doSomething = useCallback(() => {
    setLoading(true)
    // ... lógica
    setLoading(false)
  }, [])
  
  // 3. Retornar API pública do Hook
  return {
    state,
    loading,
    doSomething,
    setState
  }
}`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Resumo Final */}
      <Card>
        <CardHeader>
          <CardTitle>📝 Resumo dos Hooks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl mb-2">📏</div>
              <h4 className="font-semibold mb-2">Regras</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Apenas no topo</li>
                <li>• Apenas em React</li>
                <li>• Ordem consistente</li>
                <li>• Nome com "use"</li>
              </ul>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <h4 className="font-semibold mb-2">Benefícios</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Reutilização de lógica</li>
                <li>• Código mais limpo</li>
                <li>• Fácil de testar</li>
                <li>• Composição flexível</li>
              </ul>
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">🔧</div>
              <h4 className="font-semibold mb-2">Tipos</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Built-in (useState, useEffect)</li>
                <li>• Customizados (useCounter)</li>
                <li>• Terceiros (useQuery)</li>
                <li>• Utilitários (useMemo)</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-semibold text-purple-900 mb-2">
              🚀 Próximos Passos
            </h4>
            <p className="text-purple-800 text-sm">
              Agora que você entende os fundamentos dos Hooks, pode explorar
              conceitos avançados como useReducer, useContext, useMemo,
              useCallback, e até mesmo criar seus próprios Hooks customizados
              para resolver problemas específicos do seu projeto!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Hooks;
