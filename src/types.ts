export interface Certificate {
  id: string;
  title: string;
  event: string;
  institution: string;
  badge: 'Juara 1' | 'Juara 2' | 'Peserta' | 'Pemateri' | 'Workshop';
  badgeColor: string;
  year: string;
  category: 'Competition' | 'Workshop' | 'Design' | 'Engineering';
  description: string;
  image: string;
  technicalDetails: string[];
}

export interface Skill {
  name: string;
  level: number; // percentage 0-100
  category: 'PLC' | 'HMI/SCADA' | 'Electrical' | 'Others';
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  features: string[];
}

export interface Profile {
  name: string;
  categoryLabel: string;
  title: string;
  intro: string;
  aboutHeader: string;
  aboutSubHeader: string;
  aboutPara1: string;
  aboutPara2: string;
  aboutPara3: string;
  avatarUrl?: string;
}

