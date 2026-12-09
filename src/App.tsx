import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, CreditCard, DollarSign, Download, Ellipsis, FileChartColumn,
  Grid2X2, Heart, LayoutDashboard, Menu, MessageCircle, Mic, MoreHorizontal, Plus, Search,
  Send, Settings, ShoppingBag, Sparkles, Users, Wallet, WandSparkles, X, Scissors, BriefcaseBusiness,
  Megaphone, ClipboardList, Palette, Crown, TrendingUp, CalendarCheck, UserRound, Bot, SlidersHorizontal
} from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'

type Page = 'Dashboard' | 'Agenda' | 'Clientes' | 'Serviços' | 'Vendas' | 'Financeiro' | 'Despesas' | 'Equipe' | 'Relatórios' | 'Tarefas' | 'Marketing' | 'Assistente BEAUTIQ' | 'Configurações' | 'Minha assinatura' | 'Boas-vindas'
type Theme = 'elegante' | 'delicado' | 'moderno' | 'sofisticado'

const navGroups = [
  { label: 'VISÃO GERAL', items: [{ name: 'Dashboard', icon: LayoutDashboard }] },
  { label: 'GESTÃO', items: [
    { name: 'Agenda', icon: CalendarDays }, { name: 'Clientes', icon: Users }, { name: 'Serviços', icon: Scissors },
    { name: 'Vendas', icon: ShoppingBag }, { name: 'Financeiro', icon: Wallet }, { name: 'Despesas', icon: CreditCard }, { name: 'Equipe', icon: BriefcaseBusiness }
  ]},
  { label: 'CRESCIMENTO', items: [
    { name: 'Relatórios', icon: FileChartColumn }, { name: 'Tarefas', icon: ClipboardList }, { name: 'Marketing', icon: Megaphone }
  ]}
] as const

const themeOptions: { id: Theme; title: string; subtitle: string; colors: string[] }[] = [
  { id: 'elegante', title: 'Elegante', subtitle: 'Preto & dourado', colors: ['#171513', '#c7a66a', '#f6f0e5'] },
  { id: 'delicado', title: 'Delicado', subtitle: 'Rosa & branco', colors: ['#f5e5e9', '#c77e96', '#fffafa'] },
  { id: 'moderno', title: 'Moderno', subtitle: 'Azul-marinho & grafite', colors: ['#14243a', '#7296bd', '#e9eef4'] },
  { id: 'sofisticado', title: 'Sofisticado', subtitle: 'Bege & neutros', colors: ['#e9dfd0', '#a58b70', '#faf7f1'] }
]

const chartData = [
  { day: 'Seg', value: 2100 }, { day: 'Ter', value: 2850 }, { day: 'Qua', value: 2400 },
  { day: 'Qui', value: 3600 }, { day: 'Sex', value: 3150 }, { day: 'Sáb', value: 4680 }, { day: 'Dom', value: 3920 }
]
const appointments = [
  { initials: 'MC', name: 'Mariana Costa', service: 'Escova + hidratação', time: '09:30', color: 'peach', status: 'Confirmado' },
  { initials: 'AL', name: 'Ana Luiza', service: 'Manicure em gel', time: '10:45', color: 'lilac', status: 'Confirmado' },
  { initials: 'BF', name: 'Bruna Ferreira', service: 'Design de sobrancelhas', time: '13:00', color: 'sage', status: 'Aguardando' },
  { initials: 'CR', name: 'Camila Rocha', service: 'Corte + finalização', time: '14:30', color: 'blue', status: 'Confirmado' }
]
const services = [
  { name: 'Escova', count: 42, share: 84, price: 'R$ 85,00', color: 'gold' },
  { name: 'Manicure em gel', count: 31, share: 62, price: 'R$ 120,00', color: 'rose' },
  { name: 'Design de sobrancelhas', count: 24, share: 48, price: 'R$ 65,00', color: 'blue' },
  { name: 'Corte feminino', count: 18, share: 36, price: 'R$ 110,00', color: 'green' }
]

function Brand({ compact = false }: { compact?: boolean }) {
  return <div className="brand-lockup"><div className="brand-mark"><span>B</span><i /></div>{!compact && <div className="brand-word"><strong>BEAUTIQ</strong><span>INTELIGENCE</span></div>}</div>
}

