import { motion } from "motion/react";
import { Mail, MessageSquare, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500 mb-4 block">Connection</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 leading-tight">
            ESTABLISH <span className="text-gradient">CONTACT</span>
          </h1>
          <p className="text-white/40 max-w-md text-lg leading-relaxed mb-12">
            Whether you are looking for a bespoke piece or have inquiries about our vault, our team is ready to assist.
          </p>

          <div className="space-y-8">
            <ContactInfo icon={<Mail className="text-orange-500" />} label="Digital Transmission" value="micoyvan26@gmail.com" />
            <ContactInfo icon={<MessageSquare className="text-orange-500" />} label="Live Terminal" value="+250725813902" />
            <ContactInfo icon={<MapPin className="text-orange-500" />} label="The Vault" value="World Wide" />
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="glass p-10 md:p-16 rounded-[3rem] border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent shadow-[0_40px_80px_rgba(0,0,0,0.4)]"
        >
          <form className="space-y-6">
            <div className="space-y-1">
               <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Identity</label>
               <input type="text" placeholder="YOUR NAME" className="w-full glass-dark rounded-2xl px-6 py-4 text-xs font-mono tracking-widest outline-none focus:border-white/10" />
            </div>
            <div className="space-y-1">
               <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Signal Address</label>
               <input type="email" placeholder="YOUR@EMAIL.COM" className="w-full glass-dark rounded-2xl px-6 py-4 text-xs font-mono tracking-widest outline-none focus:border-white/10" />
            </div>
            <div className="space-y-1">
               <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Transmission Message</label>
               <textarea rows={5} placeholder="WHAT IS ON YOUR MIND?" className="w-full glass-dark rounded-3xl px-6 py-4 text-xs font-mono tracking-widest outline-none focus:border-white/10" />
            </div>
            <button className="w-full py-6 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-orange-500 hover:text-white transition-all shadow-xl">
               Send Transmission <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function ContactInfo({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="p-4 glass rounded-full group-hover:bg-white/10 transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">{label}</p>
        <p className="font-mono text-sm tracking-tight">{value}</p>
      </div>
    </div>
  );
}
