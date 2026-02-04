"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Sarah Mitchell",
        role: "CEO, TechFlow Solutions",
        content: "Aura transformed our digital presence completely. Our organic traffic increased by 340% in just 6 months. Their data-driven approach is unmatched.",
        rating: 5
    },
    {
        id: 2,
        name: "Marcus Chen",
        role: "Founder, GreenLeaf Organics",
        content: "The ROI we've seen from our PPC campaigns has been incredible. Aura's team doesn't just run ads—they craft experiences that convert.",
        rating: 5
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        role: "Marketing Director, Nexus Corp",
        content: "Working with Aura feels like having an extension of our team. They understand our brand and consistently deliver results that exceed expectations.",
        rating: 5
    },
    {
        id: 4,
        name: "David Park",
        role: "VP of Growth, StreamLine",
        content: "Their content strategy revolutionized how we engage with our audience. We've seen a 250% increase in qualified leads since partnering with Aura.",
        rating: 5
    }
];

const Testimonials = () => {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!isPaused) {
            const timer = setInterval(() => {
                setCurrent((prev) => (prev + 1) % testimonials.length);
            }, 5000);
            return () => clearInterval(timer);
        }
    }, [isPaused]);

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section style={{ padding: '100px 0', background: 'linear-gradient(to bottom, var(--background), var(--border))' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                        Trusted by <span className="gradient-text">Industry Leaders</span>
                    </h2>
                    <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto' }}>
                        Don't just take our word for it—hear from the brands we've helped transform.
                    </p>
                </div>

                <div
                    style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="glass"
                            style={{ padding: '4rem', position: 'relative' }}
                        >
                            <Quote size={48} style={{ color: 'var(--primary)', opacity: 0.2, marginBottom: '2rem' }} />

                            <p style={{ fontSize: '1.25rem', lineHeight: '1.8', marginBottom: '2rem', color: 'var(--foreground)' }}>
                                "{testimonials[current].content}"
                            </p>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                                    {testimonials[current].name.charAt(0)}
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{testimonials[current].name}</h4>
                                    <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{testimonials[current].role}</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '4px', marginTop: '1.5rem' }}>
                                {[...Array(testimonials[current].rating)].map((_, i) => (
                                    <span key={i} style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>★</span>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                        <button
                            onClick={prev}
                            style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--primary)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--glass)'}
                        >
                            <ChevronLeft size={24} />
                        </button>

                        {/* Dots */}
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrent(index)}
                                    style={{
                                        width: current === index ? '32px' : '8px',
                                        height: '8px',
                                        borderRadius: '4px',
                                        background: current === index ? 'var(--primary)' : 'var(--muted)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--primary)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--glass)'}
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