function App() {
  const [page, setPage] = useState<Page>('Dashboard')
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('beautiq-theme') as Theme) || 'elegante')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showThemes, setShowThemes] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<{ from: 'beautiq' | 'user'; text: string }[]>([
    { from: 'beautiq', text: 'Olá! Eu sou a BEAUTIQ, sua parceira inteligente na gestão do seu negócio de beleza. ✨\n\nPosso ajudar você a organizar sua rotina, acompanhar seus resultados e pensar em novas oportunidades para crescer.' }
  ])
  const [taskDone, setTaskDone] = useState([true, false, false])
  const activeTheme = useMemo(() => themeOptions.find(t => t.id === theme)!, [theme])

  function changeTheme(id: Theme) {
    setTheme(id)
    localStorage.setItem('beautiq-theme', id)
  }
  function navigate(next: Page) {
    setPage(next)
    setMobileOpen(false)
  }
  function sendMessage() {
    if (!message.trim()) return
    setMessages(prev => [...prev, { from: 'user', text: message.trim() }])
    setMessage('')
  }

  return <div className={`app-shell theme-${theme}`}>
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-top"><Brand /><button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Fechar menu"><X size={18}/></button></div>
      <button className="business-switch" onClick={() => setShowOnboarding(true)}>
        <div className="business-avatar">L</div><div className="business-meta"><strong>Studio Lumière</strong><span>Plano profissional</span></div><ChevronDown size={15}/>
      </button>
      <nav className="side-nav">
        {navGroups.map(group => <div className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map(item => {
          const Icon = item.icon
          return <button key={item.name} className={`nav-item ${page === item.name ? 'active' : ''}`} onClick={() => navigate(item.name as Page)}><Icon size={18}/><span>{item.name}</span>{item.name === 'Agenda' && <em>4</em>}</button>
        })}</div>)}
      </nav>
      <div className="sidebar-bottom">
        <button className={\`nav-item \${page === 'Boas-vindas' ? 'active' : ''}\`} onClick={() => navigate('Boas-vindas')}><Sparkles size={18}/><span>Primeiros passos</span></button>
        <button className={`nav-item ${page === 'Assistente BEAUTIQ' ? 'active assistant-nav' : 'assistant-nav'}`} onClick={() => navigate('Assistente BEAUTIQ')}><span className="mini-spark"><Sparkles size={16}/></span><span>Assistente BEAUTIQ</span><span className="online-dot"/></button>
        <button className={`nav-item ${page === 'Configurações' ? 'active' : ''}`} onClick={() => navigate('Configurações')}><Settings size={18}/><span>Configurações</span></button>
        <button className={`nav-item ${page === 'Minha assinatura' ? 'active' : ''}`} onClick={() => navigate('Minha assinatura')}><Crown size={18}/><span>Minha assinatura</span></button>
        <div className="profile-card"><div className="profile-avatar">LM</div><div className="profile-meta"><strong>Larissa Martins</strong><span>Proprietária</span></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Fechar menu"/>}
    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menu"><Menu size={20}/></button><div className="breadcrumb">Studio Lumière <ChevronRight size={14}/> <span>{page}</span></div></div>
        <div className="topbar-actions"><div className="today-label"><CalendarDays size={15}/> {new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }).format(new Date())}</div><button className="icon-button" aria-label="Ajuda"><CircleHelp size={18}/></button><button className="icon-button notification-button" aria-label="Notificações"><Bell size={18}/><i/></button><div className="top-avatar">LM</div></div>
      </header>
      <div className="page-content">
        {page === 'Dashboard' && <Dashboard onNavigate={navigate} onTheme={() => setShowThemes(true)} />}
        {page === 'Assistente BEAUTIQ' && <Assistant messages={messages} message={message} setMessage={setMessage} sendMessage={sendMessage}/>}
        {page === 'Configurações' && <SettingsPage theme={theme} onTheme={changeTheme} onOnboarding={() => setShowOnboarding(true)}/>}
        {page === 'Boas-vindas' && <Welcome onStart={() => setShowOnboarding(true)} onTheme={() => setShowThemes(true)}/>}
        {page !== 'Dashboard' && page !== 'Assistente BEAUTIQ' && page !== 'Configurações' && page !== 'Boas-vindas' && <ModulePage page={page} onNavigate={navigate}/>}
      </div>
      <footer className="app-footer"><span>© 2026 BEAUTIQ INTELIGENCE</span><span><i/> Ambiente demonstrativo · Seus dados reais ainda não estão conectados</span></footer>
    </main>
    {showThemes && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowThemes(false) }}><div className="theme-modal"><div className="modal-heading"><div><span className="eyebrow">PERSONALIZE SEU ESPAÇO</span><h2>Uma identidade com a sua essência.</h2><p>Escolha o visual que representa melhor o seu negócio.</p></div><button className="icon-button" onClick={() => setShowThemes(false)}><X size={18}/></button></div><ThemePicker selected={theme} onSelect={changeTheme}/><div className="modal-actions"><span>Você pode alterar esta escolha quando quiser.</span><button className="primary-button" onClick={() => setShowThemes(false)}>Aplicar identidade <Check size={16}/></button></div></div></div>}
    {showOnboarding && <Onboarding onClose={() => setShowOnboarding(false)} onTheme={changeTheme} theme={theme}/>}
  </div>
}

function Dashboard({ onNavigate, onTheme }: { onNavigate: (p: Page) => void; onTheme: () => void }) {
  return <div className="dashboard-page">
    <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> {new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(new Date()).toLocaleUpperCase('pt-BR')}</div><h1>Bom dia, Larissa <span>✨</span></h1><p>Veja o que está acontecendo no seu negócio hoje.</p></div><div className="welcome-actions"><button className="secondary-button" onClick={onTheme}><Palette size={16}/> Personalizar visual</button><button className="primary-button" onClick={() => onNavigate('Agenda')}><Plus size={17}/> Novo agendamento</button></div></section>
    <div className="demo-note"><Sparkles size={15}/><span><strong>Ambiente de demonstração</strong> · Os números e nomes exibidos são ilustrativos e não representam dados reais.</span></div>
    <section className="metrics-grid">
      <Metric icon={<DollarSign size={18}/>} label="Faturamento do dia" value="R$ 2.840,00" change="+12,8%" note="vs. dia anterior" positive/>
      <Metric icon={<CalendarCheck size={18}/>} label="Agendamentos hoje" value="12" change="3 próximos" note="na sua agenda" />
      <Metric icon={<Users size={18}/>} label="Total de clientes" value="248" change="+8 este mês" note="base demonstrativa" positive/>
      <Metric icon={<Wallet size={18}/>} label="Despesas registradas" value="R$ 680,00" change="4 lançamentos" note="neste mês"/>
    </section>
    <section className="result-banner"><div className="result-icon"><TrendingUp size={20}/></div><div className="result-copy"><span>RESULTADO FINANCEIRO ESTIMADO · HOJE</span><strong>R$ 2.160,00</strong><small>Faturamento menos despesas registradas no período demonstrativo.</small></div><div className="result-trend"><ArrowUpRight size={17}/> 8,4% <small>vs. semana passada</small></div></section>
    <div className="dashboard-columns">
      <section className="panel performance-panel"><div className="panel-heading"><div><h2>Desempenho do negócio</h2><p>Acompanhe a evolução do seu faturamento.</p></div><button className="select-button">Esta semana <ChevronDown size={14}/></button></div><div className="chart-legend"><span><i/> Faturamento</span><strong>R$ 22.700,00 <em><ArrowUpRight size={14}/> 14,2%</em></strong></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 12, right: 4, left: -20, bottom: 0 }}><defs><linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.22}/><stop offset="100%" stopColor="var(--accent)" stopOpacity={0.01}/></linearGradient></defs><CartesianGrid stroke="var(--line)" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }}/><Tooltip formatter={(v) => [`R$ ${Number(v).toLocaleString('pt-BR')}`, 'Faturamento']} contentStyle={{ borderRadius: 12, border: '1px solid var(--line)', background: 'var(--surface)', fontSize: 12 }}/><Area type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2.5} fill="url(#goldFill)" activeDot={{ r: 5, fill: 'var(--accent)', stroke: 'var(--surface)', strokeWidth: 3 }}/></AreaChart></ResponsiveContainer></div><div className="chart-foot"><span>Seg, 08 dez</span><span>Dom, 14 dez</span></div></section>
      <section className="panel appointments-panel"><div className="panel-heading"><div><h2>Próximos agendamentos</h2><p>Os compromissos do seu dia.</p></div><button className="text-action" onClick={() => onNavigate('Agenda')}>Ver agenda <ChevronRight size={14}/></button></div><div className="appointment-list">{appointments.map((a, i) => <div className="appointment-row" key={a.initials}><div className={`client-avatar ${a.color}`}>{a.initials}</div><div className="appointment-info"><strong>{a.name}</strong><span>{a.service}</span></div><div className="appointment-time"><strong>{a.time}</strong><span className={a.status === 'Confirmado' ? 'status-confirmed' : 'status-pending'}>{a.status}</span></div></div>)}</div><button className="full-width-link" onClick={() => onNavigate('Agenda')}>Acessar agenda completa <ArrowUpRight size={15}/></button></section>
    </div>
    <div className="dashboard-columns lower-columns">
      <section className="panel services-panel"><div className="panel-heading"><div><h2>Serviços mais realizados</h2><p>Popularidade no período demonstrativo.</p></div><button className="icon-button small" onClick={() => onNavigate('Serviços')}><Ellipsis size={18}/></button></div><div className="service-list">{services.map(s => <div className="service-row" key={s.name}><div className="service-top"><strong>{s.name}</strong><span>{s.count} atendimentos <b>{s.price}</b></span></div><div className="progress-track"><i className={s.color} style={{ width: `${s.share}%` }}/></div></div>)}</div></section>
      <section className="panel activity-panel"><div className="panel-heading"><div><h2>Resumo das atividades</h2><p>Movimentações recentes do negócio.</p></div><button className="icon-button small"><Ellipsis size={18}/></button></div><div className="activity-list"><ActivityItem icon={<CalendarCheck size={16}/>} title="4 novos agendamentos" desc="Adicionados à agenda de hoje" time="Há 18 min" tone="gold"/><ActivityItem icon={<UserRound size={16}/>} title="2 novos clientes" desc="Entraram para sua base" time="Há 1 hora" tone="rose"/><ActivityItem icon={<Wallet size={16}/>} title="Venda registrada" desc="Serviços · R$ 320,00" time="Há 2 horas" tone="green"/></div></section>
    </div>
    <section className="beautiq-promo"><div className="promo-orb"><Sparkles size={22}/></div><div><span>SUA PARCEIRA INTELIGENTE</span><h3>Já conversou com a BEAUTIQ hoje?</h3><p>Transforme informações em decisões e leve seu negócio mais longe.</p></div><button className="promo-button" onClick={() => onNavigate('Assistente BEAUTIQ')}>Conversar com a BEAUTIQ <ArrowUpRight size={16}/></button></section>
  </div>
}

function Metric({ icon, label, value, change, note, positive }: { icon: React.ReactNode; label: string; value: string; change: string; note: string; positive?: boolean }) {
  return <div className="metric-card"><div className="metric-top"><span className="metric-icon">{icon}</span><span className="metric-label">{label}</span><button className="metric-more"><MoreHorizontal size={17}/></button></div><strong className="metric-value">{value}</strong><div className="metric-bottom"><span className={positive ? 'metric-positive' : 'metric-neutral'}>{positive && <ArrowUpRight size={13}/>} {change}</span><span>{note}</span></div></div>
}
function ActivityItem({ icon, title, desc, time, tone }: { icon: React.ReactNode; title: string; desc: string; time: string; tone: string }) {
  return <div className="activity-row"><div className={`activity-icon ${tone}`}>{icon}</div><div className="activity-copy"><strong>{title}</strong><span>{desc}</span></div><time>{time}</time></div>
}
function ThemePicker({ selected, onSelect }: { selected: Theme; onSelect: (id: Theme) => void }) {
  return <div className="theme-grid">{themeOptions.map(t => <button key={t.id} className={`theme-choice ${selected === t.id ? 'chosen' : ''}`} onClick={() => onSelect(t.id)}><div className={`theme-preview preview-${t.id}`}><div className="preview-sidebar"/><div className="preview-main"><i/><i/><i/><b/></div><div className="preview-chip"/></div><div className="theme-choice-info"><div><strong>{t.title}</strong><span>{t.subtitle}</span></div>{selected === t.id && <span className="selected-check"><Check size={13}/></span>}</div></button>)}</div>
}
function Assistant({ messages, message, setMessage, sendMessage }: { messages: { from: 'beautiq' | 'user'; text: string }[]; message: string; setMessage: (s: string) => void; sendMessage: () => void }) {
  return <div className="assistant-page"><div className="assistant-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> SUA INTELIGÊNCIA DE NEGÓCIO</div><h1>Assistente <span>BEAUTIQ</span></h1><p>Uma nova forma de cuidar da gestão do seu negócio.</p></div><div className="assistant-status"><i/> Interface de demonstração</div></div><div className="assistant-layout"><aside className="conversation-sidebar"><button className="primary-button new-chat"><Plus size={16}/> Nova conversa</button><span className="conversation-label">RECENTES</span><button className="conversation-item active"><MessageCircle size={16}/> Planejamento do meu negócio</button><button className="conversation-item"><MessageCircle size={16}/> Ideias para atrair clientes</button><button className="conversation-item"><MessageCircle size={16}/> Análise de serviços</button><div className="conversation-tip"><Sparkles size={16}/><strong>Seu negócio, com mais clareza.</strong><span>Converse com a BEAUTIQ sobre gestão, agenda, clientes e crescimento.</span></div></aside><section className="chat-panel"><div className="chat-top"><div className="beautiq-avatar"><Sparkles size={21}/><i/></div><div><strong>BEAUTIQ</strong><span><i/> Assistente de gestão para beleza</span></div><button className="icon-button"><MoreHorizontal size={19}/></button></div><div className="chat-body"><div className="chat-date">HOJE</div>{messages.map((m, i) => <div key={i} className={`message-row ${m.from === 'user' ? 'user-message' : ''}`}>{m.from === 'beautiq' && <div className="message-avatar"><Sparkles size={14}/></div>}<div className="message-bubble">{m.text}</div></div>)}{messages.length === 1 && <div className="suggestion-area"><span>POR ONDE COMEÇAMOS?</span><div className="suggestion-chips">{['Como organizar minha agenda?', 'Quero melhorar meu faturamento', 'Quais serviços devo destacar?'].map(s => <button key={s} onClick={() => setMessage(s)}>{s}<ArrowUpRight size={13}/></button>)}</div></div>}</div><div className="chat-compose"><div className="compose-box"><input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Escreva sua mensagem para a BEAUTIQ..." /><div className="compose-actions"><span><Sparkles size={13}/> Especialista em negócios de beleza</span><div><button className="icon-button mic-button" aria-label="Microfone (em breve)"><Mic size={17}/></button><button className="send-button" onClick={sendMessage} aria-label="Enviar mensagem"><Send size={16}/></button></div></div></div><p>Esta é uma prévia visual. As respostas inteligentes e a integração de voz serão ativadas em uma próxima etapa.</p></div></section></div></div>
}
function SettingsPage({ theme, onTheme, onOnboarding }: { theme: Theme; onTheme: (t: Theme) => void; onOnboarding: () => void }) {
  return <div className="generic-page"><div className="eyebrow"><span className="eyebrow-line"/> PREFERÊNCIAS</div><h1>Configurações</h1><p className="page-intro">Gerencie a identidade e as informações do seu espaço de trabalho.</p><section className="panel settings-panel"><div className="settings-title"><div className="settings-symbol"><BriefcaseBusiness size={19}/></div><div><h2>Identidade do negócio</h2><p>Informações que representam seu estabelecimento.</p></div><button className="secondary-button" onClick={onOnboarding}>Editar informações</button></div><div className="business-fields"><div><span>Nome comercial</span><strong>Studio Lumière</strong></div><div><span>Responsável</span><strong>Larissa Martins</strong></div><div><span>Tipo de negócio</span><strong>Salão de beleza</strong></div><div><span>Profissionais</span><strong>4 integrantes</strong></div></div></section><section className="panel settings-panel"><div className="settings-title"><div className="settings-symbol"><Palette size={19}/></div><div><h2>Identidade visual</h2><p>Escolha a aparência do seu ambiente.</p></div></div><ThemePicker selected={theme} onSelect={onTheme}/></section><section className="panel settings-panel"><div className="settings-title"><div className="settings-symbol"><SlidersHorizontal size={19}/></div><div><h2>Preferências do ambiente</h2><p>Mais opções de personalização estarão disponíveis em breve.</p></div></div><div className="coming-row"><span>Logotipo do estabelecimento</span><span className="coming-soon">Disponível em próxima etapa</span></div><div className="coming-row"><span>Horários e dias de funcionamento</span><span className="coming-soon">Disponível em próxima etapa</span></div></section></div>
}
function ModulePage({ page, onNavigate }: { page: Page; onNavigate: (p: Page) => void }) {
  const descriptions: Record<string, string> = { Agenda: 'Organize seus horários e acompanhe os próximos atendimentos.', Clientes: 'Construa relacionamentos e acompanhe a jornada de cada cliente.', Serviços: 'Apresente seu portfólio e organize seus serviços.', Vendas: 'Acompanhe as vendas e os recebimentos do seu negócio.', Financeiro: 'Tenha uma visão clara das entradas e saídas financeiras.', Despesas: 'Registre e acompanhe os custos da operação.', Equipe: 'Conheça e gerencie os profissionais do seu negócio.', Relatórios: 'Transforme seus números em decisões mais inteligentes.', Tarefas: 'Organize as atividades e os lembretes da rotina.', Marketing: 'Planeje ações para fortalecer sua marca e atrair clientes.', 'Minha assinatura': 'Acompanhe as informações do seu plano BEAUTIQ.' }
  const rows: Record<string, string[]> = {
    Agenda: ['09:30 · Mariana Costa · Escova + hidratação', '10:45 · Ana Luiza · Manicure em gel', '13:00 · Bruna Ferreira · Design de sobrancelhas', '14:30 · Camila Rocha · Corte + finalização'],
    Clientes: ['Mariana Costa · Última visita: 02 dez', 'Ana Luiza · Última visita: 04 dez', 'Bruna Ferreira · Última visita: 05 dez', 'Camila Rocha · Última visita: 06 dez'],
    Serviços: ['Escova · R$ 85,00 · 42 atendimentos', 'Manicure em gel · R$ 120,00 · 31 atendimentos', 'Design de sobrancelhas · R$ 65,00 · 24 atendimentos', 'Corte feminino · R$ 110,00 · 18 atendimentos'],
    Vendas: ['Venda #0018 · R$ 320,00 · Hoje', 'Venda #0017 · R$ 185,00 · Hoje', 'Venda #0016 · R$ 240,00 · Ontem'],
    Financeiro: ['Receitas demonstrativas · R$ 8.450,00', 'Despesas demonstrativas · R$ 2.180,00', 'Resultado estimado · R$ 6.270,00'],
    Despesas: ['Produtos e materiais · R$ 680,00', 'Aluguel · R$ 1.200,00', 'Energia e água · R$ 300,00'],
    Equipe: ['Larissa Martins · Proprietária', 'Júlia Almeida · Cabeleireira', 'Paula Nunes · Nail designer', 'Sofia Reis · Esteticista'],
    Relatórios: ['Desempenho de faturamento · Últimos 7 dias', 'Serviços mais realizados · Este mês', 'Retenção de clientes · Visão geral'],
    Tarefas: ['Revisar estoque de produtos', 'Confirmar agenda de amanhã', 'Preparar campanha de fim de ano'],
    Marketing: ['Campanha de fim de ano · Rascunho', 'Clientes inativos · Segmento sugerido', 'Destaque da semana · Escova'],
    'Minha assinatura': ['Plano Profissional · Ambiente demonstrativo', 'Recursos e limites serão configurados futuramente', 'Nenhuma cobrança ou pagamento está habilitado']
  }
  const icons: Record<string, React.ReactNode> = { Agenda: <CalendarDays/>, Clientes: <Users/>, Serviços: <Scissors/>, Vendas: <ShoppingBag/>, Financeiro: <Wallet/>, Despesas: <CreditCard/>, Equipe: <BriefcaseBusiness/>, Relatórios: <FileChartColumn/>, Tarefas: <ClipboardList/>, Marketing: <Megaphone/>, 'Minha assinatura': <Crown/> }
  return <div className="generic-page"><div className="module-title-row"><div><div className="eyebrow"><span className="eyebrow-line"/> GESTÃO DO NEGÓCIO</div><h1>{page}</h1><p className="page-intro">{descriptions[page]}</p></div><button className="primary-button" onClick={() => page === 'Agenda' ? onNavigate('Agenda') : undefined}><Plus size={16}/> {page === 'Agenda' ? 'Novo agendamento' : 'Novo registro'}</button></div><div className="module-placeholder panel"><div className="module-icon">{icons[page]}</div><h2>Seu espaço de {page.toLowerCase()}</h2><p>Esta é uma prévia da estrutura do módulo. Os dados abaixo são ilustrativos; os recursos operacionais serão conectados nas próximas etapas.</p><div className="demo-note"><Sparkles size={15}/><span><strong>Conteúdo demonstrativo</strong> · Nenhum registro real foi criado.</span></div><div className="module-list">{(rows[page] || []).map((r, i) => <div key={r} className="module-list-row"><span className="module-row-number">{String(i + 1).padStart(2, '0')}</span><strong>{r}</strong><span className="preview-tag">Prévia</span></div>)}</div><button className="secondary-button" onClick={() => onNavigate('Dashboard')}>Voltar ao painel <ChevronRight size={15}/></button></div></div>
}
function Welcome({ onStart, onTheme }: { onStart: () => void; onTheme: () => void }) {
  return <div className="welcome-screen"><div className="welcome-art"><div className="welcome-glow"/><div className="welcome-logo"><Brand/></div><div className="welcome-ring ring-one"/><div className="welcome-ring ring-two"/><div className="welcome-star star-one">✧</div><div className="welcome-star star-two">✦</div><div className="welcome-center"><Sparkles size={34}/><span>BEAUTIQ</span><small>BELEZA COM INTELIGÊNCIA</small></div></div><div className="welcome-copy"><div className="eyebrow"><span className="eyebrow-line"/> UM NOVO CAPÍTULO COMEÇA AQUI</div><h1>Seu talento merece<br/><em>uma gestão brilhante.</em></h1><p>Conheça a BEAUTIQ INTELIGENCE: sua plataforma para organizar, acompanhar e desenvolver seu negócio de beleza com mais clareza e inteligência.</p><div className="welcome-points"><span><Check size={15}/> Sua rotina em um só lugar</span><span><Check size={15}/> Decisões com mais confiança</span><span><Check size={15}/> Uma assistente ao seu lado</span></div><div className="welcome-buttons"><button className="primary-button" onClick={onStart}>Começar configuração <ArrowUpRight size={16}/></button><button className="secondary-button" onClick={onTheme}><Palette size={16}/> Explorar identidades</button></div><small>Uma experiência pensada para quem transforma beleza em negócio.</small></div></div>
}
function Onboarding({ onClose, onTheme, theme }: { onClose: () => void; onTheme: (t: Theme) => void; theme: Theme }) {
  const [step, setStep] = useState(1)
  const [business, setBusiness] = useState('')
  const [kind, setKind] = useState('Salão de beleza')
  const [owner, setOwner] = useState('')
  const [team, setTeam] = useState('1')
  const [days, setDays] = useState('Segunda a sábado')
  const [hours, setHours] = useState('09:00 às 19:00')
  const [servicesOffered, setServicesOffered] = useState('')
  const [logoName, setLogoName] = useState('')
  const steps = ['NEGÓCIO', 'ROTINA', 'IDENTIDADE', 'REVISÃO']
  return <div className="modal-backdrop onboarding-backdrop"><div className="onboarding-modal"><div className="onboarding-top"><Brand compact/><button className="icon-button" onClick={onClose} aria-label="Fechar configuração"><X size={18}/></button></div><div className="step-indicator">{steps.map((label, index) => <span key={label} className={step >= index + 1 ? 'step-active' : ''}/>)}<small>ETAPA {step} DE 4 · {steps[step - 1]}</small></div>
    {step === 1 ? <div className="onboarding-content"><div className="eyebrow"><span className="eyebrow-line"/> SOBRE O SEU NEGÓCIO</div><h2>Vamos conhecer<br/>seu espaço.</h2><p>Conte o essencial para preparar a experiência da sua empresa.</p><label>Nome do estabelecimento<input value={business} onChange={e => setBusiness(e.target.value)} placeholder="Ex.: Studio Lumière"/></label><div className="form-two"><label>Tipo de negócio<select value={kind} onChange={e => setKind(e.target.value)}><option>Salão de beleza</option><option>Barbearia</option><option>Clínica de estética</option><option>Studio de unhas</option><option>Design de sobrancelhas</option><option>Lash designer</option><option>Maquiagem</option><option>Depilação</option><option>Profissional autônomo</option><option>Outro</option></select></label><label>Nome do proprietário<input value={owner} onChange={e => setOwner(e.target.value)} placeholder="Seu nome"/></label></div><label>Quantidade de profissionais<input type="number" min="1" value={team} onChange={e => setTeam(e.target.value)} placeholder="Ex.: 4"/></label><div className="onboarding-actions"><span>Prévia local · não enviada a um servidor.</span><button className="primary-button" onClick={() => setStep(2)}>Continuar <ChevronRight size={16}/></button></div></div>
    : step === 2 ? <div className="onboarding-content"><div className="eyebrow"><span className="eyebrow-line"/> FUNCIONAMENTO E SERVIÇOS</div><h2>Como funciona<br/>sua rotina?</h2><p>Estas informações serão usadas para configurar sua agenda em uma próxima etapa.</p><label>Dias de funcionamento<input value={days} onChange={e => setDays(e.target.value)} placeholder="Ex.: segunda a sábado"/></label><label>Horário de funcionamento<input value={hours} onChange={e => setHours(e.target.value)} placeholder="Ex.: 09:00 às 19:00"/></label><label>Serviços oferecidos<textarea value={servicesOffered} onChange={e => setServicesOffered(e.target.value)} placeholder="Ex.: corte, escova, manicure, limpeza de pele..." rows={3}/></label><label>Logotipo do estabelecimento<input type="file" accept="image/*" onChange={e => setLogoName(e.target.files?.[0]?.name || '')}/></label>{logoName && <p className="logo-file-note">Arquivo selecionado: {logoName} · prévia local, sem envio.</p>}<div className="onboarding-actions"><button className="text-action" onClick={() => setStep(1)}><ChevronLeft size={15}/> Voltar</button><button className="primary-button" onClick={() => setStep(3)}>Continuar <ChevronRight size={16}/></button></div></div>
    : step === 3 ? <div className="onboarding-content"><div className="eyebrow"><span className="eyebrow-line"/> IDENTIDADE VISUAL</div><h2>Vista seu negócio<br/>com a sua essência.</h2><p>Compare os quatro modelos e escolha o que representa melhor sua marca. Você poderá mudar depois.</p><ThemePicker selected={theme} onSelect={onTheme}/><div className="onboarding-actions"><button className="text-action" onClick={() => setStep(2)}><ChevronLeft size={15}/> Voltar</button><button className="primary-button" onClick={() => setStep(4)}>Revisar configuração <ChevronRight size={16}/></button></div></div>
    : <div className="onboarding-content onboarding-finish"><div className="finish-icon"><Sparkles size={28}/></div><div className="eyebrow"><span className="eyebrow-line"/> REVISÃO DA CONFIGURAÇÃO</div><h2>Seu espaço está<br/>quase pronto.</h2><p>Esta é uma prévia visual. Nada será cadastrado em servidor nesta etapa.</p><div className="finish-summary"><span>Estabelecimento<strong>{business || 'Não informado'}</strong></span><span>Tipo de negócio<strong>{kind}</strong></span><span>Responsável<strong>{owner || 'Não informado'}</strong></span><span>Profissionais<strong>{team || 'Não informado'}</strong></span><span>Funcionamento<strong>{days} · {hours}</strong></span><span>Serviços<strong>{servicesOffered || 'Não informado'}</strong></span><span>Logotipo<strong>{logoName || 'Não selecionado'}</strong></span><span>Identidade<strong>{themeOptions.find(t => t.id === theme)?.title}</strong></span></div><div className="onboarding-actions"><button className="text-action" onClick={() => setStep(3)}><ChevronLeft size={15}/> Voltar</button><button className="primary-button" onClick={onClose}>Concluir prévia <ArrowUpRight size={16}/></button></div></div>}
  </div></div>
}
export default App
