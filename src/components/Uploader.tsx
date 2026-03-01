"use client";

import { useState, useCallback, useRef } from "react";
import { UploadCloud, File, Image as ImageIcon, Video, CheckCircle2, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Uploader() {
  const [isDragActive, setIsDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleFileSelect = async (selectedFile: File) => {
    setError(null);
    setUrl(null);
    setFile(selectedFile);
    await uploadFile(selectedFile);
  };

  const uploadFile = async (selectedFile: File) => {
    setIsUploading(true);
    setUploadProgress(10); // Initial mock progress

    try {
      // Simulate progress updates, as Vercel Blob doesn't stream progress yet easily via simple fetch
      const intervalId = setInterval(() => {
        setUploadProgress((prev) => (prev >= 90 ? prev : prev + 10));
      }, 300);

      const response = await fetch(
        `/api/upload?filename=${encodeURIComponent(selectedFile.name)}`,
        {
          method: "POST",
          body: selectedFile,
        }
      );

      clearInterval(intervalId);
      setUploadProgress(100);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setUrl(data.url);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during upload.");
      setFile(null); // Reset file if failed
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const copyToClipboard = () => {
    if (url) {
      navigator.clipboard.writeText(url);
      alert("URL copied to clipboard!");
    }
  };

  const reset = () => {
    setFile(null);
    setUrl(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto backdrop-blur-md bg-white/5 p-8 rounded-3xl border border-white/10 shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)]">
      <AnimatePresence mode="wait">
        {!file && !url ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`
              relative flex flex-col items-center justify-center w-full h-80 rounded-2xl
              border-2 border-dashed transition-all duration-300 ease-out
              ${isDragActive 
                ? "border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.3)]" 
                : "border-white/20 hover:border-white/40 hover:bg-white/5"}
            `}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileInput}
              accept="image/*,video/*"
            />
            
            <motion.div 
              className="p-4 rounded-full bg-white/10 text-white/80 mb-6"
              animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
            >
              <UploadCloud size={48} strokeWidth={1.5} />
            </motion.div>
            
            <div className="text-center px-4 space-y-2">
              <h3 className="text-2xl font-semibold text-white tracking-tight">
                Upload Image or Video
              </h3>
              <p className="text-white/60 font-medium">
                Drag & drop your file here or click to browse
              </p>
            </div>
            
            <div className="absolute bottom-6 flex gap-4 text-sm font-medium text-white/40">
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full"><ImageIcon size={14} /> Images</span>
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full"><Video size={14} /> Videos</span>
            </div>
          </motion.div>
        ) : isUploading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center w-full h-80 space-y-8"
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-[3px] border-white/10"></div>
              <motion.div 
                className="absolute inset-0 rounded-full border-[3px] border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <File className="text-blue-400" size={32} />
              </div>
            </div>
            
            <div className="text-center w-full max-w-xs space-y-3">
              <h3 className="text-xl font-medium text-white">Uploading...</h3>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
                  initial={{ width: "0%" }}
                  animate={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-sm font-medium text-white/50">{uploadProgress}%</p>
            </div>
          </motion.div>
        ) : url ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center w-full py-10 space-y-8"
          >
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="relative p-6 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full border border-emerald-500/30"
            >
              <CheckCircle2 size={64} className="text-emerald-400" />
            </motion.div>
            
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-semibold text-white tracking-tight">Success!</h3>
              <p className="text-white/60">Your file is now live.</p>
            </div>

            <div className="w-full p-1 rounded-2xl bg-white/5 ring-1 ring-white/10">
              <div className="flex items-center w-full gap-3 p-2 bg-black/20 rounded-xl overflow-hidden">
                <div className="flex-1 truncate px-3 text-sm font-medium text-white/80 font-mono">
                  {url}
                </div>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 bg-white text-black px-4 py-3 rounded-lg font-semibold text-sm hover:bg-white/90 transition-colors shadow-lg"
                >
                  <Copy size={16} />
                  Copy
                </button>
              </div>
            </div>

            <button
              onClick={reset}
              className="text-white/50 hover:text-white transition-colors text-sm font-medium tracking-wide underline decoration-white/20 underline-offset-4 hover:decoration-white/60"
            >
              Upload another file
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
      
      {error && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm font-medium text-center"
        >
          {error}
        </motion.div>
      )}
    </div>
  );
}
