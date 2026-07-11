import React, { useState, useEffect } from 'react';
import { 
  signInWithPopup,
  GoogleAuthProvider,
  signOut, 
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { 
  getCertificates, saveCertificate, removeCertificate,
  getSkills, saveSkill, removeSkill,
  getProjects, saveProject, removeProject,
  getProfile, saveProfile
} from '../lib/db-service';
import { Certificate, Skill, Project, Profile } from '../types';
import { 
  LogIn, LogOut, Plus, Trash2, Edit2, Save, X, 
  Award, BookOpen, Briefcase, Key, RefreshCw, Eye, User as UserIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ImageUploader from './ImageUploader';
import heroAvatar from '../assets/images/automation_hero_avatar_1783681900506.jpg';

interface AdminPanelProps {
  onClose: () => void;
  onDataChange: () => void;
}

export default function AdminPanel({ onClose, onDataChange }: AdminPanelProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  
  // Active Management Tab
  const [activeTab, setActiveTab] = useState<'projects' | 'certificates' | 'skills' | 'profile'>('projects');
  
  // Dynamic Data Lists
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileForm, setProfileForm] = useState<Profile | null>(null);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  // Form Editor States
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [originalSkillName, setOriginalSkillName] = useState<string>('');

  // Track auth state
  useEffect(() => {
    if (!auth) {
      setAuthError('Firebase Authentication tidak terkonfigurasi atau gagal diinisialisasi.');
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser && currentUser.email !== 'farelalghozali46@gmail.com') {
        if (auth) await signOut(auth);
        setUser(null);
        setAuthError('Akses ditolak. Hanya akun farelalghozali46@gmail.com yang memiliki hak akses administrator.');
        setLoading(false);
        return;
      }
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        loadAllData();
      }
    });
    return unsubscribe;
  }, []);

  const loadAllData = async () => {
    setDataLoading(true);
    try {
      const [p, c, s, prof] = await Promise.all([
        getProjects(),
        getCertificates(),
        getSkills(),
        getProfile()
      ]);
      setProjects(p);
      setCertificates(c);
      setSkills(s);
      setProfile(prof);
      setProfileForm(prof);
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setDataLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) {
      setAuthError('Firebase Authentication tidak terkonfigurasi atau gagal diinisialisasi.');
      return;
    }
    setAuthError('');
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;
      if (loggedUser.email !== 'farelalghozali46@gmail.com') {
        if (auth) await signOut(auth);
        setUser(null);
        setAuthError('Akses ditolak. Hanya akun farelalghozali46@gmail.com yang memiliki hak akses administrator.');
      }
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Gagal login menggunakan Google.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    setLoading(true);
    try {
      await signOut(auth);
      setEditingProject(null);
      setEditingCert(null);
      setEditingSkill(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- CRUD Actions: Projects ---
  const handleAddProject = () => {
    setEditingProject({
      id: 'p_' + Date.now(),
      title: '',
      description: '',
      tags: [],
      image: 'https://picsum.photos/seed/' + Math.floor(Math.random() * 1000) + '/600/400',
      features: []
    });
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    try {
      await saveProject(editingProject);
      await loadAllData();
      onDataChange();
      setEditingProject(null);
    } catch (error) {
      alert('Gagal menyimpan proyek: ' + error);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus proyek ini?')) return;
    try {
      await removeProject(id);
      await loadAllData();
      onDataChange();
    } catch (error) {
      alert('Gagal menghapus proyek: ' + error);
    }
  };

  // --- CRUD Actions: Certificates ---
  const handleAddCert = () => {
    setEditingCert({
      id: 'c_' + Date.now(),
      title: '',
      event: '',
      institution: '',
      badge: 'Peserta',
      badgeColor: 'from-blue-400 to-indigo-600 shadow-blue-500/20 text-white',
      year: new Date().getFullYear().toString(),
      category: 'Competition',
      description: '',
      image: 'https://picsum.photos/seed/' + Math.floor(Math.random() * 1000) + '/600/400',
      technicalDetails: []
    });
  };

  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert) return;
    try {
      await saveCertificate(editingCert);
      await loadAllData();
      onDataChange();
      setEditingCert(null);
    } catch (error) {
      alert('Gagal menyimpan sertifikat: ' + error);
    }
  };

  const handleDeleteCert = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus sertifikat ini?')) return;
    try {
      await removeCertificate(id);
      await loadAllData();
      onDataChange();
    } catch (error) {
      alert('Gagal menghapus sertifikat: ' + error);
    }
  };

  // --- CRUD Actions: Skills ---
  const handleAddSkill = () => {
    setOriginalSkillName('');
    setEditingSkill({
      name: '',
      level: 80,
      category: 'PLC',
      iconName: 'Cpu'
    });
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;
    try {
      await saveSkill(editingSkill, originalSkillName || undefined);
      await loadAllData();
      onDataChange();
      setEditingSkill(null);
    } catch (error) {
      alert('Gagal menyimpan skill: ' + error);
    }
  };

  const handleDeleteSkill = async (name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus skill "${name}"?`)) return;
    try {
      await removeSkill(name);
      await loadAllData();
      onDataChange();
    } catch (error) {
      alert('Gagal menghapus skill: ' + error);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm) return;
    setIsSavingProfile(true);
    try {
      await saveProfile(profileForm);
      setProfile(profileForm);
      onDataChange();
      alert('Deskripsi profil berhasil disimpan!');
    } catch (error) {
      alert('Gagal menyimpan profil: ' + error);
    } finally {
      setIsSavingProfile(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header bar */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-cyan-950 border border-cyan-800 rounded-xl text-cyan-400">
              <Key className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-white">Console Admin Portofolio</h2>
              <p className="text-xs text-slate-400 font-mono">Status: {user ? `Terhubung (${user.email})` : 'Butuh Otentikasi'}</p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Auth Gate Screen */}
        {!user ? (
          <div className="p-6 flex-grow flex flex-col items-center justify-center max-w-md mx-auto w-full py-12">
            <div className="w-full bg-slate-900/50 p-8 rounded-2xl border border-slate-800 shadow-xl text-center">
              <h3 className="text-xl font-display font-bold text-white mb-2">
                Masuk ke Panel Kontrol
              </h3>
              <p className="text-xs text-slate-400 font-mono mb-6">
                Gunakan Google Sign-In untuk otentikasi admin
              </p>

              {authError && (
                <div className="mb-6 p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs rounded-xl font-mono text-left">
                  {authError}
                </div>
              )}

              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all cursor-pointer shadow-lg disabled:opacity-50"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.472 0-6.29-2.818-6.29-6.29 0-3.472 2.818-6.29 6.29-6.29 1.506 0 2.88.533 3.962 1.41l3.11-3.11C18.88 1.545 15.772 1 12.24 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.898 0 10.873-4.24 10.873-11.24 0-.768-.078-1.5-.214-1.955H12.24z"
                  />
                </svg>
                {loading ? 'Menghubungkan...' : 'Masuk dengan Google'}
              </button>
              
              <p className="text-[10px] text-slate-500 mt-6 font-mono">
                Catatan: Hanya administrator resmi (farelalghozali46@gmail.com) yang dapat melakukan perubahan data.
              </p>
            </div>
          </div>
        ) : (
          /* Real Admin Dashboard screen */
          <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Controls */}
            <div className="w-full md:w-64 bg-slate-950 p-4 border-r border-slate-800 flex flex-col justify-between">
              <div className="space-y-1.5">
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 px-3 mb-2 font-bold">Kategori Data</p>
                
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === 'projects' 
                      ? 'bg-cyan-950/50 text-cyan-400 border border-cyan-800/30' 
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Briefcase className="h-4 w-4" />
                  <span>Kelola Proyek ({projects.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('certificates')}
                  className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === 'certificates' 
                      ? 'bg-cyan-950/50 text-cyan-400 border border-cyan-800/30' 
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Award className="h-4 w-4" />
                  <span>Sertifikat ({certificates.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('skills')}
                  className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === 'skills' 
                      ? 'bg-cyan-950/50 text-cyan-400 border border-cyan-800/30' 
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Keahlian / Skills ({skills.length})</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('profile');
                    if (profile) setProfileForm({ ...profile });
                  }}
                  className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === 'profile' 
                      ? 'bg-cyan-950/50 text-cyan-400 border border-cyan-800/30' 
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <UserIcon className="h-4 w-4" />
                  <span>Edit Teks Deskripsi</span>
                </button>
              </div>

              <div className="pt-4 border-t border-slate-800 mt-4 md:mt-0 space-y-2">
                <button
                  onClick={loadAllData}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-850 text-slate-300 rounded-xl text-xs font-mono transition-colors border border-slate-800 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  Segarkan Data
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-950/40 hover:bg-red-950/60 text-red-400 hover:text-red-300 rounded-xl text-xs font-mono transition-colors border border-red-900/30 cursor-pointer"
                >
                  <LogOut className="h-3 w-3" />
                  Log Out
                </button>
              </div>
            </div>

            {/* Main Editor Work Area */}
            <div className="flex-grow p-6 overflow-y-auto bg-slate-900/50">
              
              {dataLoading ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400 space-y-3 font-mono text-sm">
                  <RefreshCw className="h-6 w-6 animate-spin text-cyan-400" />
                  <span>Memuat data dari Firestore...</span>
                </div>
              ) : (
                <div>
                  
                  {/* TAB: PROJECTS */}
                  {activeTab === 'projects' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-display font-bold text-white">Semua Proyek</h3>
                          <p className="text-xs text-slate-400">Total {projects.length} proyek tersimpan di database.</p>
                        </div>
                        <button
                          onClick={handleAddProject}
                          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Plus className="h-4 w-4" /> Tambah Proyek
                        </button>
                      </div>

                      {editingProject ? (
                        /* Project form */
                        <form onSubmit={handleSaveProject} className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
                          <h4 className="text-sm font-mono text-cyan-400 uppercase font-bold tracking-wider">
                            {editingProject.id.startsWith('p_') ? 'Tambah Proyek Baru' : 'Edit Detail Proyek'}
                          </h4>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">ID Proyek</label>
                              <input
                                type="text"
                                required
                                disabled={!editingProject.id.startsWith('p_')}
                                value={editingProject.id}
                                onChange={(e) => setEditingProject({...editingProject, id: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono disabled:opacity-55"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Judul Proyek</label>
                              <input
                                type="text"
                                required
                                value={editingProject.title}
                                onChange={(e) => setEditingProject({...editingProject, title: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">Deskripsi Ringkas</label>
                            <textarea
                              required
                              rows={2}
                              value={editingProject.description}
                              onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                            />
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Tags (pisahkan dengan koma)</label>
                              <input
                                type="text"
                                value={editingProject.tags.join(', ')}
                                onChange={(e) => setEditingProject({
                                  ...editingProject, 
                                  tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                                })}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                                placeholder="Omron, Conveyor, HMI"
                              />
                            </div>
                            
                            <div className="border border-slate-800/60 bg-slate-950/40 p-4 rounded-2xl">
                              <ImageUploader
                                currentImageUrl={editingProject.image}
                                folderPath="projects"
                                onUploadComplete={(url) => setEditingProject({ ...editingProject, image: url })}
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">URL Gambar (Manual / Cadangan)</label>
                              <input
                                type="text"
                                value={editingProject.image}
                                onChange={(e) => setEditingProject({...editingProject, image: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">Fitur Utama (satu per baris)</label>
                            <textarea
                              rows={3}
                              value={editingProject.features.join('\n')}
                              onChange={(e) => setEditingProject({
                                ...editingProject, 
                                features: e.target.value.split('\n').map(line => line.trim()).filter(Boolean)
                              })}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                              placeholder="Contoh:&#10;Penyortiran berkecepatan tinggi&#10;Koneksi Modbus TCP"
                            />
                          </div>

                          <div className="flex justify-end gap-2 pt-2 border-t border-slate-900">
                            <button
                              type="button"
                              onClick={() => setEditingProject(null)}
                              className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-medium text-xs px-3 py-2 rounded-xl border border-slate-800 cursor-pointer"
                            >
                              Batal
                            </button>
                            <button
                              type="submit"
                              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Save className="h-3.5 w-3.5" /> Simpan
                            </button>
                          </div>
                        </form>
                      ) : null}

                      <div className="grid grid-cols-1 gap-3">
                        {projects.map((proj) => (
                          <div 
                            key={proj.id}
                            className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center space-x-3 min-w-0">
                              <img 
                                src={proj.image} 
                                alt={proj.title} 
                                className="w-12 h-12 rounded-lg object-cover border border-slate-850 flex-shrink-0"
                              />
                              <div className="min-w-0">
                                <h4 className="text-xs font-bold text-white truncate">{proj.title}</h4>
                                <p className="text-[10px] text-slate-500 font-mono truncate">{proj.tags.join(', ')}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <button
                                onClick={() => setEditingProject(proj)}
                                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                title="Edit"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProject(proj.id)}
                                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                title="Hapus"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB: CERTIFICATES */}
                  {activeTab === 'certificates' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-display font-bold text-white">Koleksi Sertifikat</h3>
                          <p className="text-xs text-slate-400">Total {certificates.length} sertifikat tersimpan di database.</p>
                        </div>
                        <button
                          onClick={handleAddCert}
                          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Plus className="h-4 w-4" /> Tambah Sertifikat
                        </button>
                      </div>

                      {editingCert ? (
                        /* Certificate form */
                        <form onSubmit={handleSaveCert} className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
                          <h4 className="text-sm font-mono text-cyan-400 uppercase font-bold tracking-wider">
                            {editingCert.id.startsWith('c_') ? 'Tambah Sertifikat Baru' : 'Edit Sertifikat'}
                          </h4>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">ID Kredensial</label>
                              <input
                                type="text"
                                required
                                disabled={!editingCert.id.startsWith('c_')}
                                value={editingCert.id}
                                onChange={(e) => setEditingCert({...editingCert, id: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono disabled:opacity-55"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Nama Sertifikat</label>
                              <input
                                type="text"
                                required
                                value={editingCert.title}
                                onChange={(e) => setEditingCert({...editingCert, title: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Event / Kompetisi</label>
                              <input
                                type="text"
                                required
                                value={editingCert.event}
                                onChange={(e) => setEditingCert({...editingCert, event: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Institusi / Penyelenggara</label>
                              <input
                                type="text"
                                required
                                value={editingCert.institution}
                                onChange={(e) => setEditingCert({...editingCert, institution: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Tahun</label>
                              <input
                                type="text"
                                required
                                value={editingCert.year}
                                onChange={(e) => setEditingCert({...editingCert, year: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Badge Teks</label>
                              <input
                                type="text"
                                required
                                value={editingCert.badge}
                                onChange={(e) => setEditingCert({...editingCert, badge: e.target.value as any})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                                placeholder="Juara 1, Peserta"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Kategori</label>
                              <select
                                value={editingCert.category}
                                onChange={(e) => setEditingCert({...editingCert, category: e.target.value as any})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                              >
                                <option value="Competition">Competition</option>
                                <option value="Workshop">Workshop</option>
                                <option value="Design">Design</option>
                                <option value="Engineering">Engineering</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Kombinasi Badge Gradient</label>
                              <input
                                type="text"
                                required
                                value={editingCert.badgeColor}
                                onChange={(e) => setEditingCert({...editingCert, badgeColor: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono text-[10px]"
                                placeholder="from-amber-400 to-yellow-600..."
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Rincian Teknis (pisahkan dengan koma)</label>
                              <input
                                type="text"
                                value={editingCert.technicalDetails.join(', ')}
                                onChange={(e) => setEditingCert({
                                  ...editingCert, 
                                  technicalDetails: e.target.value.split(',').map(item => item.trim()).filter(Boolean)
                                })}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                                placeholder="PLC Omron, Wiring Panel, K3..."
                              />
                            </div>

                            <div className="border border-slate-800/60 bg-slate-950/40 p-4 rounded-2xl">
                              <ImageUploader
                                currentImageUrl={editingCert.image}
                                folderPath="certificates"
                                onUploadComplete={(url) => setEditingCert({ ...editingCert, image: url })}
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">URL Gambar Sertifikat (Manual / Cadangan)</label>
                              <input
                                type="text"
                                required
                                value={editingCert.image}
                                onChange={(e) => setEditingCert({...editingCert, image: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">Deskripsi Aktivitas / Kompetisi</label>
                            <textarea
                              required
                              rows={3}
                              value={editingCert.description}
                              onChange={(e) => setEditingCert({...editingCert, description: e.target.value})}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                            />
                          </div>

                          <div className="flex justify-end gap-2 pt-2 border-t border-slate-900">
                            <button
                              type="button"
                              onClick={() => setEditingCert(null)}
                              className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-medium text-xs px-3 py-2 rounded-xl border border-slate-800 cursor-pointer"
                            >
                              Batal
                            </button>
                            <button
                              type="submit"
                              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Save className="h-3.5 w-3.5" /> Simpan
                            </button>
                          </div>
                        </form>
                      ) : null}

                      <div className="grid grid-cols-1 gap-3">
                        {certificates.map((cert) => (
                          <div 
                            key={cert.id}
                            className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center space-x-3 min-w-0">
                              <img 
                                src={cert.image} 
                                alt={cert.title} 
                                className="w-12 h-12 rounded-lg object-cover border border-slate-850 flex-shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center space-x-1.5">
                                  <h4 className="text-xs font-bold text-white truncate">{cert.title}</h4>
                                  <span className="px-1.5 py-0.5 text-[8px] bg-slate-900 text-cyan-400 font-mono rounded border border-slate-800">{cert.badge}</span>
                                </div>
                                <p className="text-[10px] text-slate-500 font-mono truncate">{cert.institution} &bull; {cert.year}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <button
                                onClick={() => setEditingCert(cert)}
                                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                title="Edit"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteCert(cert.id)}
                                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                title="Hapus"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB: SKILLS */}
                  {activeTab === 'skills' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-display font-bold text-white">Daftar Keahlian</h3>
                          <p className="text-xs text-slate-400">Total {skills.length} spesialisasi tersimpan di database.</p>
                        </div>
                        <button
                          onClick={handleAddSkill}
                          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Plus className="h-4 w-4" /> Tambah Keahlian
                        </button>
                      </div>

                      {editingSkill ? (
                        /* Skill form */
                        <form onSubmit={handleSaveSkill} className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
                          <h4 className="text-sm font-mono text-cyan-400 uppercase font-bold tracking-wider">
                            {!originalSkillName ? 'Tambah Keahlian Baru' : 'Edit Detail Keahlian'}
                          </h4>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Nama Keahlian</label>
                              <input
                                type="text"
                                required
                                value={editingSkill.name}
                                onChange={(e) => setEditingSkill({...editingSkill, name: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Persentase Penguasaan (0-100)</label>
                              <input
                                type="number"
                                required
                                min="0"
                                max="100"
                                value={editingSkill.level}
                                onChange={(e) => setEditingSkill({...editingSkill, level: parseInt(e.target.value) || 0})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Kategori</label>
                              <select
                                value={editingSkill.category}
                                onChange={(e) => setEditingSkill({...editingSkill, category: e.target.value as any})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                              >
                                <option value="PLC">PLC</option>
                                <option value="HMI/SCADA">HMI/SCADA</option>
                                <option value="Electrical">Electrical</option>
                                <option value="Others">Others</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-mono text-slate-400 mb-1">Nama Icon (Lucide)</label>
                              <input
                                type="text"
                                required
                                value={editingSkill.iconName}
                                onChange={(e) => setEditingSkill({...editingSkill, iconName: e.target.value})}
                                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                                placeholder="Cpu, Monitor, Zap, etc"
                              />
                            </div>
                          </div>

                          <div className="flex justify-end gap-2 pt-2 border-t border-slate-900">
                            <button
                              type="button"
                              onClick={() => setEditingSkill(null)}
                              className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-medium text-xs px-3 py-2 rounded-xl border border-slate-800 cursor-pointer"
                            >
                              Batal
                            </button>
                            <button
                              type="submit"
                              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Save className="h-3.5 w-3.5" /> Simpan
                            </button>
                          </div>
                        </form>
                      ) : null}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {skills.map((skill) => (
                          <div 
                            key={skill.name}
                            className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 flex items-center justify-between gap-4"
                          >
                            <div className="min-w-0 flex-grow">
                              <div className="flex items-center justify-between mb-1.5">
                                <h4 className="text-xs font-bold text-white truncate">{skill.name}</h4>
                                <span className="text-[10px] font-mono font-bold text-cyan-400">{skill.level}%</span>
                              </div>
                              <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-cyan-500" style={{ width: `${skill.level}%` }} />
                              </div>
                              <span className="inline-block mt-1.5 text-[8px] bg-slate-900 px-1.5 py-0.5 border border-slate-800 text-slate-400 rounded font-mono uppercase tracking-wider">
                                {skill.category}
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <button
                                onClick={() => {
                                  setEditingSkill(skill);
                                  setOriginalSkillName(skill.name);
                                }}
                                className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                title="Edit"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteSkill(skill.name)}
                                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                                title="Hapus"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB: PROFILE */}
                  {activeTab === 'profile' && profileForm && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-display font-bold text-white">Edit Deskripsi Profil</h3>
                          <p className="text-xs text-slate-400">Modifikasi teks dan deskripsi yang ditampilkan di halaman utama portofolio.</p>
                        </div>
                      </div>

                      <form onSubmit={handleSaveProfile} className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">Nama Lengkap</label>
                            <input
                              type="text"
                              required
                              value={profileForm.name}
                              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">Kategori Utama / Bidang</label>
                            <input
                              type="text"
                              required
                              value={profileForm.categoryLabel}
                              onChange={(e) => setProfileForm({ ...profileForm, categoryLabel: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-1">Sub-tagline / Jabatan</label>
                          <input
                            type="text"
                            required
                            value={profileForm.title}
                            onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-1">Intro Singkat (Hero Section)</label>
                          <textarea
                            required
                            rows={3}
                            value={profileForm.intro}
                            onChange={(e) => setProfileForm({ ...profileForm, intro: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                          />
                        </div>

                        <div className="h-[1px] w-full bg-slate-800/60 my-6" />
                        <h4 className="text-xs font-mono text-cyan-400 uppercase font-bold tracking-wider mb-2">Gambar PLC Master Run (Hero Avatar)</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                          <div className="border border-slate-800/60 bg-slate-950/40 p-4 rounded-2xl">
                            <ImageUploader
                              currentImageUrl={profileForm.avatarUrl || heroAvatar}
                              folderPath="profile"
                              onUploadComplete={(url) => setProfileForm({ ...profileForm, avatarUrl: url })}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">URL Gambar Avatar (Manual / Cadangan)</label>
                            <input
                              type="text"
                              value={profileForm.avatarUrl || ''}
                              onChange={(e) => setProfileForm({ ...profileForm, avatarUrl: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                              placeholder={heroAvatar}
                            />
                          </div>
                        </div>

                        <div className="h-[1px] w-full bg-slate-800/60 my-6" />
                        <h4 className="text-xs font-mono text-cyan-400 uppercase font-bold tracking-wider">Bagian "Tentang Saya" (About Section)</h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">Header Section Tentang</label>
                            <input
                              type="text"
                              required
                              value={profileForm.aboutHeader}
                              onChange={(e) => setProfileForm({ ...profileForm, aboutHeader: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-mono text-slate-400 mb-1">Sub-header Section Tentang</label>
                            <input
                              type="text"
                              required
                              value={profileForm.aboutSubHeader}
                              onChange={(e) => setProfileForm({ ...profileForm, aboutSubHeader: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-1">Biografi Paragraf 1</label>
                          <textarea
                            required
                            rows={3}
                            value={profileForm.aboutPara1}
                            onChange={(e) => setProfileForm({ ...profileForm, aboutPara1: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-1">Biografi Paragraf 2</label>
                          <textarea
                            required
                            rows={3}
                            value={profileForm.aboutPara2}
                            onChange={(e) => setProfileForm({ ...profileForm, aboutPara2: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-1">Biografi Paragraf 3</label>
                          <textarea
                            required
                            rows={3}
                            value={profileForm.aboutPara3}
                            onChange={(e) => setProfileForm({ ...profileForm, aboutPara3: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                          />
                        </div>

                        <div className="flex justify-end gap-2 pt-4 border-t border-slate-900">
                          <button
                            type="button"
                            onClick={() => {
                              if (profile) setProfileForm({ ...profile });
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-medium text-xs px-3 py-2 rounded-xl border border-slate-800 cursor-pointer"
                          >
                            Reset Perubahan
                          </button>
                          <button
                            type="submit"
                            disabled={isSavingProfile}
                            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Save className="h-3.5 w-3.5" /> {isSavingProfile ? 'Menyimpan...' : 'Simpan Semua Perubahan'}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                </div>
              )}

            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
