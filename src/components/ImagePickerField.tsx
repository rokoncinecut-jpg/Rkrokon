import { useRef, useState } from 'react';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { BUILTIN_ASSETS, uploadImageAsset } from '../services/cmsService';

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder: string;
  placeholder?: string;
}

export function ImagePickerField({
  label,
  value,
  onChange,
  folder,
  placeholder = 'https://... or pick an asset below',
}: ImagePickerFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState('');
  const [showAssets, setShowAssets] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadErr('Please select an image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadErr('Image must be smaller than 5MB.');
      return;
    }
    setUploadErr('');
    setUploading(true);
    try {
      const url = await uploadImageAsset(file, folder);
      onChange(url);
    } catch (err) {
      setUploadErr(
        err instanceof Error
          ? `Upload unavailable (${err.message}). You can paste an image URL or choose from Built-in Assets below.`
          : 'Upload failed. Please paste an image URL instead.'
      );
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-bold text-[#0B192C]">{label}</label>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAssets((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded border border-[#B8E4D4] bg-[#EEF8F4] px-2 py-1 text-[11px] font-semibold text-[#065F46] hover:bg-[#D1FAE5] cursor-pointer"
          >
            <ImagePlus className="h-3 w-3" />
            {showAssets ? 'Hide Library' : 'Asset Library'}
          </button>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1 rounded border border-[#D1D5DB] bg-white px-2 py-1 text-[11px] font-semibold text-[#0B192C] hover:border-[#0D7A5F] hover:text-[#0D7A5F] disabled:opacity-50 cursor-pointer"
          >
            <Upload className="h-3 w-3" />
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Remove image"
              className="inline-flex items-center justify-center rounded border border-[#FCA5A5] bg-white p-1 text-red-600 hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="flex items-center gap-3">
        {value ? (
          <img
            src={value}
            alt="Preview"
            referrerPolicy="no-referrer"
            className="h-12 w-12 shrink-0 rounded-lg border border-[#E5E7EB] object-cover bg-[#F3F4F6]"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-dashed border-[#D1D5DB] bg-[#F9FAFB] text-[10px] text-[#9CA3AF]">
            None
          </div>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-xs text-[#0B192C] placeholder:text-[#9CA3AF] focus:border-[#0D7A5F] focus:outline-none"
        />
      </div>

      {uploadErr && <p className="text-[11px] font-medium text-red-700">{uploadErr}</p>}

      {showAssets && (
        <div className="grid grid-cols-4 gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAF9] p-2.5 max-h-48 overflow-y-auto">
          {BUILTIN_ASSETS.map((asset) => {
            const active = value === asset.url;
            return (
              <button
                key={asset.url}
                type="button"
                onClick={() => {
                  onChange(asset.url);
                  setShowAssets(false);
                }}
                className={`group flex flex-col items-center gap-1 rounded-lg border p-1 transition-all cursor-pointer ${
                  active
                    ? 'border-[#0D7A5F] bg-[#ECFDF5]'
                    : 'border-transparent hover:border-[#B8E4D4] hover:bg-white'
                }`}
              >
                <img
                  src={asset.url}
                  alt={asset.label}
                  referrerPolicy="no-referrer"
                  className="h-11 w-full rounded object-cover"
                />
                <span className="truncate w-full text-center text-[9px] font-medium text-[#374151]">
                  {asset.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
