import React from 'react';
import { motion } from 'motion/react';
import { Award, Trophy, Star, ShieldAlert, Calendar, MapPin } from 'lucide-react';
import { Certificate } from '../types';

interface CertificateCardProps {
  key?: string;
  certificate: Certificate;
  index: number;
  onClick: (certificate: Certificate) => void;
}

export default function CertificateCard({ certificate, index, onClick }: CertificateCardProps) {
  // Select appropriate icon
  const getIcon = (badge: string) => {
    switch (badge) {
      case 'Juara 1':
        return <Trophy className="h-5 w-5 text-amber-400" />;
      case 'Juara 2':
        return <Trophy className="h-5 w-5 text-slate-300" />;
      case 'Pemateri':
        return <Star className="h-5 w-5 text-purple-400" />;
      default:
        return <Award className="h-5 w-5 text-cyan-400" />;
    }
  };

  return (
    <motion.div
      id={`certificate-card-${certificate.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      onClick={() => onClick(certificate)}
      className="group relative project-card rounded-2xl p-5 sm:p-6 cursor-pointer overflow-hidden flex flex-col justify-between"
    >
      {/* Decorative Blueprint Background on Hover */}
      <div className="absolute inset-0 bg-radial-gradient from-cyan-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Top Section */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-mono text-xs font-semibold text-slate-400">{certificate.year}</span>
          </div>
          
          {/* Badge */}
          <span className={`text-[11px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-gradient-to-r shadow-sm ${certificate.badgeColor}`}>
            {certificate.badge}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-semibold text-lg sm:text-xl text-slate-100 group-hover:text-cyan-300 transition-colors duration-300 mb-2">
          {certificate.title}
        </h3>
        
        {/* Event */}
        <p className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-1.5">
          {getIcon(certificate.badge)}
          <span>{certificate.event}</span>
        </p>

        {/* Institution */}
        <p className="text-xs text-slate-400 mb-4 flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-slate-500" />
          <span>{certificate.institution}</span>
        </p>
      </div>

      {/* Bottom Technical Snippet */}
      <div className="border-t border-slate-800/60 pt-4 mt-2">
        <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-wider block mb-1.5 font-semibold">
          Keahlian Utama:
        </span>
        <div className="flex flex-wrap gap-1">
          {certificate.technicalDetails.slice(0, 2).map((detail, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono bg-slate-950 text-slate-300 px-2 py-0.5 rounded border border-slate-800/40"
            >
              {detail}
            </span>
          ))}
          {certificate.technicalDetails.length > 2 && (
            <span className="text-[10px] font-mono text-slate-500 px-1 py-0.5">
              +{certificate.technicalDetails.length - 2} lagi
            </span>
          )}
        </div>
      </div>

      {/* Modern Card Action Indicator */}
      <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
        <span className="text-xs font-mono text-cyan-400 flex items-center gap-1 font-semibold">
          Detail &rarr;
        </span>
      </div>
    </motion.div>
  );
}
