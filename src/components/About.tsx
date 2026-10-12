import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-20 lg:py-24 bg-darkgray relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-5xl">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-5 max-w-[340px] md:max-w-none mx-auto w-full relative"
          >
            <div className="relative z-10 rounded-[2px] overflow-hidden border border-white/10 shadow-2xl aspect-[4/5]">
              <img 
                src="/images/director.jpg" 
                alt="Jacob Aubrey Ray Steers - Licensed Builder & Founder of Aubreys Building" 
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply"></div>
            </div>
            {/* Decorative Gold Frame */}
            <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-full h-full border-2 border-gold/20 -z-10 rounded-[2px]"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="md:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-gold"></span>
              <span className="text-gold text-xs font-bold tracking-[0.25em] uppercase">Master Carpenter & Founder</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Square, Level <span className="text-gold">& Plumb.</span>
            </h2>

            <div className="relative pl-5 border-l-2 border-gold/30">
              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-sans font-light tracking-wide italic">
                "I think some people are born to do certain things. Before I began my apprenticeship with my old man I asked him 'How am I supposed to figure all this out?' He said 'It'll just come to you one day, and then you'll understand.' Square, Level & Plumb he would always say and it really is that simple. My mission is to bring that same simplicity to your experience with us. Plan - Start - Finish & we worry about the in between."
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-white font-black tracking-widest uppercase text-sm mb-0.5">JACOB AUBREY RAY STEERS</div>
                <div className="text-gold font-bold text-xs tracking-widest uppercase">Licensed Builder & Founder</div>
              </div>
              <div className="text-xs font-mono tracking-wider text-white/40 uppercase">
                Sheffield, Tasmania
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Subtle Background Architectural Framing Texture */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.03] mix-blend-overlay pointer-events-none -z-0"
        style={{ backgroundImage: "url('/images/luxury-estate-framing.png')" }}
      />
      
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -z-0"></div>
    </section>
  );
};

export default About;
