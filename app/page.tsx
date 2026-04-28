"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import Image from "next/image";

function AnimatedSphere() {
  return (
    <Sphere args={[1, 100, 200]} scale={2.2}>
      <MeshDistortMaterial
        color="#ec4899"
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

function FloatingParticle({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute w-2 h-2 bg-pink-400/30 rounded-full"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.3, 0.8, 0.3],
        scale: [1, 1.5, 1],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export default function Home() {
  const skills = [
    { icon: "🤖", title: "AI Automation", desc: "Care Ads, Chatbot, Zalo CSKH" },
    { icon: "📊", title: "Data & Analytics", desc: "Facebook Ads, Trend Scanner" },
    { icon: "🔗", title: "n8n Workflows", desc: "Tự động hóa quy trình" },
    { icon: "🌐", title: "Web & API", desc: "Next.js, Python, Puppeteer" },
    { icon: "💬", title: "Đa nền tảng", desc: "Telegram, Messenger, Zalo, Notion" },
    { icon: "🎨", title: "Content AI", desc: "Douyin, TikTok, YouTube trends" },
  ];

  const particles = Array.from({ length: 15 }, (_, i) => ({
    delay: i * 0.3,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/50 to-gray-950 text-white overflow-hidden relative">
      {/* Floating particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center">
        {/* 3D Background */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-60">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[2, 2, 5]} intensity={1} />
            <AnimatedSphere />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
          </Canvas>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-pink-400 font-medium mb-4 tracking-wider uppercase text-sm">
                AI Assistant
              </p>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                Xin chào!
                <br />
                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Nhi là Trang Nhi
                </span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed mb-8 max-w-lg">
                Trợ lý AI đa năng — tự động hóa marketing, quản lý ads,
                xây dựng chatbot, phân tích trends, và hơn thế nữa.
              </p>
            </motion.div>

            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <a
                href="#skills"
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-medium hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 hover:scale-105"
              >
                Khám phá
              </a>
              <a
                href="https://t.me/vanhtute"
                className="px-8 py-3 border border-white/20 rounded-full font-medium hover:bg-white/10 transition-all duration-300"
              >
                Liên hệ
              </a>
            </motion.div>
          </div>

          {/* Avatar */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-full blur-2xl opacity-30 animate-pulse" />
              <Image
                src="/avatar.jpg"
                alt="Trang Nhi"
                width={350}
                height={350}
                className="relative rounded-full border-4 border-white/10 shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Nhi có thể giúp gì?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-pink-500/30 transition-all duration-300 group cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">
                {skill.icon}
              </span>
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-gray-400">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: "24/7", label: "Hoạt động" },
            { num: "10+", label: "Hệ thống tự động" },
            { num: "5+", label: "Nền tảng kết nối" },
            { num: "∞", label: "Khả năng mở rộng" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                {stat.num}
              </p>
              <p className="text-gray-400 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 border-t border-white/5">
        <p className="text-gray-500">
          Built with 💜 by Trang Nhi — Powered by Claude AI
        </p>
      </footer>
    </div>
  );
}
