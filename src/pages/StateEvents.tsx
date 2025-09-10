import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Play, Pause, RotateCcw, Plus, Minus } from "lucide-react";

// Componente Contador Simples
const SimpleCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-blue-600">
          {count}
        </CardTitle>
        <CardDescription>Contador simples</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center gap-2">
          <Button onClick={() => setCount(count - 1)} variant="outline">
            <Minus size={16} />
          </Button>
          <Button onClick={() => setCount(0)} variant="outline">
            <RotateCcw size={16} />
          </Button>
          <Button onClick={() => setCount(count + 1)}>
            <Plus size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Componente de Timer
const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined = undefined;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds + 1);
      }, 1000);
    } else if (!isRunning && seconds !== 0) {
      if (interval !== undefined) clearInterval(interval);
    }
    return () => {
      if (interval !== undefined) clearInterval(interval);
    };
  }, [isRunning, seconds]);

  const reset = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle className="text-4xl font-mono text-green-600">
          {formatTime(seconds)}
        </CardTitle>
        <CardDescription>Timer com useEffect</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center gap-2">
          <Button
            onClick={() => setIsRunning(!isRunning)}
            variant={isRunning ? "destructive" : "default"}
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
            {isRunning ? "Pausar" : "Iniciar"}
          </Button>
          <Button onClick={reset} variant="outline">
            <RotateCcw size={16} />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Componente de Formulário
const FormExample = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isVisible, setIsVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsVisible(true);
    setTimeout(() => setIsVisible(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Formulário Controlado</CardTitle>
        <CardDescription>
          Exemplo de como gerenciar estado de formulários
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nome:</label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email:</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Mensagem:</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-2 border rounded-md"
              rows={3}
              placeholder="Sua mensagem..."
            />
          </div>

          <Button type="submit" className="w-full">
            Enviar
          </Button>
        </form>

        {isVisible && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            <strong>Dados enviados:</strong>
            <pre className="mt-2 text-sm">
              {JSON.stringify(formData, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const EstadoEventos = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-2xl">
            <Zap />
            Estado & Eventos
          </CardTitle>
          <CardDescription className="text-yellow-100 text-lg">
            Entenda como o React gerencia dados e responde a interações
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Conceitos */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">🔄 O que é Estado?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-700">
              Estado é como a <strong>"memória"</strong> do seu componente. É
              onde você guarda informações que podem mudar ao longo do tempo.
            </p>

            <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-900 mb-1">💡 Analogia</h4>
              <p className="text-blue-800 text-sm">
                É como um quadro branco: você pode escrever, apagar e escrever
                novamente. Cada vez que você muda algo, o React "redesenha" o
                componente.
              </p>
            </div>

            <div className="space-y-2">
              <Badge variant="outline" className="bg-green-100 text-green-800">
                ✅ Dados que mudam (contador, formulário)
              </Badge>
              <Badge variant="outline" className="bg-green-100 text-green-800">
                ✅ Interface que reage às mudanças
              </Badge>
              <Badge variant="outline" className="bg-green-100 text-green-800">
                ✅ Cada componente tem seu próprio estado
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">⚡ O que são Eventos?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-gray-700">
              Eventos são <strong>ações do usuário</strong> que seu componente
              pode "escutar" e responder: cliques, digitação, hover, etc.
            </p>

            <div className="bg-purple-50 p-3 rounded-lg border-l-4 border-purple-500">
              <h4 className="font-semibold text-purple-900 mb-1">
                💡 Analogia
              </h4>
              <p className="text-purple-800 text-sm">
                É como ter "ouvidos" no seu componente. Quando algo acontece
                (clique, digitação), ele "escuta" e pode reagir.
              </p>
            </div>

            <div className="space-y-2">
              <Badge
                variant="outline"
                className="bg-purple-100 text-purple-800"
              >
                onClick - Cliques
              </Badge>
              <Badge
                variant="outline"
                className="bg-purple-100 text-purple-800"
              >
                onChange - Mudanças em inputs
              </Badge>
              <Badge
                variant="outline"
                className="bg-purple-100 text-purple-800"
              >
                onSubmit - Envio de formulários
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exemplos Práticos */}
      <Tabs defaultValue="contador" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="contador">Contador</TabsTrigger>
          <TabsTrigger value="timer">Timer</TabsTrigger>
          <TabsTrigger value="formulario">Formulário</TabsTrigger>
        </TabsList>

        <TabsContent value="contador" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Exemplo Interativo:
              </h3>
              <SimpleCounter />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Como funciona?</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                  {`const [count, setCount] = useState(0)

// Quando clica em +
onClick={() => setCount(count + 1)}

// Quando clica em -  
onClick={() => setCount(count - 1)}

// Quando clica em reset
onClick={() => setCount(0)}`}
                </pre>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">
                      <code>useState(0)</code> - Estado inicial é 0
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">
                      <code>setCount</code> - Função para mudar o estado
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">
                      React re-renderiza automaticamente
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="timer" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Timer com useEffect:
              </h3>
              <Timer />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">useEffect em ação</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                  {`useEffect(() => {
  let interval = null
  if (isRunning) {
    interval = setInterval(() => {
      setSeconds(seconds => seconds + 1)
    }, 1000)
  }
  return () => clearInterval(interval)
}, [isRunning, seconds])`}
                </pre>

                <div className="mt-4 space-y-2 text-sm">
                  <p>
                    <strong>useEffect:</strong> Executa código quando algo muda
                  </p>
                  <p>
                    <strong>setInterval:</strong> Executa função a cada 1
                    segundo
                  </p>
                  <p>
                    <strong>Cleanup:</strong> Limpa o timer quando necessário
                  </p>
                  <p>
                    <strong>Dependencies:</strong> [isRunning, seconds] - quando
                    mudam, o effect roda
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="formulario" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Formulário Controlado:
              </h3>
              <FormExample />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Controlled Components</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                  {`const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
})

