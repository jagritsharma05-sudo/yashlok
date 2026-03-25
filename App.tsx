/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Home, Stethoscope, MapPin, Calendar, Star, Phone, MessageCircle, Clock, Navigation, ChevronRight, X, CheckCircle2, Camera, Mail, ShieldCheck, Award, Users, ThumbsUp, Quote, Facebook, Instagram, Twitter, ArrowRight } from 'lucide-react';

interface Service {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  price?: string;
}

const SERVICES: Service[] = [
  {
    id: 1,
    title: "Dental Implants",
    description: "Permanent, natural-looking replacements for missing teeth.",
    longDescription: "Restore your smile and chewing function with our premium dental implants. We use biocompatible titanium posts that integrate with your bone, topped with custom-crafted porcelain crowns that match your natural teeth perfectly.",
    image: "/2025-10-05-4.jpg",
    price: "Consultation Required"
  },
  {
    id: 2,
    title: "Wisdom Tooth Removal",
    description: "Painless and safe extraction of impacted wisdom teeth.",
    longDescription: "Our specialized surgical team ensures a comfortable and safe wisdom tooth extraction process. We use advanced imaging and sedation options to minimize discomfort and promote rapid healing.",
    image: "/2025-10-05-3.jpg",
    price: "Consultation Required"
  },
  {
    id: 3,
    title: "Jaw Surgery (Maxillofacial)",
    description: "Expert corrective jaw surgery for functional and aesthetic harmony.",
    longDescription: "We specialize in complex orthognathic (jaw) surgeries to correct misalignments, improve chewing and breathing, and enhance facial symmetry. Our advanced techniques ensure optimal functional and aesthetic outcomes.",
    image: "/2025-10-05-3.jpg",
    price: "Consultation Required"
  },
  {
    id: 4,
    title: "Smile Design",
    description: "Comprehensive cosmetic makeovers for a perfect smile.",
    longDescription: "Transform your appearance with our custom smile design services. We combine veneers, whitening, and contouring to create a harmonious, confident smile tailored to your unique facial features.",
    image: "/2025-12-21.jpg",
    price: "Consultation Required"
  },
  {
    id: 5,
    title: "Root Canal Treatment (RCT)",
    description: "Painless RCT procedures to save your natural teeth.",
    longDescription: "Our advanced Root Canal Treatment (RCT) uses rotary endodontics for precision and speed. We focus on a completely painless experience, using high-quality sealants to ensure long-term success and tooth preservation.",
    image: "/2025-10-05.png",
    price: "Consultation Required"
  },
  {
    id: 6,
    title: "Braces & Aligners",
    description: "Orthodontic solutions for perfectly straight teeth.",
    longDescription: "We offer both traditional metal braces and modern clear aligners to correct crowding, gaps, and bite issues. Suitable for both children and adults seeking a perfectly aligned smile.",
    image: "/2025-12-12.jpg",
    price: "Consultation Required"
  },
  {
    id: 7,
    title: "Full Mouth Rehabilitation",
    description: "Complete restoration of your oral health and function.",
    longDescription: "For patients with extensive dental issues, we provide full mouth rehabilitation. This comprehensive approach combines various treatments to rebuild your smile, restoring both function and aesthetics.",
    image: "/2025-10-05-4.jpg",
    price: "Consultation Required"
  },
  {
    id: 8,
    title: "Facial Trauma Treatment",
    description: "Expert care for facial injuries and fractures.",
    longDescription: "Our maxillofacial surgical team is highly trained in managing and treating facial trauma. We provide immediate and reconstructive care for jaw fractures, dental injuries, and soft tissue lacerations.",
    image: "/2025-10-05-3.jpg",
    price: "Consultation Required"
  }
];

