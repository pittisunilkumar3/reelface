
import { useState, useEffect } from 'react';
import ContactForm from '@/components/ContactForm';
import {
  Mail, Phone, MapPin, Clock, MessageSquare,
  ChevronDown, Headphones, Globe, Users,
  ArrowRight, Sparkles, Building, CheckCircle,
  Facebook, Twitter, Linkedin, Instagram, Youtube,
  HelpCircle, Award, Shield, Zap, Star
} from 'lucide-react';
import SEO from '@/components/SEO';
import HexagonNetwork from '@/components/HexagonNetwork';
import LazyImage from '@/components/LazyImage';
import { getOptimizedImageUrl } from '@/utils/imageOptimization';

// Floating element animation
const FloatingElement = ({ children, delay = 0, className = "" }) => {
  return (
    <div
      className={`animate-float ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

// FAQ Section Component with expandable functionality
const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is Crowd Face Marketing?",
      answer: "Crowd Face Marketing is a unique promotional model where real people — customers, creators, and the public — visit your business location, capture content, and share it on their social media. This boosts brand visibility, builds trust, and drives more footfall."
    },
    {
      question: "How does Reelface help my business grow?",
      answer: "We create and promote engaging content that brings attention to your brand. Real faces + real experiences = higher trust and organic reach. We also handle full video production services to showcase your brand professionally."
    },
    {
      question: "Do we need to create content ourselves?",
      answer: "No! Our Team comes to your location and creates content. We can also produce professional brand videos if you want high-quality reels, ads, and stories."
    },
    {
      question: "Which industries can use Crowd Face Marketing?",
      answer: "Any brand that wants visibility — especially cafés, restaurants, retail stores, gyms, clinics, salons, co-working spaces, and local businesses ready to attract more customers."
    },
    {
      question: "How do the onsite shoots work?",
      answer: "Our crowd visits your brand, explores your product/service, captures content, and posts from their profiles. You get genuine customer reviews and online reach."
    },
    {
      question: "What locations do you serve?",
      answer: "We are based in Banjara Hills, Hyderabad, and operate across South india."
    },
    {
      question: "What if I need only video production services?",
      answer: "No problem! We offer individual services like reel shoots, ad filmmaking, editing, and content strategy even without crowd promotion."
    },
    {
      question: "How do I get started?",
      answer: "Just contact our team and share your brand goals. We'll plan the best mix of crowd promotion + content creation to grow your business."
    },
    {
      question: "Can I choose the type of crowd or creators?",
      answer: "Yes. Based on your target audience, we select relevant faces or micro-influencers who match your brand vibe."
    },
    {
      question: "How soon can I see results?",
      answer: "You'll start gaining visibility and engagement from the very first campaign."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {faqs.map((faq, index) => (
        <div key={index} className="mb-4 bg-[#0d0d0d] rounded-none overflow-hidden hover:shadow-none transition-all duration-300">
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-reelred/50 rounded-none"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start">
                <div className="mr-4 mt-1 text-reelred">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg text-white/90 pr-4">
                  {faq.question}
                </h3>
              </div>
              <div className="flex-shrink-0">
                <ChevronDown
                  className={`h-5 w-5 text-[#a5a5a5] transition-transform duration-300 ${
                    openFAQ === index ? 'transform rotate-180' : ''
                  }`}
                />
              </div>
            </div>
          </button>

          <div className={`overflow-hidden transition-all duration-300 ${
            openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className="px-6 pb-6">
              <div className="ml-9 text-white/60 leading-relaxed">
                {faq.answer}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Contact = () => {
  // Handle scroll to form when page loads with hash
  useEffect(() => {
    if (window.location.hash === '#contact-form') {
      setTimeout(() => {
        const formSection = document.getElementById('contact-form');
        if (formSection) {
          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <SEO
        title="Contact Us - ReelFace"
        description="Have questions about our video production services or want to discuss your project? Get in touch with our team today."
      />
      {/* Contact Hero Section */}
      <section className="bg-gradient-to-r from-reelred to-reelblack text-white py-20 md:py-28 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-reelwhite/10 blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-reelred/20 blur-3xl animate-pulse-slow animation-delay-1000"></div>
          <div className="absolute top-3/4 left-1/3 w-40 h-40 rounded-full bg-[#131313]/10 blur-2xl animate-pulse-slow animation-delay-2000 border border-white/10"></div>
        </div>

        {/* Hexagon Network Animation */}
        <div className="absolute top-0 left-0 w-full h-full opacity-15 pointer-events-none">
          <HexagonNetwork width={1200} height={600} nodeCount={30} />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#131313]/10 backdrop-blur-sm text-sm font-medium mb-6 animate-pulse-slow border border-white/10">
                <span className="mr-2 bg-[#f7f7f5] text-[#090909] p-1 rounded-none">
                  <Sparkles className="h-3 w-3" />
                </span>
                24/7 Customer Support
              </div>

              <h1 className="heading-xl mb-6 relative">
                <span className="relative inline-block">
                  <span className="relative z-10">Contact Us</span>
                  <span className="absolute -bottom-2 left-0 w-full h-3 bg-reelred/30 rounded-none -z-10 transform -rotate-1"></span>
                </span>
              </h1>

              <p className="text-xl text-white/90 mb-8 max-w-2xl">
                Have questions about our video production services or want to discuss your project?
                Get in touch with our team today and let's create something amazing together.
              </p>

              {/* Contact method badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  { icon: <Mail className="h-4 w-4" />, text: "Email Us" },
                  { icon: <Phone className="h-4 w-4" />, text: "Whatsapp Us" },
                  { icon: <MessageSquare className="h-4 w-4" />, text: "Live Chat" }
                ].map((badge, index) => (
                  <div
                    key={index}
                    className="inline-flex items-center bg-[#131313]/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium transform transition-all duration-300 hover:scale-105 hover:bg-[#131313]/20 border border-white/10"
                  >
                    <span className="mr-1.5 text-white">{badge.icon}</span>
                    {badge.text}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    const formSection = document.getElementById('contact-form');
                    if (formSection) {
                      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="bg-[#f7f7f5] text-[#090909] hover:bg-[#e6e6e4] font-semibold py-3 px-6 rounded-none transform transition-all duration-300 hover:scale-105 hover:shadow-none group inline-flex items-center"
                >
                  Fill Out Form
                  <ChevronDown className="ml-2 h-5 w-5 animate-bounce" />
                </button>
                <a
                  href="tel:+91 9505613553"
                  className="bg-[#131313]/10 hover:bg-[#131313]/20 transition-all text-white font-semibold py-3 px-6 rounded-none inline-flex items-center hover:shadow-none transform hover:-translate-y-1 border border-white/10"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Whatsapp Us
                </a>
              </div>

              {/* Quick contact info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
                <div className="bg-[#131313]/10 backdrop-blur-sm rounded-none p-4 transform transition-all duration-300 hover:bg-[#131313]/15 border border-white/10">
                  <div className="flex items-center">
                    <div className="bg-[#131313]/10 p-2 rounded-none mr-3 border border-white/10">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Email Us</h3>
                      <a href="mailto:thereelface@gmail.com" className="text-white/80 text-sm hover:text-white">
                        thereelface@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-[#131313]/10 backdrop-blur-sm rounded-none p-4 transform transition-all duration-300 hover:bg-[#131313]/15 border border-white/10">
                  <div className="flex items-center">
                    <div className="bg-[#131313]/10 p-2 rounded-none mr-3 border border-white/10">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Call Us</h3>
                      <a href="tel:+919505613553" className="text-white/80 text-sm hover:text-white">
                        +91 9505613553
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <FloatingElement className="relative z-10">
                <div className="relative">
                  {/* Decorative background shapes */}
                  <div className="absolute -top-6 -left-6 w-32 h-32 bg-reelred/20 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-reelblack/20 rounded-full blur-xl"></div>

                  {/* Contact image */}
                  <div className="bg-gradient-to-br from-[#131313]/10 to-[#131313]/5 backdrop-blur-sm rounded-none p-6 relative z-10 shadow-none border border-white/10">
                    <div className="rounded-none overflow-hidden">
                      <LazyImage
                        src={getOptimizedImageUrl("https://images.unsplash.com/photo-1600880292203-757bb62b4baf", 800, 85)}
                        alt="Customer support team"
                        className="w-full h-64 object-cover"
                      />
                    </div>

                    {/* Support team info */}
                    <div className="mt-6 bg-[#131313]/10 backdrop-blur-sm rounded-none p-4 border border-white/10">
                      <div className="flex items-center">
                        <div className="bg-reelred/20 p-3 rounded-none mr-4">
                          <Headphones className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-lg">24/7 Support Team</h3>
                          <p className="text-white/80 text-sm">Always ready to assist you</p>
                        </div>
                      </div>
                    </div>

                    {/* Support stats */}
                    <div className="grid grid-cols-3 gap-3 mt-4">
                      {[
                        { icon: <Globe className="h-4 w-4" />, text: "Global Coverage" },
                        { icon: <Users className="h-4 w-4" />, text: "Expert Team" },
                        { icon: <Clock className="h-4 w-4" />, text: "Fast Response" }
                      ].map((item, index) => (
                        <div key={index} className="bg-[#131313]/10 rounded-none p-2 text-center border border-white/10">
                          <div className="flex justify-center mb-1 text-white/80">
                            {item.icon}
                          </div>
                          <p className="text-white/80 text-xs">{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Floating elements */}
                  <FloatingElement delay={0.7} className="absolute -top-4 -right-4 bg-[#131313] w-12 h-12 rounded-full shadow-none flex items-center justify-center z-20 border border-white/10">
                    <MessageSquare className="h-6 w-6 text-reelred" />
                  </FloatingElement>

                  <FloatingElement delay={1.5} className="absolute -bottom-4 -left-4 bg-[#131313] w-10 h-10 rounded-full shadow-none flex items-center justify-center z-20 border border-white/10">
                    <Building className="h-5 w-5 text-reelblack" />
                  </FloatingElement>
                </div>
              </FloatingElement>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/70 animate-bounce">
          <span className="text-sm font-medium mb-2">Scroll to explore</span>
          <ChevronDown className="h-5 w-5" />
        </div>
      </section>

      {/* Contact Information and Form */}
      <section id="contact-form" className="section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="heading-md mb-6">Get in Touch</h2>
              <p className="text-white/60 mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
                Our team is ready to answer your questions and discuss how we can help with your AI initiatives.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="bg-aipurple/10 p-3 rounded-none mr-4">
                    <Mail className="h-6 w-6 text-aipurple" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Email</h3>
                    <a href="mailto:info@aicompany.com" className="text-white/60 hover:text-aipurple">
                      thereelface@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-aipurple/10 p-3 rounded-none mr-4">
                    <Phone className="h-6 w-6 text-aipurple" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Phone</h3>
                    <a href="tel:+919505613553" className="text-white/60 hover:text-aipurple">
                      +91 9505613553
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-aipurple/10 p-3 rounded-none mr-4">
                    <MapPin className="h-6 w-6 text-aipurple" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Office</h3>
                    <address className="text-white/60 not-italic">
                      Hyderabad, Telangana<br />
                    </address>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-aipurple/10 p-3 rounded-none mr-4">
                    <Clock className="h-6 w-6 text-aipurple" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Hours</h3>
                    <p className="text-white/60">
                      Monday - Friday: 9:00 AM - 6:00 PM PST<br />
                      Saturday - Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-[#131313]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-md mb-4">Frequently Asked Questions</h2>
            <p className="text-white/60 max-w-3xl mx-auto">
              Get answers to common questions about our video production services, brand face solutions, and how we can help elevate your content strategy.
            </p>
          </div>

          <FAQSection />

          <div className="text-center mt-10">
            <p className="text-white/60 mb-4">Still have questions about our services?</p>
            <button
              onClick={() => {
                const formSection = document.getElementById('contact-form');
                if (formSection) {
                  formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="button-primary inline-flex items-center"
            >
              Contact Our Team
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-gradient-to-r from-reelred/10 to-reelblack/10">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-md mb-4">Why Choose ReelFace</h2>
            <p className="text-white/60 max-w-3xl mx-auto">
              We don't just create content – we become the authentic face of your brand, delivering professional video production that drives real engagement and builds lasting connections with your audience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Star className="h-8 w-8" />,
                title: "Exclusive Brand Face",
                description: "We provide dedicated, exclusive talent that becomes the authentic face of your brand, creating consistent and recognizable content that builds trust and brand recognition."
              },
              {
                icon: <Award className="h-8 w-8" />,
                title: "Professional Excellence",
                description: "Our team combines creative storytelling with professional-grade equipment and post-production expertise to deliver content that stands out in today's competitive digital landscape."
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Fast Turnaround",
                description: "We understand the pace of social media. Our streamlined production process ensures quick delivery without compromising on quality, keeping your content calendar on track."
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Conversion-Focused",
                description: "Every piece of content we create is strategically designed to drive engagement, build audience connection, and ultimately convert viewers into customers for your business."
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Brand Protection",
                description: "We maintain strict brand guidelines and quality standards, ensuring every video aligns perfectly with your brand voice, values, and visual identity across all platforms."
              },
              {
                icon: <Globe className="h-8 w-8" />,
                title: "Multi-Platform Expertise",
                description: "From Instagram Reels to TikTok, YouTube Shorts to LinkedIn videos, we optimize content for each platform's unique requirements and audience behaviors."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-[#131313] rounded-none p-6 shadow-none hover:shadow-none transition-all duration-300 group border border-white/10">
                <div className="bg-gradient-to-r from-reelred/20 to-reelblack/20 p-4 rounded-none inline-flex mb-4 group-hover:from-reelred group-hover:to-reelblack group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>





    </div>
  );
};

export default Contact;
