import React, { useState } from "react";
import './App.css';

import {
  Calendar,
  Users,
  Music2,
  MessageSquare,
  CheckCircle2,
  Shield,
  PlayCircle,
  Clock,
  Bell,
  FileText,
} from "lucide-react";

// ======= COMPONENTES INTERNOS =======
function Button({ children, variant, className = "", ...props }) {
  let base = "px-4 py-2 rounded-2xl font-medium flex items-center justify-center gap-1 transition ";
  if (variant === "outline") base += "border border-gray-400 text-gray-700 hover:bg-gray-100 ";
  else if (variant === "secondary") base += "bg-gray-800 text-white hover:opacity-90 ";
  else if (variant === "ghost") base += "bg-transparent text-gray-700 hover:bg-gray-100 ";
  else base += "bg-[rgb(111,104,221)] text-white hover:opacity-90 ";
  return (
    <button className={`${base} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Card({ children, className = "", ...props }) {
  return (
    <div className={`bg-white shadow rounded-2xl ${className}`} {...props}>
      {children}
    </div>
  );
}

function CardContent({ children, className = "", ...props }) {
  return (
    <div className={`p-5 ${className}`} {...props}>
      {children}
    </div>
  );
}

// ======= DADOS =======
const features = [
  {
    icon: <Calendar className="w-6 h-6" />,
    title: "Planejamento de Cultos",
    desc: "Planeje cada detalhe de cada culto: ordem de serviço, momentos-chave e observações especiais.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Escalas de Voluntários",
    desc: "Monte equipes, defina funções e confirme presença com um toque.",
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Comunicação de Time",
    desc: "Centralize avisos, mensagens e lembretes — sem grupos bagunçados.",
  },
  {
    icon: <Music2 className="w-6 h-6" />,
    title: "Ensaios & Repertório",
    desc: "Adicione músicas de adoração, anexe cifras/áudios e compartilhe o setlist para o time estudar.",
  },
];



const plans = [
  {
    name: "Início",
    price: "Grátis",
    tagline: "Para equipes pequenas dando os primeiros passos.",
    items: ["1 ministério / campus", "Até 10 voluntários", "Planejamento básico de culto", "Biblioteca de músicas (limitada)"],
  },
  {
    name: "Essencial",
    price: "R$ 49/mês",
    tagline: "Ferramentas completas para a maioria das igrejas.",
    items: ["Múltiplos ministérios/campus", "Escalas e confirmações por função", "Ensaios com anexos (PDF/áudio)", "Mensageria de time", "Suporte por e-mail"],
    highlight: true,
  },
  {
    name: "Pro",
    price: "R$ 129/mês",
    tagline: "Para operações avançadas e várias equipes.",
    items: ["Automação de lembretes", "Biblioteca de músicas ilimitada", "Relatórios e exportações", "SSO e permissões avançadas", "Suporte prioritário"],
  },
];

const faqs = [
  { q: "O app substitui grupos de mensagem?", a: "Ele centraliza a comunicação do time e envia lembretes automáticos, reduzindo a dependência de grupos e mensagens dispersas." },
  { q: "Posso importar minhas músicas?", a: "Sim. Você pode adicionar músicas manualmente, anexar cifras/áudios e organizar por tom e BPM." },
  { q: "Funciona offline?", a: "Você pode acessar repertórios e planos que foram carregados recentemente mesmo com conexão limitada, e as alterações sincronizam quando voltar à internet." },
];

// ======= COMPONENTE PRINCIPAL =======
export default function App() {
  const [showPolicy, setShowPolicy] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-[rgb(111,104,221)]" />
            <span className="font-semibold">Worship Planner</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:opacity-70">Recursos</a>
            <a href="#how" className="hover:opacity-70">Como funciona</a>
            <a href="#pricing" className="hover:opacity-70">Planos</a>
            <a href="#faq" className="hover:opacity-70">FAQ</a>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost">Entrar</Button>
            <Button>Criar conta</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Worship planning, volunteer scheduling, team communication, and rehearsal tools — tudo em um só lugar.
          </h1>
          <p className="mt-4 text-lg text-neutral-700">
            Planeje cada detalhe de cada culto. Adicione suas músicas, voluntários escalados e notas especiais para que você e seu time estejam 100% preparados.
          </p>
          <div className="mt-6 flex gap-3">
            <Button><PlayCircle className="w-4 h-4" /> Ver demo</Button>
            <Button variant="outline">Começar grátis</Button>
          </div>
          <div className="mt-6 flex items-center gap-3 text-sm text-neutral-600">
            <Shield className="w-4 h-4" />
            <span>Seus dados protegidos. <button onClick={() => setShowPolicy(true)} className="underline">Política de Privacidade</button></span>
          </div>
        </div>
        <div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-[#f6f6f8] shadow-inner" />
            <div className="absolute -bottom-4 -right-4 w-40 h-40 rounded-2xl bg-[rgb(111,104,221)]/10 blur-2xl" />
          </div>
        </div>
      </header>

      {/* Features */}
      <section id="features" className="bg-[#f6f6f8] py-16 fade-in">
        <div className="w-10 h-10 rounded-xl icon-gradient shadow flex items-center justify-center mb-3">
          <h2 className="text-3xl font-semibold">Tudo que você precisa para o ministério de louvor</h2>
          <p className="text-neutral-700 mt-2">Organize pessoas, músicas e comunicação sem complicação.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {features.map((f, i) => (
              <Card key={i}>
                <CardContent>
                  <div className="w-10 h-10 rounded-xl bg-white shadow flex items-center justify-center mb-3">{f.icon}</div>
                  <h3 className="font-medium">{f.title}</h3>
                  <p className="text-sm text-neutral-700 mt-1">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-[#f6f6f8] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold">Planos simples e transparentes</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {plans.map((plan, i) => (
              <Card key={i} className="card-hover">
                <CardContent>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-semibold">{plan.name}</h3>
                    <span className="text-lg">{plan.price}</span>
                  </div>
                  <p className="text-sm text-neutral-700 mt-1">{plan.tagline}</p>
                  <ul className="mt-4 space-y-2">
                    {plan.items.map((it, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 mt-0.5" />
                        <span className="text-sm">{it}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-5">Escolher {plan.name}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold">Perguntas frequentes</h2>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {faqs.map((f, i) => (
              <Card key={i}>
                <CardContent>
                  <p className="font-medium">{f.q}</p>
                  <p className="text-neutral-700 mt-1 text-sm">{f.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Policy Modal */}
      {showPolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowPolicy(false)} />
          <div className="relative bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xl font-semibold flex items-center gap-2"><Shield className="w-5 h-5" />Política de Privacidade</h4>
              <button onClick={() => setShowPolicy(false)} className="text-neutral-500 hover:text-black">Fechar</button>
            </div>
            <div className="prose prose-sm max-w-none text-neutral-800">
              <p>Levamos sua privacidade a sério. Esta Política descreve como coletamos, usamos e protegemos seus dados quando você utiliza o Worship Planner.</p>
              <h5>Coleta de dados</h5>
              <ul className="list-disc pl-5">
                <li>Dados de conta (nome, e-mail, igreja/ministério).</li>
                <li>Conteúdos operacionais (planos de culto, escalas, repertórios, anexos).</li>
                <li>Metadados de uso (logs de acesso, confirmações de presença).</li>
              </ul>
              <h5>Uso dos dados</h5>
              <ul className="list-disc pl-5">
                <li>Prestar e melhorar o serviço.</li>
                <li>Enviar comunicações operacionais (convites, lembretes).</li>
                <li>Cumprir obrigações legais e de segurança.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
