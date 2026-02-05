"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function BuyeniTechLanding() {
    const [dark, setDark] = useState(false);
    const [sending, setSending] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        service: "Business Website",
        message: "",
    });

    const services = [
        {
            title: "Business Websites",
            desc: "Fast, SEO-friendly sites for Nigerian SMEs — with booking, leads & local payments.",
            icon: "💼",
        },
        {
            title: "Online Stores",
            desc: "Shopify-like store setup with inventory, checkout, and Paystack/Flutterwave support.",
            icon: "🛒",
        },
        {
            title: "Mobile Apps",
            desc: "iOS & Android apps — cross-platform React Native or Flutter builds.",
            icon: "📱",
        },
        {
            title: "Portfolios",
            desc: "Creative portfolio sites for photographers, stylists & freelancers.",
            icon: "🎨",
        },
        {
            title: "Hosting & Support",
            desc: "Managed hosting, updates, SEO, and ads setup to help you grow.",
            icon: "🛠️",
        },
    ];

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSending(true);
        try {
            await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            alert("Thanks! We'll get back to you — Buyeni-Tech.");
            setForm({ name: "", email: "", service: "Business Website", message: "" });
        } catch (err) {
            alert("There was an error sending your message. Try again later.");
        } finally {
            setSending(false);
        }
    }

    return (
        <main
            className={`min-h-screen transition-colors duration-500 ${dark ? "bg-slate-900 text-slate-100" : "bg-white text-slate-900"
                }`}
        >
            {/* Floating dark mode toggle */}
            <div className="fixed right-6 top-6 z-50 flex items-center gap-3 backdrop-blur-md bg-white/20 p-2 rounded-full shadow">
                <span className="text-xs font-medium">Dark</span>
                <Switch checked={dark} onCheckedChange={(val) => setDark(Boolean(val))} />
            </div>

            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="container mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                                <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                                    Buyeni-Tech
                                </span>
                            </h1>
                            <p className="mt-5 text-lg md:text-xl max-w-xl opacity-90">
                                We build websites, online stores, and mobile apps for Nigerian
                                businesses — with hosting, support, and marketing setup.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <Button asChild size="lg">
                                    <a href="#contact">Start a Project</a>
                                </Button>
                                <Button variant="outline" asChild size="lg">
                                    <a href="#services">See Services</a>
                                </Button>
                            </div>

                            <div className="mt-8 text-sm opacity-80">
                                <div className="flex gap-8">
                                    <div>
                                        <strong>🚀 Fast setup</strong>
                                        <div className="text-xs">Launch in 7–14 days</div>
                                    </div>
                                    <div>
                                        <strong>💰 Nigeria pricing</strong>
                                        <div className="text-xs">Pay in NGN, flexible plans</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="relative"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/10">
                                <div className="bg-gradient-to-tr from-emerald-400 to-sky-400 p-12">
                                    <div className="rounded-2xl bg-white/60 p-6 backdrop-blur">
                                        <h3 className="font-bold">Starter Kit</h3>
                                        <p className="text-sm mt-2">
                                            Website + Hosting + Basic Marketing
                                        </p>
                                        <div className="mt-4 grid grid-cols-2 gap-4">
                                            <div>
                                                <div className="text-xs">From</div>
                                                <div className="text-2xl font-bold">₦120,000</div>
                                            </div>
                                            <div>
                                                <div className="text-xs">Delivery</div>
                                                <div className="text-2xl font-bold">7–14 days</div>
                                            </div>
                                        </div>
                                        <div className="mt-6">
                                            <Button className="w-full">Get Starter Kit</Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Scroll Hint */}
                    <a
                        href="#services"
                        className="absolute left-1/2 -translate-x-1/2 bottom-8 animate-bounce text-sm text-muted-foreground"
                    >
                        ↓ Scroll to explore
                    </a>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="container mx-auto px-6 py-20">
                <h2 className="text-4xl font-bold">Our Services</h2>
                <p className="mt-2 text-muted-foreground max-w-2xl">
                    From idea to launch — everything your business needs to go digital.
                </p>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((s) => (
                        <motion.div
                            key={s.title}
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Card className="p-4">
                                <CardHeader>
                                    <div className="text-3xl">{s.icon}</div>
                                    <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm">{s.desc}</p>
                                    <div className="mt-4">
                                        <Button size="sm" variant="outline">
                                            Get a Quote
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Pricing + Process */}
            <section className="container mx-auto px-6 py-20 bg-gradient-to-br from-emerald-50 to-sky-50 rounded-3xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-3xl font-bold">How We Work</h2>
                        <ol className="mt-6 space-y-4 list-decimal list-inside text-sm md:text-base">
                            <li>
                                <strong>Discover</strong> — We understand your goals & target market.
                            </li>
                            <li>
                                <strong>Design</strong> — We mock up visuals aligned with your brand.
                            </li>
                            <li>
                                <strong>Build & Launch</strong> — Fast, secure, and mobile-ready.
                            </li>
                            <li>
                                <strong>Support</strong> — Ongoing hosting, SEO, and ads setup.
                            </li>
                        </ol>
                    </div>

                    <div className="rounded-2xl p-6 shadow-md border bg-white">
                        <h3 className="font-semibold text-lg">Example Packages</h3>
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { name: "Starter", price: "₦120k", desc: "Landing + Hosting" },
                                { name: "Business", price: "₦250k", desc: "Multi-page + Payments", highlight: true },
                                { name: "Pro", price: "₦550k", desc: "Online Store or App" },
                            ].map((p) => (
                                <div
                                    key={p.name}
                                    className={`p-4 border rounded-lg ${p.highlight ? "ring-2 ring-emerald-400 shadow-lg" : ""
                                        }`}
                                >
                                    <div className="text-sm font-medium">{p.name}</div>
                                    <div className="font-bold text-xl mt-2">{p.price}</div>
                                    <div className="text-xs mt-1">{p.desc}</div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6">
                            <Button className="w-full">See Full Pricing</Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="container mx-auto px-6 py-20">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold">Start a Project</h2>
                    <p className="mt-2 text-muted-foreground">
                        Tell us about your idea and we’ll send a tailored plan.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Name</Label>
                                <Input
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <Label>Email</Label>
                                <Input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <Label>Service</Label>
                            <select
                                value={form.service}
                                onChange={(e) =>
                                    setForm({ ...form, service: e.target.value })
                                }
                                className="w-full rounded-md border p-2 bg-transparent"
                            >
                                {services.map((s) => (
                                    <option key={s.title} value={s.title}>
                                        {s.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <Label>Message</Label>
                            <Textarea
                                rows={5}
                                value={form.message}
                                onChange={(e) =>
                                    setForm({ ...form, message: e.target.value })
                                }
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <Button type="submit" disabled={sending}>
                                {sending ? "Sending..." : "Send Message"}
                            </Button>
                            <Button
                                variant="ghost"
                                type="button"
                                onClick={() =>
                                    setForm({
                                        name: "",
                                        email: "",
                                        service: "Business Website",
                                        message: "",
                                    })
                                }
                            >
                                Reset
                            </Button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t py-10 text-sm">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <div className="font-bold text-lg">Buyeni-Tech</div>
                        <div className="text-muted-foreground">
                            Build. Host. Grow. — Made for Nigeria.
                        </div>
                    </div>
                    <div className="flex gap-4 opacity-80">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#contact">Contact</a>
                    </div>
                </div>
            </footer>
        </main>
    );
}
