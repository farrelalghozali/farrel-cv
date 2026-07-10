import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { Upload, Image as ImageIcon, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ImageUploaderProps {
  currentImageUrl: string;
  onUploadComplete: (url: string) => void;
  folderPath: string; // e.g. "projects" or "certificates"
}

export default function ImageUploader({ currentImageUrl, onUploadComplete, folderPath }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      validateAndProcess(files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      validateAndProcess(files[0]);
    }
  };

  const validateAndProcess = (file: File) => {
    setUploadError(null);
    setUploadSuccess(false);

    // Validate type (images only)
    if (!file.type.startsWith('image/')) {
      setUploadError('Tipe berkas tidak valid. Harap pilih gambar (JPEG, PNG, WEBP, dll).');
      return;
    }

    // Validate size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setUploadError('Ukuran gambar terlalu besar. Maksimal ukuran berkas adalah 5MB.');
      return;
    }

    processAndCompressImage(file);
  };

  const processAndCompressImage = (file: File) => {
    setUploadProgress(10);
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        const percent = Math.round((e.loaded / e.total) * 30) + 10; // Read is 10%-40%
        setUploadProgress(percent);
      }
    };

    reader.onload = (event) => {
      setUploadProgress(40);
      const img = new Image();
      img.src = event.target?.result as string;
      
      img.onload = () => {
        setUploadProgress(60);
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Resize image to maximum width/height of 800px to optimize storage & speed
        const MAX_DIM = 800;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          // Fallback to original base64 if canvas context is not supported
          setUploadProgress(90);
          setTimeout(() => {
            onUploadComplete(event.target?.result as string);
            setUploadSuccess(true);
            setUploadProgress(null);
          }, 300);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        
        // Output as highly optimized compressed JPEG (0.7 quality)
        setUploadProgress(80);
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        
        setUploadProgress(95);
        setTimeout(() => {
          setUploadProgress(100);
          setTimeout(() => {
            onUploadComplete(compressedBase64);
            setUploadSuccess(true);
            setUploadProgress(null);
            // Reset success state after a while
            setTimeout(() => setUploadSuccess(false), 3000);
          }, 150);
        }, 200);
      };

      img.onerror = () => {
        setUploadError('Gagal memproses gambar. Berkas rusak atau tidak dapat dibaca.');
        setUploadProgress(null);
      };
    };

    reader.onerror = () => {
      setUploadError('Gagal membaca berkas gambar.');
      setUploadProgress(null);
    };
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-mono text-slate-400">Gambar Portofolio</label>
        {currentImageUrl && (
          <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
            <CheckCircle className="h-3 w-3" /> Sudah Ada Gambar
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
        {/* Preview Container */}
        <div className="relative aspect-video sm:aspect-square bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center col-span-1 group">
          {currentImageUrl ? (
            <>
              <img
                src={currentImageUrl}
                alt="Pratinjau Unggah"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">Gambar Aktif</span>
              </div>
            </>
          ) : (
            <div className="text-slate-600 flex flex-col items-center gap-1">
              <ImageIcon className="h-6 w-6" />
              <span className="text-[9px] font-mono">No Image</span>
            </div>
          )}
        </div>

        {/* Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          className={`col-span-1 sm:col-span-3 border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 min-h-[100px] select-none ${
            isDragging
              ? 'border-cyan-500 bg-cyan-950/10'
              : 'border-slate-800 hover:border-slate-700 bg-slate-950/40 hover:bg-slate-950/60'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          {uploadProgress !== null ? (
            <div className="w-full space-y-2 py-2">
              <div className="flex items-center justify-center gap-2 text-cyan-400 text-xs font-mono font-bold">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Memproses: {uploadProgress}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1.5"
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
          ) : uploadSuccess ? (
            <div className="text-emerald-400 flex flex-col items-center gap-1 py-1">
              <CheckCircle className="h-6 w-6" />
              <span className="text-xs font-mono font-bold">Berhasil diproses!</span>
            </div>
          ) : (
            <div className="space-y-1 text-slate-400">
              <Upload className="h-5 w-5 mx-auto text-slate-500 mb-1" />
              <p className="text-xs font-semibold">
                <span className="text-cyan-400 hover:underline">Pilih berkas</span> atau seret kemari
              </p>
              <p className="text-[10px] text-slate-500 font-mono">
                PNG, JPEG, WEBP hingga 5MB
              </p>
            </div>
          )}
        </div>
      </div>

      {uploadError && (
        <div className="p-2 bg-red-950/50 border border-red-800/80 rounded-xl text-red-300 text-[10px] font-mono flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-red-400 flex-shrink-0" />
          <span>{uploadError}</span>
        </div>
      )}
    </div>
  );
}
