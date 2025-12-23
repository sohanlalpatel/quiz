"use client";

import { useNavigate } from "react-router-dom";
import { Button } from "./Button";
import { Card } from "./Card";

import {
  Brain,
  Zap,
  Trophy,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  Target,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function QuizLandingPage() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
const navigate = useNavigate();
  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

 
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm transition-all duration-300">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 animate-fade-in">
              <Brain className="size-7 text-blue-600" />
              <span className="text-xl font-bold text-foreground">
                QuizMaster
              </span>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <a
                href="#features"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Features
              </a>
              <a
                href="#categories"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Categories
              </a>
              <a
                href="#stats"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Stats
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="transition-all duration-300 hover:scale-105"
                onClick={() => navigate("/adminlogin")}
              >
                Log In
              </Button>
              <Button className="group transition-all duration-300 hover:scale-105">
                Start Quiz
                <ArrowRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16">
        <div className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <div
              className={`transition-all duration-1000 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm text-secondary-foreground backdrop-blur-sm animate-fade-in">
                <Star className="size-4 text-primary" />
                <span>Over 10,000+ quizzes completed daily</span>
              </div>

              <h1 className="mb-6 text-5xl font-bold leading-tight text-foreground text-balance md:text-7xl">
                Test Your Knowledge,{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Challenge Yourself</span>
                  <span className="absolute bottom-2 left-0 right-0 h-3 bg-primary/20 -z-0 animate-pulse" />
                </span>
              </h1>

              <p className="mb-8 text-lg text-muted-foreground text-pretty md:text-xl">
                Engage with thousands of professionally crafted quizzes across
                multiple categories. Learn, compete, and track your progress in
                real-time.
              </p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="group w-full transition-all duration-300 hover:scale-105 sm:w-auto"
                >
                  Get Started — It's Free
                  <ArrowRight className="ml-2 size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full transition-all duration-300 hover:scale-105 sm:w-auto bg-transparent"
                >
                  Browse Quizzes
                </Button>
              </div>
            </div>

            {/* Animated Stats Cards */}
            <div
              className={`mt-16 grid gap-6 transition-all duration-1000 delay-300 md:grid-cols-3 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              {[
                { icon: Users, label: "Active Users", value: "50K+" },
                { icon: Brain, label: "Total Quizzes", value: "1,200+" },
                { icon: Trophy, label: "Questions", value: "100K+" },
              ].map((stat, index) => (
                <Card
                  key={index}
                  className="group cursor-pointer border-border bg-card p-6 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="mx-auto mb-3 size-8 text-primary transition-transform duration-300 group-hover:scale-110" />
                  <div className="text-3xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Background decorative elements */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-24 left-1/4 size-96 rounded-full bg-primary/5 blur-3xl"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          />
          <div
            className="absolute top-1/2 right-1/4 size-96 rounded-full bg-primary/5 blur-3xl"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground text-balance">
              Why Choose QuizMaster?
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Powerful features designed to enhance your learning experience
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Instant Feedback",
                description:
                  "Get immediate results and detailed explanations for every question you answer.",
              },
              {
                icon: Target,
                title: "Personalized Learning",
                description:
                  "Adaptive difficulty that adjusts to your skill level and helps you improve.",
              },
              {
                icon: Trophy,
                title: "Achievement System",
                description:
                  "Earn badges, climb leaderboards, and track your progress over time.",
              },
              {
                icon: Brain,
                title: "Expert-Crafted Content",
                description:
                  "All quizzes are created and verified by subject matter experts.",
              },
              {
                icon: Users,
                title: "Community Driven",
                description:
                  "Join a thriving community of learners and challenge your friends.",
              },
              {
                icon: CheckCircle2,
                title: "Progress Tracking",
                description:
                  "Detailed analytics and insights into your learning journey.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="group cursor-pointer border-border bg-card p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <feature.icon className="size-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground text-balance">
              Explore Quiz Categories
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              From science to pop culture, find quizzes that match your
              interests
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: "Science & Nature",
                count: "245 quizzes",
                color: "bg-blue-500/10 text-blue-700",
              },
              {
                name: "History & Culture",
                count: "189 quizzes",
                color: "bg-amber-500/10 text-amber-700",
              },
              {
                name: "Technology",
                count: "156 quizzes",
                color: "bg-green-500/10 text-green-700",
              },
              {
                name: "Arts & Literature",
                count: "203 quizzes",
                color: "bg-purple-500/10 text-purple-700",
              },
              {
                name: "Sports & Games",
                count: "178 quizzes",
                color: "bg-red-500/10 text-red-700",
              },
              {
                name: "Geography",
                count: "134 quizzes",
                color: "bg-teal-500/10 text-teal-700",
              },
              {
                name: "Entertainment",
                count: "267 quizzes",
                color: "bg-pink-500/10 text-pink-700",
              },
              {
                name: "General Knowledge",
                count: "312 quizzes",
                color: "bg-indigo-500/10 text-indigo-700",
              },
            ].map((category, index) => (
              <Card
                key={index}
                className="group cursor-pointer border-border bg-card p-6 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <div
                  className={`mb-3 inline-block rounded-lg px-3 py-1 text-sm font-medium ${category.color}`}
                >
                  {category.name}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {category.count}
                  </span>
                  <ArrowRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-primary/10 to-primary/5 p-12 text-center shadow-xl">
            <div className="mx-auto max-w-2xl">
              <h2 className="mb-4 text-4xl font-bold text-foreground text-balance">
                Ready to Test Your Knowledge?
              </h2>
              <p className="mb-8 text-lg text-muted-foreground text-pretty">
                Join thousands of learners improving their skills every day.
                Start your quiz journey now!
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="group w-full transition-all duration-300 hover:scale-105 sm:w-auto"
                >
                  Create Free Account
                  <ArrowRight className="ml-2 size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-primary/20 transition-all duration-300 hover:scale-105 sm:w-auto bg-transparent"
                >
                  Try Sample Quiz
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <Brain className="size-6 text-primary" />
              <span className="text-lg font-bold text-foreground">
                QuizMaster
              </span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">
                About
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Terms
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Contact
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 QuizMaster. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