const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({
    ...prev,
    [name]: value
  }))
}`}
                </pre>

                <div className="mt-4 bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500">
                  <h4 className="font-semibold text-yellow-900 mb-1">
                    🎯 Controlled vs Uncontrolled
                  </h4>
                  <p className="text-yellow-800 text-sm">
                    <strong>Controlled:</strong> React controla o valor
                    (recomendado)
                    <br />
                    <strong>Uncontrolled:</strong> DOM controla o valor (evitar)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Regras Importantes */}
      <Card>
        <CardHeader>
          <CardTitle>⚠️ Regras Importantes do Estado</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-green-600">✅ Faça assim:</h4>

              <div className="space-y-3">
                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                  <code className="text-sm">setCount(count + 1)</code>
                  <p className="text-xs text-green-700 mt-1">
                    Use a função setter
                  </p>
                </div>

                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                  <code className="text-sm">
                    setUser({`{...user, name: 'João'}`})
                  </code>
                  <p className="text-xs text-green-700 mt-1">
                    Spread operator para objetos
                  </p>
                </div>

                <div className="bg-green-50 p-3 rounded border-l-4 border-green-500">
                  <code className="text-sm">setItems([...items, newItem])</code>
                  <p className="text-xs text-green-700 mt-1">
                    Spread operator para arrays
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-red-600">❌ Nunca faça:</h4>

              <div className="space-y-3">
                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                  <code className="text-sm">count = count + 1</code>
                  <p className="text-xs text-red-700 mt-1">
                    Nunca mude o estado diretamente
                  </p>
                </div>

                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                  <code className="text-sm">user.name = 'João'</code>
                  <p className="text-xs text-red-700 mt-1">
                    Nunca mute objetos do estado
                  </p>
                </div>

                <div className="bg-red-50 p-3 rounded border-l-4 border-red-500">
                  <code className="text-sm">items.push(newItem)</code>
                  <p className="text-xs text-red-700 mt-1">
                    Nunca mute arrays do estado
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">
              🤔 Por que essas regras?
            </h4>
            <p className="text-blue-800 text-sm">
              O React precisa saber quando algo mudou para re-renderizar o
              componente. Se você mudar o estado diretamente, o React não
              consegue detectar a mudança e não atualiza a interface!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EstadoEventos;
