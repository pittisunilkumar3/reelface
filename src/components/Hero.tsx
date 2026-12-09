
import { useState, useEffect } from 'react';
import { ArrowRight, Zap, Shield, Brain, ChevronDown, Code, Server, Database, Globe, Cpu, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import LazyImage from '@/components/LazyImage';
import HexagonNetwork from '@/components/HexagonNetwork';
import { getOptimizedImageUrl, generateSrcSet, getResponsiveSizes, fallbackImages } from '@/utils/imageOptimization';
import FloatingElement from '@/components/FloatingElement';

// Typing animation component
const TypingAnimation = ({ texts, typingSpeed = 150, deletingSpeed = 75, pauseTime = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      // Current text from the array
      const fullText = texts[currentTextIndex];

      // If deleting
      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      } else {
        // If typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }

      // Transition logic
      if (!isDeleting && currentText === fullText) {
        // Finished typing, pause before deleting
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && currentText === '') {
        // Finished deleting, move to next text
        setIsDeleting(false);
        setCurrentTextIndex((currentTextIndex + 1) % texts.length);
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, currentTextIndex, isDeleting, texts, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className="text-gradient bg-gradient-to-r from-reelred-400 to-reelred-600">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

const Hero = () => {
  // const typingTexts = [
  //   "Video Production",
  //   "Content Creation",
  //   "Digital Media",
  //   "Brand Storytelling",
  //   "Social Media Content",
  //   "Corporate Videos",
  //   "Creative Direction"
  // ];

  const typingTexts = [
    "Let's get the face for your brand"
  ];
  const features = [
    {
      icon: <Brain className="h-5 w-5" />,
      text: "Creative Excellence"
    },
    {
      icon: <Shield className="h-5 w-5" />,
      text: "Brand Protection"
    },
    {
      icon: <Zap className="h-5 w-5" />,
      text: "Fast Delivery"
    },
    {
      icon: <Code className="h-5 w-5" />,
      text: "Custom Solutions"
    },
    {
      icon: <Server className="h-5 w-5" />,
      text: "Cloud Storage"
    },
    {
      icon: <Database className="h-5 w-5" />,
      text: "Asset Management"
    }
  ];

  const techIcons = [
    { icon: <Brain className="h-6 w-6" />, color: "text-reelred-500", bgColor: "bg-reelred-500/10" },
    { icon: <Zap className="h-6 w-6" />, color: "text-white/80", bgColor: "bg-reelblack-50" },
    { icon: <Code className="h-6 w-6" />, color: "text-reelwhite-800", bgColor: "bg-[#131313]/5" },
    { icon: <Server className="h-6 w-6" />, color: "text-reelred-500", bgColor: "bg-reelred-500/10" },
    { icon: <Database className="h-6 w-6" />, color: "text-white/70", bgColor: "bg-reelred-600/10" },
    { icon: <Globe className="h-6 w-6" />, color: "text-reelred-500", bgColor: "bg-reelred-500/10" },
    { icon: <Cpu className="h-6 w-6" />, color: "text-reelred-500", bgColor: "bg-reelred-500/10" },
    { icon: <Lock className="h-6 w-6" />, color: "text-reelred-500", bgColor: "bg-reelred-500/10" }
  ];

  return (
    <section className="bg-gradient-to-r from-[#131313] to-reelblack-50 pt-16 pb-20 lg:pt-28 lg:pb-32 overflow-hidden relative">
      {/* Background decorative elements with animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-reelred-500/15 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-reelblack-100 blur-3xl animate-pulse-slow animation-delay-1000"></div>
        <div className="absolute top-2/3 left-1/3 w-40 h-40 rounded-full bg-[#131313]/10 blur-2xl animate-pulse-slow animation-delay-2000 border border-white/10"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            {/* Floating decorative elements */}
            <FloatingElement
              delay={0.5}
              className="absolute -top-10 -left-10 w-20 h-20 opacity-20 hidden lg:block"
              animationType="float"
              duration={6}
            >
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#FF1493" d="M40.8,-62.2C52.9,-56.3,62.2,-44.3,68.1,-30.8C74,-17.3,76.5,-2.3,73.6,11.5C70.7,25.2,62.4,37.8,51.6,47.4C40.8,57,27.5,63.7,13.5,67.2C-0.5,70.7,-15.2,71,-28.2,66.2C-41.2,61.3,-52.5,51.3,-60.2,39C-67.9,26.7,-72,12.1,-71.6,-2.3C-71.2,-16.7,-66.3,-30.9,-57.4,-41.4C-48.5,-51.9,-35.6,-58.7,-22.8,-63.5C-10,-68.3,2.7,-71.1,16.1,-69.7C29.5,-68.3,43.6,-62.7,40.8,-62.2Z" transform="translate(100 100)" />
              </svg>
            </FloatingElement>

            <FloatingElement
              delay={1.2}
              className="absolute -bottom-16 -right-8 w-16 h-16 opacity-20 hidden lg:block"
              animationType="rotate"
              duration={8}
            >
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#9932CC" d="M47.7,-73.2C62.1,-66.3,74.5,-53.9,79.8,-39.2C85.2,-24.5,83.5,-7.4,79.9,8.5C76.3,24.4,70.8,39.2,61.2,51.5C51.5,63.8,37.7,73.7,22.2,78.3C6.7,82.9,-10.5,82.3,-25.7,76.9C-40.9,71.5,-54.1,61.3,-64.1,48.4C-74.1,35.5,-80.9,19.8,-82.1,3.5C-83.3,-12.8,-78.9,-29.8,-69.4,-43.2C-59.9,-56.6,-45.3,-66.5,-30.5,-73.1C-15.7,-79.7,-0.8,-83.1,13.4,-81.2C27.6,-79.3,55.2,-72.1,47.7,-73.2Z" transform="translate(100 100)" />
              </svg>
            </FloatingElement>

            <FloatingElement
              animationType="slide-up"
              className="relative"
            >
              <h1 className="heading-xl mb-8 relative text-center">
                <TypingAnimation texts={typingTexts} />
              </h1>
            </FloatingElement>
          </div>

          <FloatingElement
            animationType="slide-up"
            delay={0.2}
            className="relative"
          >
            <p className="text-xl mb-8 text-white/80 max-w-3xl mx-auto leading-relaxed text-center">
              Providing a dedicated, exclusive, and conversion-focused on-screen presence that helps your brand tell stories audiences remember and that drive results.
            </p>
          </FloatingElement>

          {/* Feature highlights */}
          <FloatingElement
            animationType="slide-up"
            delay={0.3}
            className="mb-10"
          >
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {features.slice(0, 3).map((feature, index) => (
                <div key={index} className="flex items-center bg-[#131313]/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-none border border-white/10">
                  <span className="text-reelred-500 mr-2">{feature.icon}</span>
                  <span className="text-white/80 font-medium text-sm">{feature.text}</span>
                </div>
              ))}
            </div>
          </FloatingElement>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <FloatingElement
              animationType="slide-up"
              delay={0.4}
              hoverEffect={true}
            >
              <Link
                to="/contact#contact-form"
                className="button-primary text-lg px-8 py-4"
                onClick={(e) => {
                  // If already on contact page, scroll to form
                  if (window.location.pathname === '/contact') {
                    e.preventDefault();
                    const formSection = document.getElementById('contact-form');
                    if (formSection) {
                      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }
                }}
              >
                Book ReelFace <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FloatingElement>

            <FloatingElement
              animationType="slide-up"
              delay={0.5}
              hoverEffect={true}
            >
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSffgPVOUdU0g9-Fzo2N16GFUGvLmtNDJ9SlWKlwj5oB4a_y6g/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary text-lg px-8 py-4 inline-flex items-center"
              >
                Become a Face Partner <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </FloatingElement>

          </div>

          {/* Tech icons grid */}
          <FloatingElement
            animationType="slide-up"
            delay={0.6}
            className="mb-8"
          >
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4 max-w-2xl mx-auto">
              {techIcons.map((tech, index) => (
                <FloatingElement
                  key={index}
                  animationType="float"
                  delay={0.7 + index * 0.1}
                  duration={4 + index * 0.5}
                  className={`${tech.bgColor} p-3 rounded-none ${tech.color} hover:scale-110 transition-transform duration-300 cursor-pointer`}
                >
                  {tech.icon}
                </FloatingElement>
              ))}
            </div>
          </FloatingElement>

          {/* Animated Hexagon Network - Centered */}
          <FloatingElement
            animationType="slide-up"
            delay={0.8}
            className="flex justify-center"
          >
            <div className="relative h-[200px] w-full max-w-lg">
              <HexagonNetwork width={500} height={200} nodeCount={20} className="opacity-60" />
            </div>
          </FloatingElement>
        </div>
      </div>

      {/* Scroll indicator */}
      <FloatingElement
        animationType="bounce-vertical"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-[#a5a5a5]"
      >
        <span className="text-sm font-medium mb-2">Scroll Down</span>
        <ChevronDown className="h-5 w-5" />
      </FloatingElement>
    </section>
  );
};

export default Hero;
