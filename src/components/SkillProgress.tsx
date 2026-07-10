import React, { ComponentType } from 'react';
import { motion } from 'motion/react';
import { Cpu, Monitor, Zap, Activity, Wrench, Wind, Palette, Network } from 'lucide-react';
import { Skill } from '../types';

interface SkillProgressProps {
  key?: string;
  skill: Skill;
  index: number;
}

// Icon mapper for safety and TS compliance
const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Cpu,
  Monitor,
  Zap,
  Activity,
  Wrench,
  Wind,
  Palette,
  Network
};

export default function SkillProgress({ skill, index }: SkillProgressProps) {
  const IconComponent = iconMap[skill.iconName] || Cpu;

  return (
    <motion.div
      id={`skill-item-${index}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-slate-900/40 border border-slate-800/50 p-4 rounded-xl hover:border-slate-700/60 transition-colors duration-300 shadow-md group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-slate-800/80 rounded-lg text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300">
            <IconComponent className="h-5 w-5" />
          </div>
          <span className="font-display font-medium text-slate-200 text-sm sm:text-base group-hover:text-white transition-colors">
            {skill.name}
          </span>
        </div>
        <span className="font-mono text-xs font-semibold text-cyan-400 bg-cyan-950/50 px-2 py-1 rounded border border-cyan-800/30">
          {skill.level}%
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full skill-bar">
        {/* Animated Progress Bar */}
        <motion.div
          id={`skill-bar-${index}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeInOut', delay: 0.1 }}
          className="skill-progress"
        />
      </div>
    </motion.div>
  );
}
