import React, { useState, useEffect } from 'react';
import {
  Menu, X, Scale, FileText, Shield, Users,
  MessageCircle, ArrowRight, Check, MapPin,
  Phone, Mail, ChevronRight, Clock, LucideIcon, ArrowUpRight, Linkedin, Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- TIPO & INTERFACES ---
// Definidos aqui para garantir que o código funcione sem dependências externas

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface DifferentialItem {
  text: string;
}

interface TestimonialItem {
  text: string;
  author: string;
  location: string;
}

interface ArticleItem {
  title: string;
  summary: string;
  link: string;
}

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

// --- COMPONENTES UI (Incluídos para o código rodar independente) ---

const Button = ({ children, variant = 'primary', className = '', fullWidth = false, ...props }: any) => {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-sm";
  const variants = {
    primary: "bg-premium-gold text-premium-black hover:bg-white hover:text-premium-black",
    outline: "border border-premium-gold text-premium-gold hover:bg-premium-gold hover:text-premium-black",
  };
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyle} ${variants[variant as keyof typeof variants]} px-6 py-3 ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Section = ({ children, id, darker = false, className = "" }: any) => (
  <section id={id} className={`py-20 md:py-28 px-6 ${darker ? 'bg-premium-black' : 'bg-surface-dark'} ${className}`}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const SectionTitle = ({ title, subtitle, center = false }: any) => (
  <div className={`mb-16 ${center ? 'text-center' : 'text-left'}`}>
    <span className="text-premium-gold text-xs font-bold tracking-[0.2em] uppercase block mb-3">
      {subtitle}
    </span>
    <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">
      {title}
    </h2>
    <div className={`h-[1px] w-12 bg-premium-gold mt-6 ${center ? 'mx-auto' : ''}`} />
  </div>
);

const Card = ({ children, className = "" }: any) => (
  <div className={`bg-surface-dark border border-white/5 p-8 rounded-sm ${className}`}>
    {children}
  </div>
);

// --- DADOS (PLACEHOLDERS) ---

const SERVICES: ServiceItem[] = [
  { icon: Users, title: "Direito de Família", description: "Resolução de conflitos familiares com sensibilidade e técnica jurídica apurada." },
  { icon: Scale, title: "Direito do Consumidor", description: "Defesa dos seus direitos nas relações de consumo e reparação de danos." },
  { icon: FileText, title: "Contratos", description: "Elaboração e revisão minuciosa de instrumentos contratuais para sua segurança." },
  { icon: Shield, title: "Direito Civil", description: "Atuação abrangente na defesa de interesses civis, propriedade e obrigações." },
  { icon: MessageCircle, title: "Consultoria Preventiva", description: "Análise de riscos e orientação estratégica para evitar litígios futuros." },
  { icon: Clock, title: "Acompanhamento Processual", description: "Monitoramento constante e transparente do andamento de suas demandas." },
];

const DIFFERENTIALS: DifferentialItem[] = [
  { text: "Atendimento claro e sem burocracia" },
  { text: "Estratégia personalizada para cada situação" },
  { text: "Comunicação rápida e organizada" },
  { text: "Ética, sigilo e responsabilidade" },
  { text: "Documentação e prazos com transparência" },
];

const TESTIMONIALS: TestimonialItem[] = [
  { text: "Atendimento impecável. A Dra. Helena explicou todo o processo com muita clareza e me passou a segurança que eu precisava.", author: "M.S.", location: "São Paulo/SP" },
  { text: "Profissional extremamente competente e ágil. Resolveu uma questão contratual complexa da minha empresa.", author: "R.L.", location: "Empresário" },
  { text: "Senti-me acolhida desde o primeiro contato. A transparência no acompanhamento fez toda a diferença.", author: "A.C.", location: "Campinas/SP" },
  { text: "Objetividade e estratégia. Recomendo para quem busca resultados e seriedade.", author: "J.P.", location: "Cliente Online" },
];

const ARTICLES: ArticleItem[] = [
  { title: "Quando vale buscar orientação jurídica?", summary: "Entenda os sinais de que você precisa de um advogado antes que o problema cresça.", link: "#" },
  { title: "Como se preparar para uma consulta", summary: "Documentos e informações essenciais para otimizar seu primeiro atendimento.", link: "#" },
  { title: "Contratos: erros comuns e como evitar", summary: "Os principais pontos de atenção que podem gerar prejuízos futuros.", link: "#" },
];

// --- SUB-COMPONENTES ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Atuação', href: '#atuacao' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-premium-black/95 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
      <a href="#home" className="inline-block px-3 py-2 transition-all hover:opacity-80">
        <img 
          src="/helena_logo.png" 
          alt="Logo Helena" 
          className="h-12 md:h-20 w-auto object-contain" 
        />
      </a>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-off-white hover:text-premium-gold transition-colors tracking-wide">
              {link.name}
            </a>
          ))}
          <Button variant="primary" className="!px-5 !py-2 text-xs" onClick={() => window.open('https://wa.me/5511999999999', '_blank')}>
            Falar no WhatsApp
          </Button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-premium-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-off-white hover:text-premium-gold text-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button fullWidth onClick={() => window.open('https://wa.me/5511999999999', '_blank')}>
                Falar no WhatsApp
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 50, damping: 20 }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-premium-black">
      {/* Estilos para a animação Shine */}
      <style>{`
        @keyframes shine {
          to { background-position: 200% center; }
        }
        .animate-shine {
          animation: shine 6s linear infinite;
        }
      `}</style>

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.12, 0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-premium-gold rounded-full filter blur-[150px] translate-x-1/3 -translate-y-1/3 pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.09, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-premium-gold rounded-full filter blur-[120px] -translate-x-1/3 translate-y-1/3 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
        <motion.div 
          variants={itemVariants} 
          className="inline-flex items-center gap-2 border border-premium-gold/30 px-3 py-1 rounded-full mb-6 backdrop-blur-sm bg-premium-gold/5"
        >
          <span className="w-2 h-2 rounded-full bg-premium-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
          <span className="text-premium-gold text-xs uppercase tracking-widest font-semibold">
            Advocacia Especializada
          </span>
        </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-6">
            Advocacia estratégica para <br className="hidden lg:block" />
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F8F2D2] to-[#D4AF37] bg-[length:200%_auto] animate-shine">
                decisões seguras.
              </span>
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-elegant-gray text-lg mb-10 font-light max-w-lg leading-relaxed">
            Atendimento direto, análise técnica e foco em soluções — com clareza do início ao fim. Protegendo seus interesses com excelência.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => window.location.href = '#contato'} className="bg-premium-gold text-premium-black shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              Agendar uma conversa
            </Button>
            <Button variant="outline" onClick={() => window.location.href = '#atuacao'}>
              Ver áreas de atuação
            </Button>
          </motion.div>
        </motion.div>

        <div className="relative hidden md:block perspective-1000">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.3 }} className="relative w-full aspect-[4/5] max-w-md mx-auto">
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 border border-premium-gold/20 translate-x-6 translate-y-6 z-0 rounded-sm" />
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute inset-0 border border-white/10 -translate-x-6 -translate-y-6 z-0 rounded-sm" />
            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.5 }} className="w-full h-full bg-surface-dark relative overflow-hidden flex items-center justify-center border border-white/5 shadow-2xl z-10 rounded-sm group">
              <img src="https://i.postimg.cc/4ycXX5kz/helena.png" alt="Ambiente de advocacia" className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 10, 0] }} transition={{ delay: 1.5, duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-premium-gold/60 cursor-pointer hover:text-premium-gold" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
        <ArrowRight className="rotate-90 w-5 h-5" />
      </motion.div>
    </section>
  );
};

