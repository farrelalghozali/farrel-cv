import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, CheckCircle, Award, ShieldCheck, Download, ExternalLink, Cpu } from 'lucide-react';
import { Certificate } from '../types';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!certificate) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Content Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-slate-950/60 hover:bg-slate-950 text-slate-400 hover:text-white rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Left Side: Original Certificate Image Display */}
          <div className="w-full md:w-1/2 bg-slate-950 p-6 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-slate-800/80 overflow-y-auto no-scrollbar">
            <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest mb-3 flex items-center gap-1.5 font-bold">
              <Award className="h-3.5 w-3.5 animate-pulse" /> Dokumen Sertifikat Asli
            </span>
            
            {/* Actual Certificate Image Frame */}
            <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-2 relative overflow-hidden flex flex-col justify-center items-center shadow-2xl">
              {certificate.image ? (
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="w-full h-auto max-h-[45vh] md:max-h-[55vh] object-contain rounded-xl hover:scale-[1.02] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-slate-500 gap-2">
                  <Award className="h-12 w-12 text-slate-700" />
                  <span className="text-xs font-mono">Belum ada gambar sertifikat</span>
                </div>
              )}
            </div>

            {/* Verification label */}
            <p className="text-[11px] font-mono text-slate-500 mt-4 text-center leading-relaxed flex items-center gap-1.5 justify-center">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Dokumen Digital Asli Terverifikasi Kredensial</span>
            </p>
          </div>

          {/* Right Side: Certificate Specifications and Details */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
            <div>
              {/* Category and Year badges */}
              <div className="flex items-center space-x-2.5 mb-4">
                <span className="text-xs font-mono font-semibold text-cyan-400 bg-cyan-950/50 px-2.5 py-1 rounded-md border border-cyan-800/30">
                  {certificate.category}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-800/50 px-2.5 py-1 rounded-md border border-slate-700/30 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {certificate.year}
                </span>
              </div>

              {/* Title and Event info */}
              <h3 className="font-display font-bold text-2xl text-white tracking-tight mb-2">
                {certificate.title}
              </h3>
              
              <div className="space-y-1.5 mb-5">
                <p className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Award className="h-4.5 w-4.5 text-cyan-500" />
                  <span>{certificate.event}</span>
                </p>
                <p className="text-xs text-slate-400 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-500" />
                  <span>Diselenggarakan oleh {certificate.institution}</span>
                </p>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">
                    Deskripsi Pencapaian:
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-800/50">
                    {certificate.description}
                  </p>
                </div>

                {/* Technical checklist */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-bold">
                    Keahlian & Teknologi yang Diterapkan:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {certificate.technicalDetails.map((tech, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                        <span className="text-xs font-mono text-slate-300">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action buttons */}
            <div className="border-t border-slate-800/60 pt-5 mt-6 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center text-xs text-slate-500 font-mono gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Dokumen Terverifikasi Kredensial</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
