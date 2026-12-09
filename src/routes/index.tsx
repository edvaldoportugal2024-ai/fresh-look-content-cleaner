import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Camera, History, Globe, Clapperboard, Sparkles, Megaphone, Check, MessageCircle,
  Mail, MapPin, Star, ArrowRight, Menu, X,
} from "lucide-react";
import logo from "@/assets/logo-novaimagem-3d.png.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import food from "@/assets/food.jpg.asset.json";
import cafe from "@/assets/cafe.jpg.asset.json";
import barber from "@/assets/barber.jpg.asset.json";
import backdrop from "@/assets/fundo-tecnologico-laranja.png.asset.json";
import servicoComida from "@/assets/servico-comida.jpg.asset.json";
import servicoRestauro from "@/assets/servico-restauro.jpg.asset.json";
import servicoSites from "@/assets/servico-sites.jpg.asset.json";
import servicoVideo from "@/assets/servico-video.jpg.asset.json";
import servicoIa from "@/assets/servico-ia.jpg.asset.json";
import servicoDivulgacao from "@/assets/servico-divulgacao.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Novaimagem Studio — Fotografia, Sites e IA no Algarve" },
      { name: "description", content: "Melhoria de fotos, restauro, sites, vídeo e divulgação para cafés, restaurantes e negócios locais em Almancil e no Algarve." },
      { property: "og:title", content: "Novaimagem Studio — Damos uma nova imagem ao teu negócio" },
      { property: "og:description", content: "Fotografia, restauro, sites e divulgação para negócios locais no Algarve." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "351963401931";
const PHONE_LABEL = "+351 963 401 931";
const EMAIL = "novaimagemsuport@gmail.com";
const wa = (text = "Olá! Gostaria de pedir um orçamento.") =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

const services = [
  { icon: Camera, img: servicoComida.url, title: "Fotos de comida e bebidas", text: "Pratos, bolos e cafés com mais cor e brilho — prontos para o menu e para o Google." },
  { icon: History, img: servicoRestauro.url, title: "Restauro de fotos antigas", text: "Fotos desbotadas, riscadas ou danificadas recuperam cor e nitidez, prontas a imprimir." },
  { icon: Globe, img: servicoSites.url, title: "Sites novos ou reformulados", text: "Criamos do zero ou renovamos o teu site, feito para telemóvel e com contactos sempre visíveis." },
  { icon: Clapperboard, img: servicoVideo.url, title: "Edição de vídeo", text: "Cortes, legendas, música e capa para vídeos curtos de redes sociais." },
  { icon: Sparkles, img: servicoIa.url, title: "Atualização com IA", text: "Fotos melhoradas, novos fundos e variações criadas a partir das tuas imagens." },
  { icon: Megaphone, img: servicoDivulgacao.url, title: "Divulgação online", text: "Publicações e anúncios simples para atrair clientes da tua zona." },
];

const work = [
  { img: cafe.url, tag: "Café", title: "Manhãs mais cheias", text: "Café e bolos com vontade de provar, menu digital e contacto num toque." },
  { img: food.url, tag: "Restaurante", title: "Mesas a encher", text: "Pratos em destaque, menu sempre atualizado e reservas pelo WhatsApp." },
  { img: barber.url, tag: "Barbearia / Salão", title: "Agenda organizada", text: "Trabalho em primeiro plano, preços claros e marcações diretas." },
];

const audiences = ["Cafés", "Restaurantes", "Barbearias e salões", "Pastelarias", "Lojas locais", "Famílias e memórias"];

const plans = [
  { name: "Essencial", price: "desde €90", note: "por conjunto de fotos", desc: "Para começar com uma imagem mais forte.",
    items: ["Até 15 fotos melhoradas", "Ajustes de cor e brilho", "Site simples novo ou reformulado", "Entrega rápida"] },
  { name: "Profissional", price: "desde €590", note: "pagamento único", featured: true, desc: "Fotos, site e divulgação — a imagem completa.",
    items: ["Tudo do Essencial", "Site até 3 páginas", "Menu ou serviços detalhados", "Formulário de orçamento", "1 mês de divulgação online"] },
  { name: "Premium", price: "Sob consulta", note: "plano mensal", desc: "Presença sempre ativa, mês após mês.",
    items: ["Tudo do Profissional", "Edições de vídeo", "Conteúdo com IA", "Gestão mensal da divulgação", "Apoio prioritário"] },
];

const steps = [
  { t: "Conversa grátis", d: "Contas-nos o teu negócio e o que queres mudar." },
  { t: "Proposta e exemplo", d: "Recebes um preço claro e uma primeira ideia visual." },
  { t: "Criação", d: "Melhoramos, restauramos ou criamos — e revemos contigo." },
  { t: "Publicação", d: "Publicamos e deixamos tudo pronto para receber clientes." },
];

const faqs = [
  { q: "Quanto tempo demora?", a: "Fotos melhoradas ficam prontas em poucos dias. Um site completo leva normalmente 1 a 3 semanas, conforme o tamanho." },
  { q: "Preciso de já ter site?", a: "Não. Se não tens, criamos do zero. Se já tens, reformulamos e melhoramos o que existe." },
  { q: "Como funciona o restauro de fotos antigas?", a: "Envias a foto (digitalizada ou fotografada), nós recuperamos cor, nitidez e atenuamos riscos, e entregamos pronta a imprimir." },
  { q: "Fazem divulgação?", a: "Sim. Preparamos publicações e anúncios simples para chegares a clientes da tua zona." },
  { q: "Posso pagar em prestações?", a: "Sim, nos pacotes maiores podemos dividir o pagamento. Fala connosco e combinamos." },
];

const testimonials = [
  { q: "O site ficou simples e bonito. Agora os clientes veem o menu antes de entrar.", a: "Dono de café" },
  { q: "As fotos dos pratos ficaram com outra vida. Dá mesmo vontade de provar.", a: "Dona de restaurante" },
  { q: "A foto antiga da família voltou a ter cor. Foi muito emocionante.", a: "Cliente de restauro, Almancil" },
];

const nav = [["Serviços", "#servicos"], ["Exemplos", "#exemplos"], ["Pacotes", "#pacotes"], ["Sobre", "#sobre"], ["Contacto", "#contacto"]];

function Eyebrow({ children }: { children: string }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{children}</p>;
}
function H2({ children }: { children: string }) {
  return <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">{children}</h2>;
}

function BeforeAfter() {
  const [v, setV] = useState(50);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-glow select-none">
      <img src={food.url} alt="Depois: prato com cor e brilho" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
        <img src={food.url} alt="Antes: foto escura e sem cor" loading="lazy" className="h-full w-full object-cover" style={{ filter: "grayscale(0.7) brightness(0.6) contrast(0.85)" }} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-card" style={{ left: `${v}%` }} />
      <span className="absolute left-4 top-4 rounded-full bg-secondary/80 px-3 py-1 text-xs font-semibold text-secondary-foreground">Antes</span>
      <span className="absolute right-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-primary-foreground">Depois</span>
      <input aria-label="Comparar antes e depois" type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ nome: "", negocio: "Café", tel: "", msg: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(wa(`Olá! Sou ${form.nome} (${form.negocio}). Tel: ${form.tel}.\n${form.msg}`), "_blank");
  };
  const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition";

  return (
    <div className="site-shell min-h-screen font-sans text-foreground">
      <div className="site-backdrop" aria-hidden="true">
        <img src={backdrop.url} alt="" />
      </div>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-navigation">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
          <a href="#topo" className="block overflow-hidden rounded-xl">
            <img src={logo.url} alt="Novaimagem Studio" className="h-9 w-auto md:h-10" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="text-muted-foreground hover:text-foreground">{l}</a>)}
            <a href={wa()} target="_blank" rel="noreferrer" className={`${btn} bg-brand py-2.5 text-primary-foreground shadow-glow`}>Pedir orçamento</a>
          </nav>
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="flex flex-col gap-4 border-t border-border px-5 py-5 md:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          </nav>
        )}
      </header>

      <main id="topo">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">
              <MapPin className="h-3.5 w-3.5" /> Almancil, Algarve · Resposta em 24h
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Damos uma <span className="bg-brand bg-clip-text text-transparent">nova imagem</span> ao teu negócio.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Fotografia, restauro, sites e inteligência artificial para cafés, restaurantes e negócios locais — para seres encontrado e escolhido.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={wa()} target="_blank" rel="noreferrer" className={`${btn} bg-brand text-primary-foreground shadow-glow hover:opacity-90`}>
                <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
              </a>
              <a href="#pacotes" className={`${btn} border border-border bg-card hover:bg-muted`}>Ver pacotes <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
          <div className="relative">
            <img src={hero.url} alt="Estúdio de fotografia e edição" fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-glow" />
            <div className="absolute -bottom-5 -left-3 rounded-xl border border-border bg-card px-3.5 py-2.5 shadow-lg md:-left-6">
              <p className="font-display text-sm font-semibold leading-tight">Fotógrafo/ Laboratorista/ Design</p>
              <p className="mt-0.5 text-xs leading-tight text-muted-foreground">Atendo no Algarve e online em todo Portugal</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="servicos" className="bg-muted/60 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>O que fazemos</Eyebrow>
            <H2>Tudo o que o teu negócio precisa para ser encontrado.</H2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ icon: Icon, title, text, img }) => (
                <div key={title} className="group overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-glow">
                  <div className="relative">
                    <img src={img} alt={title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                    <div className="absolute -bottom-5 left-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-primary-foreground ring-4 ring-card"><Icon className="h-5 w-5" /></div>
                  </div>
                  <div className="p-6 pt-8">
                    <h3 className="font-display text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              <span className="mr-2 self-center text-sm font-medium">Ideal Para:</span>
              {audiences.map((a) => <span key={a} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm">{a}</span>)}
            </div>
          </div>
        </section>

        {/* Before/After */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <BeforeAfter />
          <div>
            <Eyebrow>Antes / Depois</Eyebrow>
            <h2 className="font-display text-3xl font-bold tracking-wide md:text-5xl">A diferença não é só estética. É negócio.</h2>
            <p className="mt-5 text-muted-foreground">Arrasta a imagem e vê o que muda quando a tua foto trabalha a teu favor.</p>
            <ul className="mt-6 space-y-3">
              {["Mais cor, brilho e nitidez", "Pronta para menu, Google e redes sociais", "Aspeto apetitoso e real"].map((i) => (
                <li key={i} className="flex items-center gap-3"><Check className="h-5 w-5 text-primary" /> {i}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work */}
        <section id="exemplos" className="bg-secondary py-20 text-secondary-foreground md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>Exemplos</Eyebrow>
            <H2>A primeira impressão é a que fica.</H2>
            <p className="mt-4 text-secondary-foreground/70">Imagens de exemplo — o teu negócio pode ficar assim.</p>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {work.map((w) => (
                <article key={w.title} className="overflow-hidden rounded-3xl bg-secondary-foreground/5">
                  <img src={w.img} alt={w.tag} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <div className="p-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">{w.tag}</span>
                    <h3 className="mt-2 font-display text-xl font-semibold">{w.title}</h3>
                    <p className="mt-2 text-sm text-secondary-foreground/70">{w.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Plans */}
        <section id="pacotes" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="text-center">
            <Eyebrow>Pacotes</Eyebrow>
            <H2>Escolhe o ponto de partida.</H2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Preços transparentes. A proposta final é feita à medida do teu negócio.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`relative flex flex-col rounded-3xl border p-8 ${p.featured ? "border-primary bg-card shadow-glow md:-translate-y-3" : "border-border bg-card"}`}>
                {p.featured && <span className="absolute -top-3 left-8 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-primary-foreground">Mais escolhido</span>}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <p className="mt-6 font-display text-4xl font-extrabold">{p.price}</p>
                <p className="text-sm text-muted-foreground">{p.note}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.items.map((i) => <li key={i} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-primary" />{i}</li>)}
                </ul>
                <a href={wa(`Olá! Tenho interesse no pacote ${p.name}.`)} target="_blank" rel="noreferrer"
                  className={`${btn} mt-8 ${p.featured ? "bg-brand text-primary-foreground" : "border border-border hover:bg-muted"}`}>Falar no WhatsApp</a>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="bg-muted/60 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>Como funciona</Eyebrow>
            <H2>Simples, sem termos técnicos.</H2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <div key={s.t} className="rounded-3xl bg-card p-7">
                  <span className="font-display text-4xl font-extrabold text-primary/30">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About + testimonials */}
        <section id="sobre" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
            <div className="rounded-3xl bg-brand p-10 text-primary-foreground">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-foreground/20 font-display text-3xl font-bold">ES</div>
              <h3 className="mt-6 font-display text-3xl font-bold">Ed Santos</h3>
              <p className="mt-1 opacity-90">Fotógrafo e laboratorista fotográfico</p>
              <p className="mt-1 text-sm opacity-80">Almancil, Algarve · Portugal</p>
              <a href={wa("Olá Ed!")} target="_blank" rel="noreferrer" className={`${btn} mt-8 bg-card text-foreground`}>Falar com o Ed</a>
            </div>
            <div>
              <Eyebrow>Quem sou eu</Eyebrow>
              <H2>A imagem real do teu negócio, tratada com cuidado.</H2>
              <p className="mt-5 text-muted-foreground">Sou brasileiro e vivo em Almancil desde junho de 2024. Fotografo, melhoro, restauro e atualizo — seja o prato do teu restaurante, uma memória antiga da família ou o site do teu café. O objetivo é sempre mostrar o melhor do que já tens, com verdade e carinho.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {testimonials.map((t) => (
                  <figure key={t.a} className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex gap-0.5 text-primary">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                    <blockquote className="mt-3 text-sm">“{t.q}”</blockquote>
                    <figcaption className="mt-3 text-xs font-semibold text-muted-foreground">{t.a}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-5 pb-20 md:pb-28">
          <div className="text-center"><Eyebrow>Perguntas frequentes</Eyebrow><H2>Antes de perguntares, a resposta.</H2></div>
          <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-card">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {f.q}<span className="text-2xl text-primary transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contacto" className="bg-secondary py-20 text-secondary-foreground md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
            <div>
              <Eyebrow>Contacto</Eyebrow>
              <H2>Vamos dar uma nova imagem ao teu negócio?</H2>
              <p className="mt-5 text-secondary-foreground/70">Respondemos em 24h, sem compromisso e com uma primeira ideia clara.</p>
              <div className="mt-8 space-y-4">
                <a href={wa()} target="_blank" rel="noreferrer" className="flex items-center gap-4"><MessageCircle className="h-6 w-6 text-primary" />{PHONE_LABEL}</a>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-4"><Mail className="h-6 w-6 text-primary" />{EMAIL}</a>
                <p className="flex items-center gap-4"><MapPin className="h-6 w-6 text-primary" />Almancil, Algarve · online para todo Portugal</p>
              </div>
            </div>
            <form onSubmit={submit} className="space-y-4 rounded-3xl bg-card p-8 text-card-foreground">
              <h3 className="font-display text-2xl font-bold">Pedir orçamento grátis</h3>
              {([["nome", "Nome", "O teu nome"], ["tel", "Telemóvel / WhatsApp", "963 401 931"]] as const).map(([k, l, ph]) => (
                <label key={k} className="block text-sm font-medium">{l}
                  <input required value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} placeholder={ph}
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" />
                </label>
              ))}
              <label className="block text-sm font-medium">Tipo de negócio
                <select value={form.negocio} onChange={(e) => setForm({ ...form, negocio: e.target.value })} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3">
                  {[...audiences, "Outro"].map((a) => <option key={a}>{a}</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium">Mensagem
                <textarea required rows={4} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} placeholder="Ex.: Quero melhorar as fotos do menu do meu café."
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:border-primary" />
              </label>
              <button type="submit" className={`${btn} w-full bg-brand text-primary-foreground shadow-glow`}>Enviar pelo WhatsApp <ArrowRight className="h-4 w-4" /></button>
              <p className="text-xs text-muted-foreground">O pedido segue pelo teu WhatsApp — o site não guarda dados.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-navigation py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground md:flex-row">
          <span className="block overflow-hidden rounded-xl">
            <img src={logo.url} alt="Novaimagem Studio" loading="lazy" className="h-9 w-auto" />
          </span>
          <p>© 2026 Novaimagem Studio · Almancil, Algarve, Portugal</p>
        </div>
      </footer>
    </div>
  );
}
