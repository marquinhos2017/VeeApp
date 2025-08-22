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
} from "lucide-react";

// Componentes
function Button({ children, variant, className = "", ...props }) {
  return (
    <button className={`btn ${variant ? `btn-${variant}` : "btn-primary"} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Card({ children, className = "", ...props }) {
  return (
    <div className={`card ${className}`} {...props}>
      {children}
    </div>
  );
}

function CardContent({ children, className = "", ...props }) {
  return (
    <div className={`card-content ${className}`} {...props}>
      {children}
    </div>
  );
}

// Dados
const features = [
  { icon: <Calendar />, title: "Planejamento de Cultos", desc: "Planeje cada detalhe..." },
  { icon: <Users />, title: "Escalas de Voluntários", desc: "Monte equipes..." },
  { icon: <MessageSquare />, title: "Comunicação de Time", desc: "Centralize avisos..." },
  { icon: <Music2 />, title: "Ensaios & Repertório", desc: "Adicione músicas..." },
];

const plans = [
  {
    name: "Início", price: "Grátis", tagline: "Para equipes pequenas", items: [
      "1 ministério", "Até 10 voluntários", "Planejamento básico", "Biblioteca limitada"
    ]
  },
  {
    name: "Essencial", price: "R$ 49/mês", tagline: "Ferramentas completas", items: [
      "Múltiplos ministérios", "Escalas e confirmações", "Ensaios com anexos", "Mensageria", "Suporte por e-mail"
    ], highlight: true
  },
  {
    name: "Pro", price: "R$ 129/mês", tagline: "Para operações avançadas", items: [
      "Automação", "Biblioteca ilimitada", "Relatórios", "SSO", "Suporte prioritário"
    ]
  }
];

const faqs = [
  { q: "O app substitui grupos de mensagem?", a: "Sim, ele centraliza a comunicação." },
  { q: "Posso importar minhas músicas?", a: "Sim, é possível adicionar manualmente." },
  { q: "Funciona offline?", a: "Sim, com sincronização quando online." }
];

// App principal
export default function App() {
  const [showPolicy, setShowPolicy] = useState(false);

  return (
    <>
      <div className="app-container">
        {/* Navbar */}
        <nav className="navbar">
          <div className="navbar-content">
            <div className="logo">
              <div className="logo-icon"></div>
              <span>VeeApp</span>
            </div>
            <div className="nav-links">
              <a href="#features">Recursos</a>
              <a href="#pricing">Planos</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="nav-buttons">
              <Button variant="ghost">Entrar</Button>
              <Button>Criar conta</Button>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="hero">
          <div className="hero-content">
            <div>
              <h1>Worship planning, volunteer scheduling, team communication e mais...</h1>
              <p>Planeje cada detalhe do culto e organize sua equipe.</p>
              <div className="hero-actions">
                <Button><PlayCircle /> Ver demo</Button>
                <Button variant="outline">Começar grátis</Button>
              </div>
            </div>
            <div className="hero-image"></div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="features">
          <h2>Tudo que você precisa</h2>
          <div className="features-grid">
            {features.map((f, i) => (
              <Card key={i}>
                <CardContent>
                  <div className="icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="pricing">
          <h2>Planos simples e transparentes</h2>
          <div className="plans-grid">
            {plans.map((plan, i) => (
              <Card key={i} className={plan.highlight ? "highlight-plan" : ""}>
                <CardContent>
                  <div className="plan-header">
                    <h3>{plan.name}</h3>
                    <span>{plan.price}</span>
                  </div>
                  <p>{plan.tagline}</p>
                  <ul>
                    {plan.items.map((it, idx) => (
                      <li key={idx}><CheckCircle2 /> {it}</li>
                    ))}
                  </ul>
                  <Button>Escolher {plan.name}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq">
          <h2>Perguntas frequentes</h2>
          <div className="faq-grid">
            {faqs.map((f, i) => (
              <Card key={i}>
                <CardContent>
                  <p className="faq-q">{f.q}</p>
                  <p>{f.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}

      </div> <footer className="footer">
        <p>© {new Date().getFullYear()} VeeApp. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