const TrustBadges = () => {
  const badges = ["Atendimento Humanizado", "Clareza e Objetividade", "Sigilo e Ética", "Atuação Estratégica"];
  return (
    <div className="border-y border-white/5 bg-surface-dark/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex items-center justify-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-premium-gold" />
              <span className="text-off-white/80 text-sm tracking-wide uppercase">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const About = () => {
  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
  };

  const textItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="sobre" className="relative py-24 bg-surface-dark overflow-hidden">
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03]">
        <h2 className="text-[12rem] md:text-[20rem] font-serif text-white whitespace-nowrap -translate-x-10 leading-none">HELENA</h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        <div className="lg:col-span-5 relative group perspective-1000">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="relative">
            <motion.div initial={{ width: 0, height: 0 }} whileInView={{ width: '6rem', height: '6rem' }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }} className="absolute top-0 left-0 border-t-[3px] border-l-[3px] border-premium-gold -translate-x-4 -translate-y-4 z-20" />
            <motion.div initial={{ width: 0, height: 0 }} whileInView={{ width: '6rem', height: '6rem' }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }} className="absolute bottom-0 right-0 border-b-[3px] border-r-[3px] border-premium-gold translate-x-4 translate-y-4 z-20" />
            <div className="relative overflow-hidden shadow-2xl bg-premium-black">
              <motion.div initial={{ x: '0%' }} whileInView={{ x: '100%' }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeInOut" }} className="absolute inset-0 bg-premium-gold z-10" />
              <img src="https://i.ibb.co/jPPvvHLR/Gemini-Generated-Image-2qqjyb2qqjyb2qqj.png" alt="Dra. Helena Monteiro" className="w-full h-auto object-cover grayscale brightness-90 contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
            </div>
          </motion.div>
        </div>

        <motion.div className="lg:col-span-7 lg:pl-12" variants={textContainerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <motion.div variants={textItemVariants} className="mb-8">
            <span className="text-premium-gold text-xs font-bold uppercase tracking-widest pl-1 block mb-2">Sobre a Advogada</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Trajetória & <span className="italic text-premium-gold/80">Compromisso</span></h2>
          </motion.div>

          <div className="space-y-6 text-elegant-gray leading-relaxed text-lg font-light">
            <motion.p variants={textItemVariants}>Com uma década de experiência no cenário jurídico, construí uma carreira pautada na <strong className="text-white font-medium border-b border-premium-gold/30 pb-0.5">ética, técnica apurada e proximidade com o cliente</strong>. Acredito que a advocacia vai muito além de processos; trata-se de defender histórias, patrimônios e garantir justiça.</motion.p>
            <motion.p variants={textItemVariants}>Meu método de trabalho é focado na <strong className="text-white font-medium">prevenção de riscos e na busca por soluções eficientes</strong>, evitando litígios desnecessários sempre que possível.</motion.p>
          </div>

          <motion.div variants={textItemVariants} className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="group p-4 border-l-2 border-premium-gold bg-white/5 hover:bg-white/10 transition-colors duration-300">
              <h4 className="text-white font-serif text-xl group-hover:text-premium-gold transition-colors">Dra. Helena Monteiro</h4>
              <p className="text-premium-gold/80 text-sm mt-1">OAB/SP 000.000</p>
            </div>
            <div className="group p-4 border-l-2 border-white/20 hover:border-premium-gold bg-white/5 hover:bg-white/10 transition-all duration-300">
              <h4 className="text-white font-serif text-xl">São Paulo - SP</h4>
              <p className="text-elegant-gray text-sm mt-1 group-hover:text-white transition-colors">Atendimento Presencial e Online</p>
            </div>
          </motion.div>

          <motion.div variants={textItemVariants} className="mt-12 opacity-80">
            <motion.div initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0 0 0)" }} viewport={{ once: true }} transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}>
              <img src="https://i.ibb.co/397TrTvL/Chat-GPT-Image-Dec-16-2025-11-46-10-AM.png" alt="Assinatura" className="h-32 invert mix-blend-screen" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// --- O COMPONENTE SERVICE CARD CORRIGIDO ---
const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative h-full"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-premium-gold/0 via-premium-gold/30 to-premium-gold/0 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500" />
      <div className="relative h-full bg-surface-dark border border-white/10 rounded-xl p-8 flex flex-col justify-between transition-all duration-300 group-hover:-translate-y-1 group-hover:border-premium-gold/30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-premium-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div className="w-14 h-14 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-premium-gold group-hover:bg-premium-gold group-hover:text-premium-black transition-all duration-500 ease-out group-hover:rotate-3 shadow-lg">
              <service.icon size={26} strokeWidth={1.5} />
            </div>
            <span className="text-4xl font-serif text-white/5 group-hover:text-premium-gold/10 transition-colors font-bold select-none">
              0{index + 1}
            </span>
          </div>
          <h3 className="text-xl font-serif text-white mb-4 group-hover:text-premium-gold transition-colors duration-300">{service.title}</h3>
          <p className="text-elegant-gray text-sm leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300">{service.description}</p>
        </div>
        <div className="relative z-10 pt-6 border-t border-white/5 group-hover:border-premium-gold/20 transition-colors">
          <a href="#contato" className="inline-flex items-center text-premium-gold text-xs font-semibold tracking-widest uppercase gap-2 group/link">
            <span className="group-hover/link:underline decoration-premium-gold/50 underline-offset-4">Saiba mais</span>
            <ArrowRight size={14} className="transform transition-transform duration-300 group-hover/link:translate-x-1" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const PracticeAreas = () => {
  return (
    <section id="atuacao" className="relative py-24 bg-premium-black overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block">
            <h2 className="text-sm font-bold tracking-[0.2em] text-premium-gold uppercase mb-3">Expertise Jurídica</h2>
            <div className="h-[1px] w-12 bg-premium-gold mx-auto mb-6"></div>
          </motion.div>
          <motion.h3 initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-3xl md:text-4xl font-serif text-white max-w-2xl mx-auto">
            Soluções jurídicas moldadas para proteger o seu <span className="text-premium-gold italic">legado.</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-16 text-center">
          <p className="text-elegant-gray mb-4">Não encontrou o que procura?</p>
          <button onClick={() => window.location.href = '#contato'} className="text-white border-b border-premium-gold pb-1 hover:text-premium-gold transition-colors">
            Fale diretamente com nossa equipe
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      step: "01",
      title: "Entendimento do Caso",
      desc: "Reunião inicial para escuta ativa. Analisamos cada detalhe dos fatos e documentos para compreender a profundidade da sua demanda."
    },
    {
      step: "02",
      title: "Estratégia & Ação",
      desc: "Desenvolvemos uma tese jurídica sólida e personalizada. Após sua aprovação, iniciamos imediatamente as medidas judiciais ou extrajudiciais."
    },
    {
      step: "03",
      title: "Resolução & Acompanhamento",
      desc: "Atuação vigilante durante todo o processo. Mantemos você informado com clareza até a conclusão e entrega dos resultados."
    }
  ];

  return (
    <Section id="processo" className="relative overflow-hidden">
      {/* Background Glow sutil atrás da sessão */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-premium-gold/5 filter blur-[100px] rounded-full pointer-events-none" />

      <SectionTitle title="Como Funciona" subtitle="Metodologia de Excelência" center />

      <div className="relative max-w-6xl mx-auto">

        {/* --- LINHA CONECTORA (Desktop) --- */}
        {/* Linha Base */}
        <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-[2px] bg-white/10" />

        {/* Linha de Progresso Animada (Gradiente que se move) */}
        <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-[2px] overflow-hidden">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-gradient-to-r from-transparent via-premium-gold to-transparent opacity-70"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="group relative"
            >
              {/* Círculo do Passo */}
              <div className="relative inline-flex items-center justify-center mb-8">
                {/* Efeito de Onda (Pulse) atrás do número */}
                <div className="absolute inset-0 bg-premium-gold/20 rounded-full animate-ping opacity-20 duration-1000" style={{ animationDuration: '3s' }}></div>

                {/* Anel Externo Decorativo */}
                <div className="w-32 h-32 rounded-full border border-premium-gold/20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-0 group-hover:scale-110 transition-transform duration-500 ease-out" />

                {/* Círculo Principal */}
                <div className="w-24 h-24 bg-surface-dark border border-premium-gold/30 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:border-premium-gold group-hover:bg-premium-gold transition-all duration-500 relative z-10">
                  <span className="text-3xl font-serif text-premium-gold group-hover:text-premium-black transition-colors duration-500 font-bold">
                    {item.step}
                  </span>
                </div>
              </div>

              {/* Conteúdo do Card */}
              <div className="px-4 transition-transform duration-300 group-hover:-translate-y-2">
                <h3 className="text-xl font-serif text-white mb-4 group-hover:text-premium-gold transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-elegant-gray text-sm leading-relaxed max-w-xs mx-auto">
                  {item.desc}
                </p>
              </div>

              {/* Indicador de Seta (Apenas decorativo, aparece no hover) */}
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 absolute -bottom-4 left-1/2 -translate-x-1/2 text-premium-gold transform translate-y-2 group-hover:translate-y-0">
                <div className="w-1.5 h-1.5 bg-premium-gold rounded-full" />
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

const Differentials = () => {
  // Dados locais (caso não estejam no escopo global)
  const DIFFERENTIALS = [
    { text: "Atendimento direto, sem intermediários desnecessários." },
    { text: "Estratégias jurídicas desenhadas para o seu cenário específico." },
    { text: "Agilidade na comunicação via WhatsApp e canais digitais." },
    { text: "Transparência total em honorários e etapas processuais." },
    { text: "Sigilo absoluto e rigor ético em todas as tratativas." },
  ];

  return (
    <Section id="diferenciais" darker className="relative overflow-hidden">

      {/* Background Decorativo: Linhas Verticais Sutis */}
      <div className="absolute inset-0 flex justify-around pointer-events-none opacity-10">
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* --- LADO ESQUERDO: CONTEÚDO --- */}
        <div>
          <SectionTitle title="Por que nos escolher?" subtitle="Nossos Diferenciais" />

          <div className="space-y-4">
            {DIFFERENTIALS.map((diff, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex items-center gap-5 p-4 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/5 cursor-default"
              >
                {/* Ícone Customizado */}
                <div className="relative flex-shrink-0 w-10 h-10 flex items-center justify-center">
                  {/* Círculo que gira no hover */}
                  <div className="absolute inset-0 rounded-full border border-premium-gold/30 group-hover:border-premium-gold transition-colors duration-300" />
                  <div className="absolute inset-0 rounded-full border-t border-premium-gold opacity-0 group-hover:opacity-100 group-hover:animate-spin transition-opacity duration-300" />

                  <Check size={16} className="text-premium-gold relative z-10" strokeWidth={3} />
                </div>

                <span className="text-off-white/90 text-lg font-light group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  {diff.text}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12"
          >
            <Button
              onClick={() => window.location.href = '#contato'}
              className="shadow-lg shadow-premium-gold/10 hover:shadow-premium-gold/20"
            >
              <span className="flex items-center gap-2">
                Agendar Consultoria <ArrowUpRight size={18} />
              </span>
            </Button>
          </motion.div>
        </div>

        {/* --- LADO DIREITO: COMPOSIÇÃO VISUAL --- */}
        <div className="relative hidden lg:block h-full min-h-[500px] perspective-1000">

          {/* Padrão de Pontos atrás da imagem */}
          <div className="absolute -top-10 -right-10 w-40 h-40 opacity-20 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:8px_8px]" />

          {/* Container da Imagem Principal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute right-0 top-0 w-[85%] h-[90%] rounded-sm overflow-hidden border border-white/10"
          >
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-premium-black/20 z-10 mix-blend-multiply" />

            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
              alt="Escritório Moderno"
              className="w-full h-full object-cover grayscale-[30%] hover:scale-110 transition-transform duration-[2s] ease-in-out"
            />
          </motion.div>

          {/* Card Flutuante (Quote) */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
            className="absolute left-0 bottom-12 w-[70%] bg-surface-dark/90 backdrop-blur-md border border-premium-gold/30 p-8 shadow-2xl rounded-sm z-20"
          >
            {/* Detalhe Decorativo Dourado */}
            <div className="absolute top-0 left-8 w-12 h-[3px] bg-premium-gold" />

            {/* Ícone de Aspas Gigante */}
            <div className="absolute -top-6 -right-4 text-8xl text-premium-gold/10 font-serif leading-none select-none">
              &rdquo;
            </div>

            <p className="text-white font-serif text-xl italic leading-relaxed relative z-10">
              A justiça não consiste apenas em conhecer as leis, mas em aplicá-las com sabedoria e estratégia para proteger o que é de direito.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div className="w-8 h-[1px] bg-white/30" />
              <span className="text-premium-gold text-sm font-semibold tracking-wider uppercase">
                Dra. Helena Monteiro
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </Section>
  );
};

const Testimonials = () => {
  return (
    <Section id="depoimentos">
      <SectionTitle title="O que dizem os clientes" subtitle="Depoimentos" center />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TESTIMONIALS.map((t, idx) => (
          <Card key={idx} className="relative bg-transparent border-white/10 hover:bg-surface-dark transition-colors">
            <div className="absolute -top-4 -left-2 text-6xl text-premium-gold/10 font-serif">"</div>
            <p className="text-off-white/90 text-lg leading-relaxed relative z-10 mb-6 italic font-light">{t.text}</p>
            <div className="flex items-center gap-4 border-t border-white/5 pt-4">
              <div className="w-10 h-10 bg-premium-gold/20 rounded-full flex items-center justify-center text-premium-gold font-bold text-sm">
                {t.author.substring(0, 2)}
              </div>
              <div>
                <div className="text-white font-medium">{t.author}</div>
                <div className="text-xs text-elegant-gray">{t.location}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};

const Articles = () => {
  const staticImages = ["https://i.ibb.co/fGCB54WY/1.jpg", "https://i.ibb.co/0RQvcNzG/2.jpg", "https://i.ibb.co/9mDWWJNc/3.jpg"];
  const fallback = "https://picsum.photos/seed/fallback/400/300";

  return (
    <Section id="conteudos" darker>
      <SectionTitle title="Conteúdo Jurídico" subtitle="Informação" center />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ARTICLES.map((article, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="h-48 overflow-hidden mb-6 rounded-sm bg-black/30">
              <img src={staticImages[idx % staticImages.length]} alt={article.title} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback; }} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
            </div>
            <h3 className="text-xl font-serif text-white mb-2 group-hover:text-premium-gold transition-colors">{article.title}</h3>
            <p className="text-elegant-gray text-sm mb-4 line-clamp-2">{article.summary}</p>
            <span className="text-premium-gold text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">Ler artigo <ChevronRight size={14} /></span>
          </div>
        ))}
      </div>
    </Section>
  );
};

const CTAStrip = () => {
  return (
    <div className="py-16 bg-premium-black border-y border-premium-gold relative overflow-hidden">
      <div className="absolute inset-0 bg-gold-gradient opacity-5"></div>
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Precisa de orientação jurídica com clareza e estratégia?</h2>
        <p className="text-elegant-gray mb-8 text-lg max-w-2xl mx-auto">Não deixe suas dúvidas se transformarem em problemas maiores. Agende uma análise do seu caso.</p>
        <Button 
          className="text-lg px-8 py-4 text-white border-none shadow-lg" 
          onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
        >
          <span className="flex items-center gap-2">
            {/* Ícone do WhatsApp em SVG */}
            <svg 
              viewBox="0 0 24 24" 
              width="20" 
              height="20" 
              fill="currentColor" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chamar no WhatsApp agora
          </span>
        </Button>
      </div>
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', phone: '', subject: '', message: '' });
      alert("Mensagem enviada com sucesso. Entraremos em contato em breve.");
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Section id="contato">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <SectionTitle title="Entre em Contato" subtitle="Vamos Conversar?" />
          <p className="text-elegant-gray mb-8 text-lg">Preencha o formulário ou utilize um dos nossos canais de atendimento direto. Seu caso será tratado com total sigilo.</p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-premium-gold shrink-0"><MapPin size={20} /></div>
              <div><h4 className="text-white font-medium">Escritório</h4><p className="text-elegant-gray text-sm mt-1">Av. Paulista, 1000 - Sala 100<br />São Paulo, SP</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-premium-gold shrink-0"><Phone size={20} /></div>
              <div><h4 className="text-white font-medium">Telefone / WhatsApp</h4><p className="text-elegant-gray text-sm mt-1">(11) 99999-9999</p></div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center text-premium-gold shrink-0"><Mail size={20} /></div>
              <div><h4 className="text-white font-medium">E-mail</h4><p className="text-elegant-gray text-sm mt-1">contato@helenamonteiro.adv.br</p></div>
            </div>
            <div className="pt-8 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-sm border border-white/10 flex items-center justify-center text-off-white hover:text-premium-gold hover:border-premium-gold transition-all"><Linkedin size={20} /></a>
              <a href="#" className="w-12 h-12 rounded-sm border border-white/10 flex items-center justify-center text-off-white hover:text-premium-gold hover:border-premium-gold transition-all"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
        <Card className="bg-surface-dark/50">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div><label className="block text-xs uppercase tracking-wider text-elegant-gray mb-2">Nome Completo</label><input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full bg-premium-black border border-white/10 p-3 text-white focus:border-premium-gold focus:outline-none transition-colors" placeholder="Digite seu nome" /></div>
            <div><label className="block text-xs uppercase tracking-wider text-elegant-gray mb-2">WhatsApp</label><input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full bg-premium-black border border-white/10 p-3 text-white focus:border-premium-gold focus:outline-none transition-colors" placeholder="(00) 00000-0000" /></div>
            <div><label className="block text-xs uppercase tracking-wider text-elegant-gray mb-2">Assunto</label><select name="subject" value={formData.subject} onChange={handleChange} className="w-full bg-premium-black border border-white/10 p-3 text-white focus:border-premium-gold focus:outline-none transition-colors"><option value="">Selecione o tema</option><option value="familia">Direito de Família</option><option value="consumidor">Consumidor</option><option value="contratos">Contratos</option><option value="civil">Cível Geral</option><option value="outros">Outros</option></select></div>
            <div><label className="block text-xs uppercase tracking-wider text-elegant-gray mb-2">Mensagem</label><textarea rows={4} name="message" required value={formData.message} onChange={handleChange} className="w-full bg-premium-black border border-white/10 p-3 text-white focus:border-premium-gold focus:outline-none transition-colors" placeholder="Descreva brevemente seu caso..."></textarea></div>
            <p className="text-xs text-elegant-gray flex items-center gap-2"><Shield size={12} /> As informações enviadas são tratadas com sigilo absoluto.</p>
            <Button fullWidth type="submit" disabled={status === 'success'}>{status === 'success' ? 'Enviado!' : 'Enviar Mensagem'}</Button>
          </form>
        </Card>
      </div>
    </Section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-2xl text-white">HAAM</h3>
            <p className="text-sm text-elegant-gray mt-2">Dra. Helena Monteiro</p>
            <p className="text-xs text-elegant-gray/60">OAB/SP 000.000</p>
          </div>
          <div className="flex gap-8 text-sm text-elegant-gray">
            <a href="#home" className="hover:text-premium-gold transition-colors">Início</a>
            <a href="#atuacao" className="hover:text-premium-gold transition-colors">Atuação</a>
            <a href="#contato" className="hover:text-premium-gold transition-colors">Contato</a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-elegant-gray/40">
          <p>© {new Date().getFullYear()} Helena Monteiro Advocacia. Todos os direitos reservados.</p>
          <p className="mt-2">Este site tem caráter informativo e não substitui uma consulta jurídica.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  return (
    <div className="bg-premium-black text-off-white min-h-screen font-sans selection:bg-premium-gold selection:text-black">
      <Navbar />
      <Hero />
      <TrustBadges />
      <About />
      <PracticeAreas />
      <Process />
      <Differentials />
      <CTAStrip />
      <Testimonials />
      <Articles />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;