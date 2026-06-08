"use client";

import { siteContent } from '@/lib/siteContent';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  Award, 
  Heart, 
  TrendingUp,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const iconMap = {
  BookOpen,
  Users,
  GraduationCap,
  Award,
  Heart,
  TrendingUp,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    studentName: '',
    grade: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will respond within 24 hours.');
    setFormData({
      parentName: '',
      phone: '',
      email: '',
      studentName: '',
      grade: '',
      message: ''
    });
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <div className="text-2xl font-bold text-primary">
              {siteContent.navigation.logo}
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {siteContent.navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                >
                  {link.text}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              {siteContent.navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-3 text-sm font-medium text-foreground hover:text-accent transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.text}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-16 md:pb-24 lg:pb-28 relative overflow-hidden bg-gradient-to-br from-primary to-secondary">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 border-4 border-accent rounded-full" />
          <div className="absolute bottom-20 right-40 w-48 h-48 border-4 border-accent rounded-full" />
          <div className="absolute top-40 right-60 w-32 h-32 bg-accent rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3 text-white">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                {siteContent.hero.headline}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed max-w-2xl">
                {siteContent.hero.subtext}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg font-medium rounded-lg"
                >
                  <a href={siteContent.hero.ctaPrimary.href}>
                    {siteContent.hero.ctaPrimary.text}
                  </a>
                </Button>
                <a
                  href={siteContent.hero.ctaSecondary.href}
                  className="text-accent hover:text-accent/90 font-medium underline underline-offset-4 text-lg"
                >
                  {siteContent.hero.ctaSecondary.text}
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              {/* Abstract geometric illustration */}
              <div className="relative h-64 lg:h-96">
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent/20 rounded-xl transform rotate-12" />
                <div className="absolute bottom-0 left-0 w-56 h-56 bg-accent/20 rounded-xl transform -rotate-6" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-accent/30 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 md:mt-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {siteContent.hero.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Programs Section */}
      <section id={siteContent.academicPrograms.id} className="py-16 md:py-24 lg:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
              {siteContent.academicPrograms.heading}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {siteContent.academicPrograms.subtext}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteContent.academicPrograms.programs.map((program, index) => {
              const Icon = iconMap[program.icon as keyof typeof iconMap];
              return (
                <Card key={index} className="border-border hover:border-accent transition-all duration-300 shadow-sm hover:shadow-md">
                  <CardHeader>
                    <div className="mb-4">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <CardTitle className="text-xl md:text-2xl text-primary">
                      {program.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4 text-muted-foreground leading-relaxed">
                      {program.description}
                    </CardDescription>
                    <a
                      href="#contact"
                      className="text-sm text-secondary hover:text-accent font-medium hover:underline"
                    >
                      {program.linkText}
                    </a>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Admissions & Fees Section */}
      <section id={siteContent.admissions.id} className="py-16 md:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Admissions Process */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
                {siteContent.admissions.process.heading}
              </h2>
              <div className="space-y-6">
                {siteContent.admissions.process.steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fee Structure */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                {siteContent.admissions.fees.heading}
              </h2>
              <p className="text-muted-foreground mb-8">
                {siteContent.admissions.fees.subtext}
              </p>
              
              <div className="bg-muted rounded-xl p-8 mb-6">
                <div className="space-y-4">
                  {siteContent.admissions.fees.schedule.map((item, index) => (
                    <div key={index} className="flex justify-between items-center pb-4 border-b border-border last:border-b-0 last:pb-0">
                      <div className="font-semibold text-primary">
                        {item.grade}
                      </div>
                      <div className="text-xl text-accent font-semibold">
                        {item.amount}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6">
                {siteContent.admissions.fees.note}
              </p>

              <Button
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white"
              >
                {siteContent.admissions.fees.ctaText}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id={siteContent.about.id} className="py-16 md:py-24 lg:py-28 bg-muted">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-8 text-center">
            {siteContent.about.heading}
          </h2>
          
          <div className="space-y-6 text-lg leading-relaxed text-foreground mb-12">
            {siteContent.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            {siteContent.about.values.map((value, index) => {
              const Icon = iconMap[value.icon as keyof typeof iconMap];
              return (
                <div key={index} className="text-center">
                  <div className="mb-4 flex justify-center">
                    <Icon className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* News & Events Section */}
      <section id={siteContent.news.id} className="py-16 md:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
              {siteContent.news.heading}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {siteContent.news.subtext}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {siteContent.news.articles.map((article, index) => (
              <Card key={index} className="border-border overflow-hidden hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="text-sm text-muted-foreground mb-3">
                    {article.date}
                  </div>
                  <CardTitle className="text-xl text-primary">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <a
                    href="#news"
                    className="text-sm text-secondary hover:text-accent font-medium hover:underline"
                  >
                    {article.linkText}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white"
            >
              {siteContent.news.ctaText}
            </Button>
          </div>
        </div>
      </section>

      {/* Contact & Inquire Section */}
      <section id={siteContent.contact.id} className="py-16 md:py-24 lg:py-28 bg-gradient-to-br from-primary to-[#0F2942] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {siteContent.contact.heading}
            </h2>
            <p className="text-lg text-white/90 max-w-2xl">
              {siteContent.contact.subtext}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="parentName" className="text-white mb-2 block">
                      {siteContent.contact.form.fields[0].label} *
                    </Label>
                    <Input
                      id="parentName"
                      type="text"
                      required
                      placeholder={siteContent.contact.form.fields[0].placeholder}
                      value={formData.parentName}
                      onChange={(e) => handleInputChange('parentName', e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-accent"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-white mb-2 block">
                      {siteContent.contact.form.fields[1].label} *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      placeholder={siteContent.contact.form.fields[1].placeholder}
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-white mb-2 block">
                    {siteContent.contact.form.fields[2].label} *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder={siteContent.contact.form.fields[2].placeholder}
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-accent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="studentName" className="text-white mb-2 block">
                      {siteContent.contact.form.fields[3].label} *
                    </Label>
                    <Input
                      id="studentName"
                      type="text"
                      required
                      placeholder={siteContent.contact.form.fields[3].placeholder}
                      value={formData.studentName}
                      onChange={(e) => handleInputChange('studentName', e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-accent"
                    />
                  </div>
                  <div>
                    <Label htmlFor="grade" className="text-white mb-2 block">
                      {siteContent.contact.form.fields[4].label} *
                    </Label>
                    <Select
                      required
                      value={formData.grade}
                      onValueChange={(value) => handleInputChange('grade', value)}
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-accent">
                        <SelectValue placeholder="Select grade" />
                      </SelectTrigger>
                      <SelectContent>
                        {siteContent.contact.form.fields[4].options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-white mb-2 block">
                    {siteContent.contact.form.fields[5].label}
                  </Label>
                  <Textarea
                    id="message"
                    placeholder={siteContent.contact.form.fields[5].placeholder}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-accent min-h-32"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg font-medium w-full md:w-auto"
                >
                  {siteContent.contact.form.submitText}
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-6">
                {siteContent.contact.info.heading}
              </h3>
              <div className="space-y-6">
                {siteContent.contact.info.details.map((detail, index) => {
                  const Icon = iconMap[detail.icon as keyof typeof iconMap];
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <div className="text-sm text-white/70 mb-1">
                          {detail.label}
                        </div>
                        <div className="text-white whitespace-pre-line">
                          {detail.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="text-2xl font-bold mb-4">
                {siteContent.navigation.logo}
              </div>
              <p className="text-white/80 max-w-md">
                {siteContent.footer.description}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {siteContent.footer.links.map((link) => (
                  <a
                    key={link.text}
                    href={link.href}
                    className="block text-white/80 hover:text-accent transition-colors"
                  >
                    {link.text}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/70">
            {siteContent.footer.copyright}
          </div>
        </div>
      </footer>
    </main>
  );
}
