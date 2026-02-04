import Hero from "@/components/Hero";
import Services from "@/components/Services";
import StatsCounter from "@/components/StatsCounter";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";

export default function EnhancedHome() {
    return (
        <>
            <Hero />
            <Services />
            <StatsCounter />
            <Testimonials />
            <ContactForm />

            {/* Short CTA Section before footer */}
            <section style={{ padding: '100px 0', background: 'linear-gradient(to bottom, var(--background), var(--border))' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Ready to Scale Your <span className="gradient-text">Digital Presence?</span></h2>
                    <p style={{ color: 'var(--muted)', marginBottom: '3rem', maxWidth: '600px', marginInline: 'auto' }}>
                        Join 500+ companies that have transformed their marketing with our Aura strategies.
                    </p>
                    <button className="btn-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.2rem' }}>
                        Book a Free Audit
                    </button>
                </div>
            </section>
        </>
    );
}
