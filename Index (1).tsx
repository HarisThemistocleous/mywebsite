import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calculator, FileText, TrendingUp, Lightbulb, Star, ArrowRight, CheckCircle2, Users, ShieldCheck, Clock, MousePointerClick } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import heroVideo from "@/assets/hero-video.mp4";

const services = [
  { icon: Calculator, title: "Accounting & Bookkeeping", desc: "Clean, accurate books so you always know where your money stands." },
  { icon: FileText, title: "Tax Planning & Compliance", desc: "Smart strategies to keep more of what you earn — no surprises at tax time." },
  { icon: TrendingUp, title: "Financial Advisory", desc: "Clear guidance for businesses and individuals to make confident financial decisions." },
  { icon: Lightbulb, title: "Startup & Formation", desc: "From company formation in Cyprus to your first hire — we've got your back." },
];

const testimonials = [
  { name: "Nikolaos K.", role: "Startup Founder", text: "HMT made setting up my company in Cyprus completely stress-free. They handled everything from formation to bank accounts!", rating: 5 },
  { name: "Anastasia V.", role: "Freelance Consultant", text: "Finally, advisors who actually explain things clearly. No jargon, just honest guidance I can act on.", rating: 5 },
  { name: "Dmitry P.", role: "E-commerce Entrepreneur", text: "They helped me structure my business tax-efficiently and even assisted with my property investments. Highly recommend!", rating: 5 },
];

const stats = [
  { value: "50+", label: "Clients served" },
  { value: "24h", label: "Average response time" },
];

const trustPoints = [
  "No hidden fees — ever",
  "Same-day responses",
  "Cloud-based & paperless",
  "Tailored for your generation",
];

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

const Index = () => (
  <>
    {/* Hero */}
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/30" />
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative section-padding !pb-8 sm:!pb-12">
        <div className="container-narrow grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                Trusted by 50+ businesses
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-secondary/10 text-secondary border border-secondary/20">
                <ShieldCheck className="w-3.5 h-3.5" /> Certified advisors
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight mb-6">
              Your finances,{" "}
              <span className="text-gradient">simplified.</span>
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-foreground mb-6">
              We handle the numbers — you focus on growing.
            </p>

            {/* Trust points */}
            <div className="grid grid-cols-2 gap-2 mb-8">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              <Link to="/contact" className="relative group">
                <Button size="lg" className="text-base px-8 shadow-lg shadow-primary/25">Book a Free Consultation</Button>
                <motion.div
                  animate={{ x: [0, 4, 0], y: [0, 2, 0] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  className="absolute -right-6 -bottom-3"
                >
                  <MousePointerClick className="w-5 h-5 text-primary" />
                </motion.div>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="text-base px-8 gap-2">Explore Services <ArrowRight className="w-4 h-4" /></Button>
              </Link>
            </div>

            <p className="text-xs text-muted-foreground">Free 30-min call · No obligation · No jargon</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
              <video
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>


          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative border-t border-b bg-card/60 backdrop-blur-sm">
        <div className="container-narrow px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 gap-6 lg:gap-8 max-w-md mx-auto">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                className="text-center"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-gradient">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Services preview */}
    <section className="section-padding section-alt">
      <div className="container-narrow">
        <SectionHeading tag="What we do" title="Services that actually make sense" description="No confusing jargon. Just clear, practical support for your finances." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card rounded-xl p-6 card-elevated group"
            >
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mb-4 transition-colors group-hover:bg-primary/10">
                <s.icon className="w-5 h-5 text-accent-foreground transition-colors group-hover:text-primary" />
              </div>
              <h3 className="font-heading font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/services">
            <Button variant="outline" className="gap-2">View all services <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        </div>
      </div>
    </section>

    {/* Why HMT mini section */}
    <section className="section-padding">
      <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground mb-4">Why choose HMT</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for the way you work</h2>
          <p className="text-muted-foreground text-lg mb-6">We're not your typical grey-suited accountants. We're a modern, digital-first practice built for freelancers, founders, and ambitious small businesses.</p>
          <div className="space-y-4">
            {[
              { icon: Clock, text: "Same-day responses — no waiting around" },
              { icon: Users, text: "Advice tailored for younger entrepreneurs" },
              { icon: ShieldCheck, text: "Transparent pricing with no hidden fees" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
          <Link to="/why-hmt" className="inline-block mt-6">
            <Button variant="outline" className="gap-2">Learn more <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { number: "100%", label: "Digital & paperless", icon: "💻" },
            
            { number: "30min", label: "Free initial consultation", icon: "☕" },
            { number: "1 day", label: "Onboarding time", icon: "🚀" },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-card rounded-xl p-5 card-elevated text-center"
            >
              <div className="text-2xl mb-2">{card.icon}</div>
              <p className="text-xl font-bold text-foreground">{card.number}</p>
              <p className="text-xs text-muted-foreground mt-1">{card.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding section-alt">
      <div className="container-narrow">
        <SectionHeading tag="Testimonials" title="Loved by young entrepreneurs" description="Don't take our word for it — here's what our clients say." />
        <div className="grid sm:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card rounded-xl p-6 card-elevated"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-sm text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </>
);

export default Index;