type Page = 'home' | 'services' | 'map' | 'book' | 'gallery';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingStep, setBookingStep] = useState(1); // 1: Form, 2: Success
  const [showGallery, setShowGallery] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<string>('General Consultation');
  
  // Form states
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');

  const handleBookNow = (serviceName?: string) => {
    if (serviceName) setPreSelectedService(serviceName);
    setCurrentPage('book');
    setBookingStep(1);
  };

  const submitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I would like to book an appointment.\n\nName: ${bookingName}\nPhone: ${bookingPhone}\nService: ${preSelectedService}\nPreferred Date: ${bookingDate}\nPreferred Time: ${bookingTime}`;
    const whatsappUrl = `https://wa.me/918319323797?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setBookingStep(2);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            {/* Hero Section */}
            <section id="home" className="px-6 pt-8 pb-10 max-w-7xl mx-auto">
              <div className="mb-6 relative rounded-[2.5rem] overflow-hidden shadow-2xl group cursor-pointer" onClick={() => handleBookNow('General Consultation')}>
                <img 
                  src="/2025-10-05-1.webp" 
                  alt="Yashlok Dental Clinic Exterior" 
                  className="w-full h-[400px] md:h-[600px] object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                   <div className="flex items-center gap-2 mb-4 bg-white/10 backdrop-blur-md w-max px-4 py-2 rounded-full border border-white/20">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-black text-white tracking-widest uppercase">Indore's Finest</span>
                  </div>
                  <h2 className="text-4xl font-black text-white leading-tight mb-4 tracking-tighter">Your Smile, <br/>Our Masterpiece</h2>
                  <p className="text-gray-300 text-sm font-light leading-relaxed max-w-xs mb-6">
                    Advanced dental solutions with a touch of luxury and care.
                  </p>
                  <button className="bg-trust-teal text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-trust-teal/30 active:scale-95 transition-all">
                    Explore Clinic
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Stats */}
            <section className="py-10 bg-trust-teal text-white my-8">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
                <div>
                  <h4 className="text-4xl font-black mb-1">4.9</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Google Rating</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black mb-1">5,000+</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Happy Patients</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black mb-1">10+</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black mb-1">100%</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Satisfaction</p>
                </div>
              </div>
            </section>

            {/* Meet the Doctor - Moved up for better visibility */}
            <section id="about" className="px-6 py-12 bg-gray-50 max-w-7xl mx-auto rounded-[2.5rem] my-6">
               <div className="flex items-center gap-2 mb-6">
                 <div className="h-1 w-8 bg-trust-teal rounded-full"></div>
                 <h3 className="text-2xl font-bold text-charcoal tracking-tight">Our Expert Directors</h3>
               </div>
                <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
                  <div className="relative w-full md:w-1/2">
                    <img 
                      src="/2025-10-05.png" 
                      alt="Dr. Akshat Lahoti and Dr. Ayushi Rathi" 
                      className="w-full h-80 md:h-[500px] object-cover rounded-2xl object-top shadow-lg"
                    />
                    <div className="absolute -bottom-4 -right-4 bg-trust-teal text-white p-4 rounded-2xl shadow-xl">
                      <p className="text-xs font-bold uppercase tracking-widest">Specialists</p>
                      <p className="text-xl font-black">MDS Qualified</p>
                    </div>
                  </div>
                  <div className="w-full md:w-1/2">
                    <h4 className="text-3xl font-bold text-charcoal mb-2">Dr. Akshat & Dr. Ayushi</h4>
                    <p className="text-trust-teal font-bold text-lg mb-6">Oral & Maxillofacial Surgery | Prosthodontics</p>
                    <p className="text-base font-light text-gray-600 leading-relaxed mb-6">
                      Led by Dr. Akshat Lahoti (Maxillofacial Surgeon) and Dr. Ayushi Rathi L. (Prosthodontist & Implantologist), our center provides the highest quality dental and surgical care. We specialize in complex jaw surgeries, facial trauma, premium dental implants, and full mouth rehabilitation to transform smiles and restore function in Indore.
                    </p>
                    <button onClick={() => handleBookNow('Consultation')} className="bg-charcoal text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all">
                      Consult Now
                    </button>
                  </div>
                </div>
            </section>

            {/* The Clinic (Gallery) */}
            <section className="py-12 bg-white max-w-7xl mx-auto">
              <div className="flex justify-between items-end px-6 mb-8">
                <div>
                  <div className="h-1 w-8 bg-trust-teal rounded-full mb-2"></div>
                  <h3 className="text-2xl font-bold text-charcoal tracking-tight">The Clinic</h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-trust-teal text-[10px] font-black uppercase tracking-widest bg-trust-teal/10 px-3 py-1 rounded-full">
                    National Average
                  </div>
                  <button 
                    onClick={() => setCurrentPage('gallery')}
                    className="text-trust-teal text-[10px] font-black uppercase tracking-widest bg-trust-teal/10 px-3 py-1 rounded-full"
                  >
                    View All
                  </button>
                </div>
              </div>
              <div className="flex gap-4 overflow-x-auto hide-scrollbar px-6 pb-4 snap-x snap-mandatory">
                <div className="snap-center shrink-0">
                  <img src="/2025-10-05-1.jpg" alt="Clinic Exterior" className="w-80 h-56 object-cover rounded-[2rem] shadow-md cursor-pointer" onClick={() => setCurrentPage('gallery')} />
                  <p className="mt-2 text-center text-xs text-gray-400 font-light">Clinic Exterior</p>
                </div>
                <div className="snap-center shrink-0">
                  <img src="/2025-10-05.png" alt="Patient Care" className="w-80 h-56 object-cover rounded-[2rem] shadow-md cursor-pointer" onClick={() => setCurrentPage('gallery')} />
                  <p className="mt-2 text-center text-xs text-gray-400 font-light">Patient Consultation</p>
                </div>
                <div className="snap-center shrink-0">
                  <img src="/2025-10-05-3.jpg" alt="Doctor" className="w-80 h-56 object-cover rounded-[2rem] shadow-md cursor-pointer" onClick={() => setCurrentPage('gallery')} />
                  <p className="mt-2 text-center text-xs text-gray-400 font-light">Surgical Excellence</p>
                </div>
                <div className="snap-center shrink-0">
                  <img src="/2025-12-06.jpg" alt="Modern Clinic" className="w-80 h-56 object-cover rounded-[2rem] shadow-md cursor-pointer" onClick={() => setCurrentPage('gallery')} />
                  <p className="mt-2 text-center text-xs text-gray-400 font-light">Modern Treatment Room</p>
                </div>
                <div className="snap-center shrink-0">
                  <img src="/2025-10-05-2.jpg" alt="Clinic Area" className="w-80 h-56 object-cover rounded-[2rem] shadow-md cursor-pointer" onClick={() => setCurrentPage('gallery')} />
                  <p className="mt-2 text-center text-xs text-gray-400 font-light">Comfortable Reception</p>
                </div>
              </div>
            </section>

            {/* Premium Services Section */}
            <section className="px-6 py-12 bg-white max-w-7xl mx-auto">
              <div className="flex items-center gap-2 mb-8">
                <div className="h-1 w-8 bg-trust-teal rounded-full"></div>
                <h3 className="text-2xl font-bold text-charcoal tracking-tight">Premium Services</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SERVICES.slice(0, 3).map(service => (
                  <div key={service.id} className="bg-gray-50 rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer" onClick={() => { setSelectedService(service); setCurrentPage('services'); }}>
                    <div className="h-48 overflow-hidden">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-charcoal mb-2">{service.title}</h4>
                      <p className="text-gray-500 text-sm font-light line-clamp-2 mb-4">{service.description}</p>
                      <span className="text-trust-teal text-xs font-bold uppercase tracking-widest flex items-center gap-1">Learn More <ChevronRight className="w-3 h-3" /></span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button onClick={() => setCurrentPage('services')} className="bg-trust-teal/10 text-trust-teal px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-trust-teal hover:text-white transition-all">
                  View All Services
                </button>
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="px-6 py-16 bg-gray-50">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <h3 className="text-3xl font-black text-charcoal tracking-tight mb-4">Why Choose Yashlok Dental Face and Jaw Surgery Centre?</h3>
                  <p className="text-gray-500 max-w-2xl mx-auto">We combine state-of-the-art technology with compassionate care to deliver the best dental and surgical experience in Indore.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-16 h-16 bg-trust-teal/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <ShieldCheck className="w-8 h-8 text-trust-teal" />
                    </div>
                    <h4 className="text-xl font-bold text-charcoal mb-3">Advanced Technology</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Equipped with the latest dental technology for precise diagnostics and painless treatments.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-16 h-16 bg-trust-teal/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Users className="w-8 h-8 text-trust-teal" />
                    </div>
                    <h4 className="text-xl font-bold text-charcoal mb-3">Expert Team</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Led by our expert maxillofacial surgeon, our team ensures you receive the highest standard of care.</p>
                  </div>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-16 h-16 bg-trust-teal/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <ThumbsUp className="w-8 h-8 text-trust-teal" />
                    </div>
                    <h4 className="text-xl font-bold text-charcoal mb-3">Strict Sterilization</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">We follow international protocols for hygiene and sterilization to guarantee your safety.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Patient Testimonials */}
            <section className="px-6 py-16 bg-white max-w-7xl mx-auto">
              <div className="flex items-center gap-2 mb-8">
                <div className="h-1 w-8 bg-trust-teal rounded-full"></div>
                <h3 className="text-2xl font-bold text-charcoal tracking-tight">Patient Stories</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Rahul Verma", text: "Got my wisdom tooth extracted here. The process was completely painless and the recovery was very quick. Highly recommend!", rating: 5 },
                  { name: "Sneha Gupta", text: "Excellent clinic for dental implants. The doctor explained the entire procedure and made me feel very comfortable.", rating: 5 },
                  { name: "Amit Sharma", text: "Best maxillofacial surgeon in Indore. Very professional, clean clinic, and great staff. Truly a 5-star experience.", rating: 5 }
                ].map((review, i) => (
                  <div key={i} className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 relative">
                    <Quote className="absolute top-6 right-6 w-8 h-8 text-gray-200" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, j) => <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                    </div>
                    <p className="text-gray-600 italic text-sm mb-6 leading-relaxed">"{review.text}"</p>
                    <h5 className="font-bold text-charcoal">- {review.name}</h5>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA Banner */}
            <section className="px-6 py-12 max-w-7xl mx-auto">
              <div className="bg-trust-teal rounded-[3rem] p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80')] opacity-10 mix-blend-overlay object-cover"></div>
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6">Ready for a Brighter Smile?</h2>
                  <p className="text-white/80 max-w-xl mx-auto mb-8 text-lg">Book your consultation today and take the first step towards perfect dental health.</p>
                  <button onClick={() => handleBookNow()} className="bg-white text-trust-teal px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto">
                    Schedule Appointment <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </section>

            {/* The 'Midnight' Advantage & Timings */}
            <section className="bg-charcoal py-12 px-6 my-8 max-w-7xl mx-auto rounded-[2.5rem] shadow-2xl">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                {/* Left Side: Emergency Hook */}
                <div className="lg:w-1/3 text-center lg:text-left">
                  <div className="bg-trust-teal/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                    <Clock className="w-10 h-10 text-trust-teal" />
                  </div>
                  <h3 className="text-sm font-black text-trust-teal uppercase tracking-[0.2em] mb-3">Emergency Ready</h3>
                  <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">Open Late.<br/>Here For You.</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Dental emergencies don't wait for regular business hours. That's why we are open daily until 9 PM to keep your family's smiles safe.
                  </p>
                </div>
                
                {/* Right Side: Systematic Timings */}
                <div className="lg:w-2/3 w-full">
                  <div className="bg-white/5 rounded-3xl p-6 md:p-8 border border-white/10">
                    <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
                      <Calendar className="w-6 h-6 text-trust-teal" />
                      <h4 className="text-xl font-bold text-white">Weekly Schedule</h4>
                    </div>
                    
                    <div className="space-y-4">
                      {/* Regular Days */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                        <span className="text-white font-bold mb-2 md:mb-0">Monday - Sunday</span>
                        <div className="flex gap-4 text-sm">
                          <span className="bg-charcoal px-3 py-1 rounded-lg text-gray-300 border border-white/10">Open Daily</span>
                          <span className="bg-charcoal px-3 py-1 rounded-lg text-gray-300 border border-white/10">Closes at 9:00 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* About Us Section */}
            <section className="px-6 py-12 bg-white max-w-7xl mx-auto">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-1 w-8 bg-trust-teal rounded-full"></div>
                <h3 className="text-2xl font-bold text-charcoal tracking-tight">About Us</h3>
              </div>
              <div className="space-y-6">
                <p className="text-gray-600 font-light leading-relaxed">
                  Established as a premier dental institution in Indore, Yashlok Dental Face and Jaw Surgery Centre has built a sterling reputation for excellence. We are recognized for our commitment to advanced medical protocols, ethical practices, and patient-first care.
                </p>
                <p className="text-gray-600 font-light leading-relaxed">
                  Our facility is equipped with state-of-the-art diagnostic and surgical technology, ensuring that every treatment—from routine care to complex maxillofacial procedures—meets the highest international standards of safety and precision.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-sky-blue p-4 rounded-2xl">
                    <h4 className="font-bold text-trust-teal text-lg mb-1">Our Vision</h4>
                    <p className="text-xs text-gray-500">To be the most trusted name in family dentistry.</p>
                  </div>
                  <div className="bg-sky-blue p-4 rounded-2xl">
                    <h4 className="font-bold text-trust-teal text-lg mb-1">Our Values</h4>
                    <p className="text-xs text-gray-500">Integrity, Precision, and Patient Comfort.</p>
                  </div>
                </div>
              </div>
            </section>

          </>
        );
      case 'gallery':
        return (
          <div className="px-6 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
            <div className="mb-10">
              <h2 className="text-4xl font-black text-charcoal tracking-tighter mb-2">The Clinic Gallery</h2>
              <p className="text-gray-400 font-medium">A glimpse into our world of care</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px]">
              {/* 1. Patient Consultation - Large */}
              <div className="md:col-span-2 md:row-span-2 bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100 group relative overflow-hidden">
                <div className="w-full h-full relative overflow-hidden rounded-[1.5rem]">
                  <img src="/2025-10-05.png" alt="Patient Consultation" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent pointer-events-none"></div>
                  <p className="absolute bottom-6 left-6 text-white font-bold text-lg tracking-wide z-10">Patient Consultation</p>
                </div>
              </div>
              
              {/* 2. Expert Care */}
              <div className="md:col-span-1 md:row-span-1 bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100 group relative overflow-hidden">
                <div className="w-full h-full relative overflow-hidden rounded-[1.5rem]">
                  <img src="/2025-10-05-3.jpg" alt="Surgical Excellence" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent pointer-events-none"></div>
                  <p className="absolute bottom-6 left-6 text-white font-bold tracking-wide z-10">Surgical Excellence</p>
                </div>
              </div>
              
              {/* 3. Modern Treatment Room */}
              <div className="md:col-span-1 md:row-span-1 bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100 group relative overflow-hidden">
                <div className="w-full h-full relative overflow-hidden rounded-[1.5rem]">
                  <img src="/2025-12-06.jpg" alt="Modern Treatment Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent pointer-events-none"></div>
                  <p className="absolute bottom-6 left-6 text-white font-bold tracking-wide z-10">Modern Treatment Room</p>
                </div>
              </div>
              
              {/* 4. Advanced Equipment */}
              <div className="md:col-span-1 md:row-span-1 bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100 group relative overflow-hidden">
                <div className="w-full h-full relative overflow-hidden rounded-[1.5rem]">
                  <img src="/2025-10-05-2.jpg" alt="Comfortable Reception" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent pointer-events-none"></div>
                  <p className="absolute bottom-6 left-6 text-white font-bold tracking-wide z-10">Comfortable Reception</p>
                </div>
              </div>
              
              {/* 5. Sterilization Zone */}
              <div className="md:col-span-2 md:row-span-1 bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100 group relative overflow-hidden">
                <div className="w-full h-full relative overflow-hidden rounded-[1.5rem]">
                  <img src="/2025-10-05-1.jpg" alt="Clinic Exterior" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent pointer-events-none"></div>
                  <p className="absolute bottom-6 left-6 text-white font-bold tracking-wide z-10">Clinic Exterior</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setCurrentPage('home')}
              className="w-full mt-10 bg-charcoal text-white font-bold py-5 rounded-2xl active:scale-95 transition-transform shadow-xl"
            >
              Return Home
            </button>
          </div>
        );
      case 'services':
        return (
          <div className="px-6 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
            <div className="mb-10">
              <h2 className="text-4xl font-black text-charcoal tracking-tighter mb-2">Our Services</h2>
              <p className="text-gray-400 font-medium">Advanced dental solutions for your family</p>
            </div>
            
            <div className="grid gap-8">
              {SERVICES.map((service) => (
                <div key={service.id} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                  <div className="relative h-64 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                      <span className="bg-trust-teal text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full">
                        {service.price}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-charcoal mb-3">{service.title}</h3>
                    <p className="text-gray-500 font-light leading-relaxed mb-6">
                      {service.longDescription}
                    </p>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleBookNow(service.title)}
                        className="flex-1 bg-trust-teal text-white font-bold py-4 rounded-2xl shadow-lg shadow-trust-teal/20 active:scale-95 transition-transform"
                      >
                        Book Now
                      </button>
                      <button 
                        onClick={() => setSelectedService(service)}
                        className="bg-gray-50 text-charcoal font-bold px-6 py-4 rounded-2xl border border-gray-100 active:scale-95 transition-transform"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'map':
        return (
          <div className="px-6 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-4xl font-black text-charcoal tracking-tighter mb-2">Find Us</h2>
              <p className="text-gray-400 font-medium">Visit us in the heart of Gurugram</p>
            </div>

            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100">
              <div className="h-[400px] w-full bg-gray-100 relative">
                <iframe 
                  src="https://maps.google.com/maps?q=Yashlok+Dental+Clinic+Sudama+Nagar+Indore&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy"
                  title="Clinic Location"
                  className="absolute inset-0"
                ></iframe>
              </div>
              <div className="p-8">
                <div className="flex items-start gap-4 mb-8">
                  <div className="bg-trust-teal/10 p-3 rounded-2xl">
                    <MapPin className="w-6 h-6 text-trust-teal" />
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal text-lg mb-1">Clinic Address</h4>
                    <p className="text-gray-500 font-light leading-relaxed">
                      2335E, Sudama Nagar Service Rd, Sector E, Sudama Nagar, Indore, Madhya Pradesh 452009
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-sm font-bold text-charcoal">083193 23797</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Hours</p>
                    <p className="text-sm font-bold text-charcoal">Open Daily - Closes at 9 PM</p>
                  </div>
                </div>

                <a 
                  href="https://maps.app.goo.gl/FWxTv6woQYLesqwM8" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full bg-charcoal text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-transform"
                >
                  <Navigation className="w-5 h-5" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        );
      case 'book':
        return (
          <div className="px-6 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
            <div className="mb-10">
              <h2 className="text-4xl font-black text-charcoal tracking-tighter mb-2">Book Visit</h2>
              <p className="text-gray-400 font-medium">Reserve your slot with Dr. Ritika</p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-gray-100">
              {bookingStep === 1 ? (
                <form onSubmit={submitBooking} className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Patient Name</label>
                      <input required type="text" value={bookingName} onChange={(e) => setBookingName(e.target.value)} placeholder="Full Name" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-trust-teal/10 focus:border-trust-teal transition-all" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Phone Number</label>
                      <input required type="tel" value={bookingPhone} onChange={(e) => setBookingPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-trust-teal/10 focus:border-trust-teal transition-all" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Preferred Date</label>
                      <input required type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-trust-teal/10 focus:border-trust-teal transition-all text-gray-700" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Preferred Time Slot</label>
                      <select required value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-trust-teal/10 focus:border-trust-teal transition-all text-gray-700 appearance-none">
                        <option value="" disabled>Select a time slot</option>
                        <option value="Morning">Morning</option>
                        <option value="Afternoon">Afternoon</option>
                        <option value="Evening">Evening</option>
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" className="w-full bg-trust-teal text-white font-black py-5 rounded-2xl shadow-xl shadow-trust-teal/30 active:scale-95 transition-all mt-4 uppercase tracking-widest">
                    Confirm Request
                  </button>
                  
                  <p className="text-[10px] text-center text-gray-400 font-medium">
                    By clicking confirm, you agree to receive a call from our clinic coordinator.
                  </p>
                </form>
              ) : (
                <div className="text-center py-12 animate-in zoom-in-95 duration-500">
                  <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-3xl font-black text-charcoal mb-4 tracking-tight">Request Sent!</h3>
                  <p className="text-gray-500 font-light mb-8 leading-relaxed">
                    Thank you for choosing Yashlok Dental Face and Jaw Surgery Centre. Please select how you would like to receive your confirmation:
                  </p>
                  
                  <div className="grid gap-4 mb-10">
                    <a 
                      href="mailto:aisharma2027@gmail.com?subject=Appointment Confirmation Request"
                      className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100 hover:border-trust-teal transition-all group"
                    >
                      <div className="bg-white p-3 rounded-xl shadow-sm group-hover:bg-trust-teal group-hover:text-white transition-colors">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Confirm via</p>
                        <p className="text-sm font-bold text-charcoal">Email</p>
                      </div>
                    </a>

                    <a 
                      href="tel:08319323797"
                      className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100 hover:border-trust-teal transition-all group"
                    >
                      <div className="bg-white p-3 rounded-xl shadow-sm group-hover:bg-trust-teal group-hover:text-white transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Confirm via</p>
                        <p className="text-sm font-bold text-charcoal">Phone Call</p>
                      </div>
                    </a>

                    <a 
                      href="https://wa.me/918319323797?text=I%20just%20booked%20an%20appointment%20on%20your%20website.%20Please%20confirm."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100 hover:border-trust-teal transition-all group"
                    >
                      <div className="bg-white p-3 rounded-xl shadow-sm group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Confirm via</p>
                        <p className="text-sm font-bold text-charcoal">WhatsApp</p>
                      </div>
                    </a>
                  </div>

                  <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 mb-10 text-left">
                    <div className="flex items-center gap-4 mb-4">
                      <img src="/2025-10-05.png" alt="Expert Surgeons" className="w-16 h-16 object-cover rounded-xl shadow-sm" />
                      <div>
                        <h4 className="font-bold text-charcoal">Yashlok Dental Team</h4>
                        <p className="text-trust-teal text-xs font-bold">MDS Specialists</p>
                      </div>
                    </div>
                    <p className="text-xs font-light text-gray-600 leading-relaxed">
                      Dedicated to providing the highest quality dental and surgical care with a gentle, patient-centric approach. Specializing in complex jaw surgeries, facial trauma, and premium dental implants to transform smiles and restore function in Indore.
                    </p>
                  </div>

                  <button 
                    onClick={() => {
                      setCurrentPage('home');
                      setBookingStep(1);
                    }}
                    className="w-full bg-charcoal text-white font-bold py-5 rounded-2xl active:scale-95 transition-transform shadow-xl"
                  >
                    Return Home
                  </button>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-charcoal pb-32 font-sans selection:bg-trust-teal selection:text-white">
      
      {/* Top Bar Header */}
      <div className="bg-charcoal text-white py-3 px-6 flex justify-center items-center border-b border-white/5">
        <a href="tel:08319323797" className="flex items-center gap-2 hover:text-trust-teal transition-colors">
          <Phone className="w-4 h-4 text-trust-teal" /> 
          <span className="text-sm font-black text-white tracking-widest uppercase">Call Now: 083193 23797</span>
        </a>
      </div>

      {/* Main Header */}
      <header className="pt-4 pb-4 px-6 sticky top-0 bg-white/95 backdrop-blur-xl z-40 border-b border-gray-100 flex justify-between items-center shadow-sm">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 48 48" className="w-10 h-10 md:w-12 md:h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 6H26C37.0457 6 46 14.9543 46 26C46 37.0457 37.0457 46 26 46H12V6Z" fill="currentColor" className="text-trust-teal/10" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
                <path d="M25 18V34M17 26H33" stroke="currentColor" className="text-charcoal" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="flex flex-col justify-center">
                <h1 className="text-xl md:text-2xl font-black text-charcoal leading-none tracking-tight">
                  YASHLOK DENTAL
                </h1>
                <p className="text-[10px] md:text-[11px] font-black tracking-[0.25em] text-trust-teal uppercase mt-1 leading-none">
                  FACE & JAW SURGERY
                </p>
              </div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => setCurrentPage('home')} className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentPage === 'home' ? 'text-trust-teal' : 'text-gray-500 hover:text-charcoal'}`}>Home</button>
            <button onClick={() => setCurrentPage('services')} className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentPage === 'services' ? 'text-trust-teal' : 'text-gray-500 hover:text-charcoal'}`}>Services</button>
            <button onClick={() => setCurrentPage('gallery')} className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentPage === 'gallery' ? 'text-trust-teal' : 'text-gray-500 hover:text-charcoal'}`}>Gallery</button>
            <button onClick={() => setCurrentPage('map')} className={`text-sm font-bold uppercase tracking-widest transition-colors ${currentPage === 'map' ? 'text-trust-teal' : 'text-gray-500 hover:text-charcoal'}`}>Location</button>
            <button onClick={() => setCurrentPage('book')} className="bg-charcoal text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-trust-teal transition-colors">Book Now</button>
          </nav>
        </div>
      </header>

      <main>
        {renderPage()}
      </main>

      {/* Comprehensive Footer (Only on Home) */}
      {currentPage === 'home' && (
        <footer className="bg-charcoal text-white px-6 pt-16 pb-12 mt-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <svg viewBox="0 0 48 48" className="w-10 h-10 md:w-12 md:h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 6H26C37.0457 6 46 14.9543 46 26C46 37.0457 37.0457 46 26 46H12V6Z" fill="currentColor" className="text-trust-teal opacity-20" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/>
                      <path d="M25 18V34M17 26H33" stroke="currentColor" className="text-white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <div className="flex flex-col justify-center">
                      <h2 className="text-2xl font-black tracking-tighter leading-none text-white">YASHLOK DENTAL</h2>
                      <p className="text-[10px] font-black tracking-[0.25em] text-trust-teal uppercase mt-1 leading-none">FACE & JAW SURGERY</p>
                    </div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                  Premium dental and surgical care in Indore. We combine advanced technology with a gentle touch to give you the perfect smile.
                </p>
                <div className="flex items-center gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-trust-teal transition-colors"><Facebook className="w-4 h-4" /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-trust-teal transition-colors"><Instagram className="w-4 h-4" /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-trust-teal transition-colors"><Twitter className="w-4 h-4" /></a>
                </div>
              </div>
              
              <div>
                <h4 className="font-black text-trust-teal mb-6 uppercase tracking-[0.2em] text-[10px]">Quick Links</h4>
                <ul className="space-y-4 text-sm text-gray-300 font-bold">
                  <li><button onClick={() => setCurrentPage('home')} className="hover:text-trust-teal transition-colors">Home</button></li>
                  <li><button onClick={() => setCurrentPage('services')} className="hover:text-trust-teal transition-colors">Our Services</button></li>
                  <li><button onClick={() => setCurrentPage('gallery')} className="hover:text-trust-teal transition-colors">Clinic Gallery</button></li>
                  <li><button onClick={() => setCurrentPage('book')} className="hover:text-trust-teal transition-colors">Book Appointment</button></li>
                </ul>
              </div>

              <div>
                <h4 className="font-black text-trust-teal mb-6 uppercase tracking-[0.2em] text-[10px]">Working Hours</h4>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex justify-between border-b border-white/10 pb-2"><span>Monday - Sunday</span> <span className="font-bold text-white text-right">Open Daily<br/>Closes at 9 PM</span></li>
                  <li className="flex justify-between pt-2 text-trust-teal font-bold"><span>Emergency</span> <span>Available</span></li>
                </ul>
              </div>

              <div>
                <h4 className="font-black text-trust-teal mb-6 uppercase tracking-[0.2em] text-[10px]">Contact Us</h4>
                <ul className="space-y-4 text-sm text-gray-300 font-bold mb-6">
                  <li className="flex items-center gap-3 hover:text-trust-teal transition-colors cursor-pointer">
                    <Phone className="w-4 h-4 text-trust-teal" /> 083193 23797
                  </li>
                  <li className="flex items-center gap-3 hover:text-trust-teal transition-colors cursor-pointer">
                    <Mail className="w-4 h-4 text-trust-teal" /> contact@yashlokdental.com
                  </li>
                  <li className="flex items-start gap-3 text-xs text-gray-400 font-light leading-relaxed">
                    <MapPin className="w-5 h-5 text-trust-teal shrink-0" />
                    2335E, Sudama Nagar Service Rd, Sector E, Sudama Nagar, Indore, Madhya Pradesh 452009
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">&copy; {new Date().getFullYear()} Yashlok Dental Face and Jaw Surgery Centre. All rights reserved.</p>
              <div className="flex gap-4 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
                <a href="#" className="hover:text-gray-400">Privacy Policy</a>
                <a href="#" className="hover:text-gray-400">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile-First Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 bg-charcoal/95 backdrop-blur-xl rounded-[2.5rem] py-4 px-8 z-50 shadow-2xl border border-white/5">
        <div className="flex justify-between items-center">
          <button 
            onClick={() => setCurrentPage('home')}
            className={`flex flex-col items-center gap-1.5 transition-all ${currentPage === 'home' ? 'text-trust-teal scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Home className="w-6 h-6" />
            <span className="text-[9px] font-black uppercase tracking-widest">Home</span>
          </button>
          
          <button 
            onClick={() => setCurrentPage('services')}
            className={`flex flex-col items-center gap-1.5 transition-all ${currentPage === 'services' ? 'text-trust-teal scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Stethoscope className="w-6 h-6" />
            <span className="text-[9px] font-black uppercase tracking-widest">Services</span>
          </button>
          
          <button 
            onClick={() => setCurrentPage('map')}
            className={`flex flex-col items-center gap-1.5 transition-all ${currentPage === 'map' ? 'text-trust-teal scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <MapPin className="w-6 h-6" />
            <span className="text-[9px] font-black uppercase tracking-widest">Map</span>
          </button>
          
          <button 
            onClick={() => setCurrentPage('book')}
            className={`flex flex-col items-center gap-1.5 transition-all ${currentPage === 'book' ? 'text-trust-teal scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Calendar className="w-6 h-6" />
            <span className="text-[9px] font-black uppercase tracking-widest">Book</span>
          </button>
        </div>
      </nav>
      <a 
        href="https://wa.me/918319323797?text=Hello,%20I%20would%20like%20to%20book%20an%20appointment." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 bg-[#25D366] text-white p-3 rounded-full shadow-lg shadow-[#25D366]/30 hover:scale-110 active:scale-95 transition-all z-40 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-8 h-8 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

    </div>
  );
}
