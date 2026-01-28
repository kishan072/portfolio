import { motion } from "framer-motion";
import { GlitchText } from "@/components/GlitchText";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useSubmitContact } from "@/hooks/use-contact";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const mutation = useSubmitContact();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    mutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message Transmitted",
          description: "Your signal has been received successfully.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Transmission Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <div className="min-h-screen px-4 md:px-24 pt-32 pb-12 overflow-y-auto flex flex-col md:flex-row gap-12">
      <div className="w-full md:w-1/2 space-y-8">
        <div>
          <GlitchText text="INITIATE" className="text-5xl md:text-7xl font-display font-bold text-white block" />
          <GlitchText text="CONTACT" className="text-5xl md:text-7xl font-display font-bold text-primary block" />
        </div>
        
        <p className="text-xl text-muted-foreground font-light">
          Have a project in mind? Let's build something chaotic and beautiful together.
        </p>

        <div className="space-y-4 font-mono text-sm border-t border-white/10 pt-8">
          <div className="flex items-center gap-4 text-white">
            <span className="text-secondary w-24">EMAIL:</span>
            <a href="mailto:kishansshetty72@gmail.com" className="hover:text-primary transition-colors">kishansshetty72@gmail.com</a>
          </div>
          <div className="flex items-center gap-4 text-white">
            <span className="text-secondary w-24">PHONE:</span>
            <span className="text-white">+91 8105825414</span>
          </div>
          <div className="flex items-center gap-4 text-white">
            <span className="text-secondary w-24">GITHUB:</span>
            <a href="https://github.com/KishanShetty" className="hover:text-primary transition-colors">KishanShetty</a>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full md:w-1/2 bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
          <Send className="w-32 h-32 text-white" />
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-xs font-mono text-secondary uppercase tracking-wider">Identity</label>
            <input
              {...form.register("name")}
              className="w-full bg-background/50 border border-white/10 rounded p-4 text-white focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(255,30,173,0.3)] transition-all placeholder:text-white/20"
              placeholder="ENTER NAME"
            />
            {form.formState.errors.name && (
              <span className="text-red-500 text-xs font-mono">{form.formState.errors.name.message}</span>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-secondary uppercase tracking-wider">Frequency</label>
            <input
              {...form.register("email")}
              className="w-full bg-background/50 border border-white/10 rounded p-4 text-white focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(255,30,173,0.3)] transition-all placeholder:text-white/20"
              placeholder="ENTER EMAIL"
            />
            {form.formState.errors.email && (
              <span className="text-red-500 text-xs font-mono">{form.formState.errors.email.message}</span>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-secondary uppercase tracking-wider">Transmission</label>
            <textarea
              {...form.register("message")}
              rows={5}
              className="w-full bg-background/50 border border-white/10 rounded p-4 text-white focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(255,30,173,0.3)] transition-all placeholder:text-white/20 resize-none"
              placeholder="TYPE YOUR MESSAGE..."
            />
            {form.formState.errors.message && (
              <span className="text-red-500 text-xs font-mono">{form.formState.errors.message.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full py-4 bg-primary text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Transmitting...
              </>
            ) : (
              "Send Transmission"
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
