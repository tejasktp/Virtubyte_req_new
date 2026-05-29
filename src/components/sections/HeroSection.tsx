"use client";

import LazyImage from "@/components/ui/LazyImage";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function HeroSection() {
    return (
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
            {/* CSS background — no third-party video embed */}
            <div className="absolute inset-0 z-0 bg-[#403068]">
                <div
                    className="absolute inset-0 opacity-90"
                    style={{
                        background:
                            "radial-gradient(ellipse 80% 60% at 50% 40%, #5a3d9e 0%, #403068 45%, #2a1d4d 100%)",
                    }}
                    aria-hidden
                />
            </div>

            <div className="relative z-10 w-full px-5 md:px-10 lg:px-[60px] py-[40px] md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] items-center gap-8">
                    <div className="lg:ml-[35px]">
                        <AnimatedSection animation="fadeIn">
                            <h1 className="mb-10 text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] font-semibold text-white font-fira leading-[1.15]">
                                Build Scalable Digital Solutions That Drive Real Business Growth
                            </h1>
                        </AnimatedSection>
                        <AnimatedSection animation="fadeInUp" delay={0.2}>
                            <p className="mt-4 text-[16px] md:text-[18px] leading-[1.5em] md:leading-[1.3em] lg:leading-[24px] text-[#E0E0E0] max-w-2xl tracking-[0.2px] md:tracking-[0.4px]">
                                Helping businesses around the world leverage technology to transform their operations and unlock the power of data-driven decision-making through Salesforce consulting, AI, cloud transformation, and software development.
                            </p>
                        </AnimatedSection>
                        <AnimatedSection animation="fadeInUp" delay={0.4}>
                            <div className="mt-8">
                                <Link
                                    href="/contact/"
                                    className="inline-flex items-center justify-center font-lato text-[15px] md:text-[16px] font-semibold uppercase leading-[1.3em] text-white bg-primary border border-primary rounded-[15px] px-[30px] py-[15px] shadow-md transition-all duration-300 hover:shadow-[0px_5px_5px_0px_rgba(251,0,252,0.56)]"
                                >
                                    Request a Free Strategy Call
                                    <svg
                                        className="w-5 h-5 ml-2"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </AnimatedSection>
                    </div>

                    <AnimatedSection animation="fadeIn" className="flex justify-center items-center">
                        <LazyImage
                            src="/images/home/hero-banner.webp"
                            alt="Modern office interior representing business technology transformation"
                            width={800}
                            height={800}
                            className="w-full max-w-[800px] h-auto"
                            priority
                            sizes="(min-width: 1024px) 45vw, 100vw"
                        />
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
