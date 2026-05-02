import Image from "next/image";
import { Home as HomeIcon, Sofa, Plug, Hammer, Package, Building2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-zinc-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Image src="/logo.png" alt="Triple Edge Disposal" width={200} height={60} className="h-12 w-auto" />
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-zinc-300 hover:text-lime-400 transition-colors font-medium">Services</a>
            <a href="#about" className="text-zinc-300 hover:text-lime-400 transition-colors font-medium">About</a>
            <a href="#contact" className="text-zinc-300 hover:text-lime-400 transition-colors font-medium">Contact</a>
            <a href="#quote" className="bg-gradient-to-b from-lime-400 to-lime-600 text-black font-bold px-6 py-3 uppercase tracking-wider hover:from-lime-300 hover:to-lime-500 transition-all">
              Get Quote
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23a3e635" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <Image src="/logo.png" alt="Triple Edge Disposal" width={500} height={150} className="mx-auto mb-8 w-full max-w-lg" />
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-wide" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Fast. Efficient. <span className="text-lime-400">Done Right.</span>
          </h1>
          <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto">
            The Treasure Coast's Premier Disposal & Junk Removal Service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#quote" className="bg-gradient-to-b from-lime-400 to-lime-600 text-black font-bold px-8 py-4 text-lg uppercase tracking-wider hover:from-lime-300 hover:to-lime-500 transition-all shadow-lg hover:shadow-lime-500/30">
              Get Free Quote
            </a>
            <a href="tel:555-123-4567" className="border-2 border-lime-500 text-lime-400 font-bold px-8 py-4 text-lg uppercase tracking-wider hover:bg-lime-500/10 transition-all">
              Call Now
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 uppercase" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Our <span className="text-lime-400">Services</span>
          </h2>
          <p className="text-zinc-400 text-center mb-16 max-w-2xl mx-auto">We handle all types of junk removal with speed and professionalism</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Residential Cleanouts", desc: "Garage, basement, attic, and whole-home cleanouts", Icon: HomeIcon },
              { title: "Furniture Removal", desc: "Old couches, mattresses, tables, and more", Icon: Sofa },
              { title: "Appliance Hauling", desc: "Refrigerators, washers, dryers, and other appliances", Icon: Plug },
              { title: "Construction Debris", desc: "Post-renovation cleanup and debris removal", Icon: Hammer },
              { title: "Estate Cleanouts", desc: "Respectful and efficient estate clearing services", Icon: Package },
              { title: "Commercial Services", desc: "Office cleanouts and business junk removal", Icon: Building2 },
            ].map((service, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 p-8 hover:border-lime-500/50 transition-all group hover:bg-zinc-800/50">
                <service.Icon className="w-12 h-12 text-lime-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2 uppercase" style={{ fontFamily: 'Oswald, sans-serif' }}>{service.title}</h3>
                <p className="text-zinc-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 uppercase" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Meet The <span className="text-lime-400">Team</span>
          </h2>
          <p className="text-zinc-400 text-center mb-16 max-w-2xl mx-auto">
            Triple Edge Disposal was founded by three buddies with a simple mission: deliver fast, efficient junk removal with exceptional customer service.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: "Derek", role: "Co-Founder", desc: "" },
              { name: "Holden", role: "Co-Founder", desc: "" },
              { name: "Tyler", role: "Co-Founder", desc: "" },
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-lime-400 to-lime-600 rounded-full flex items-center justify-center">
                  <span className="text-5xl font-bold text-black" style={{ fontFamily: 'Oswald, sans-serif' }}>{member.name[0]}</span>
                </div>
                <h3 className="text-2xl font-bold text-white uppercase" style={{ fontFamily: 'Oswald, sans-serif' }}>{member.name}</h3>
                <p className="text-lime-400 font-medium mb-2">{member.role}</p>
                <p className="text-zinc-400">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 uppercase" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Why <span className="text-lime-400">Choose Us</span>
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Same Day Service", value: "24HR", desc: "Fast response times" },
              { title: "Upfront Pricing", value: "$0", desc: "No hidden fees ever" },
              { title: "Eco-Friendly", value: "70%", desc: "Items recycled or donated" },
              { title: "Satisfaction", value: "100%", desc: "Guaranteed results" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-lime-400 mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>{stat.value}</div>
                <h3 className="text-xl font-bold text-white uppercase mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>{stat.title}</h3>
                <p className="text-zinc-400">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 id="quote" className="text-4xl md:text-5xl font-bold text-center mb-4 uppercase" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Get Your <span className="text-lime-400">Free Quote</span>
            </h2>
            <p className="text-zinc-400 text-center mb-12">Tell us about your junk removal needs and we&apos;ll get back to you ASAP</p>

            <form className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="Your Name" className="bg-zinc-800 border border-zinc-700 px-4 py-4 text-white placeholder-zinc-500 focus:border-lime-500 focus:outline-none transition-colors" />
              <input type="email" placeholder="Email Address" className="bg-zinc-800 border border-zinc-700 px-4 py-4 text-white placeholder-zinc-500 focus:border-lime-500 focus:outline-none transition-colors" />
              <input type="tel" placeholder="Phone Number" className="bg-zinc-800 border border-zinc-700 px-4 py-4 text-white placeholder-zinc-500 focus:border-lime-500 focus:outline-none transition-colors" />
              <input type="text" placeholder="Zip Code" className="bg-zinc-800 border border-zinc-700 px-4 py-4 text-white placeholder-zinc-500 focus:border-lime-500 focus:outline-none transition-colors" />
              <textarea placeholder="Describe your junk removal needs..." rows={4} className="md:col-span-2 bg-zinc-800 border border-zinc-700 px-4 py-4 text-white placeholder-zinc-500 focus:border-lime-500 focus:outline-none transition-colors resize-none" />
              <button type="submit" className="md:col-span-2 bg-gradient-to-b from-lime-400 to-lime-600 text-black font-bold px-8 py-4 text-lg uppercase tracking-wider hover:from-lime-300 hover:to-lime-500 transition-all shadow-lg hover:shadow-lime-500/30">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Image src="/logo.png" alt="Triple Edge Disposal" width={150} height={45} className="h-10 w-auto" />
            <div className="flex items-center gap-6 text-zinc-400">
              <a href="tel:555-123-4567" className="hover:text-lime-400 transition-colors">555-123-4567</a>
              <a href="mailto:info@tripleedgedisposal.com" className="hover:text-lime-400 transition-colors">info@tripleedgedisposal.com</a>
            </div>
          </div>
          <div className="text-center text-zinc-600 mt-8 text-sm">
            © 2026 Triple Edge Disposal. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
