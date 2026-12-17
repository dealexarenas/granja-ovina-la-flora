import { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Crop,
  ImagePlus,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import { uploadImageToGranjaMedia } from '../../lib/granjaApi';
import ImageCropModal, { parseAspectRatio } from './ImageCropModal';

/**
 * Campo reutilizable de subida directa de fotografías al bucket público `granja-media`.
 * Al elegir una imagen abre el editor de recorte/encaje al marco, muestra vista previa
 * inmediata dentro de la proporción exacta y guarda automáticamente la URL pública en `foto_url`.
 */
export default function ImageUploadField({
  label = 'Fotografía',
  helperText = 'Sube una imagen desde tu celular o computador y ajústala al recuadro.',
  value = '',
  onChange,
  folder = 'general',
  aspectClass = 'aspect-[16/10]',
}) {
  const inputId = useId();
  const fileInputRef = useRef(null);
  const [localPreview, setLocalPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Estado del modal de recorte y ajuste al marco
  const [cropSession, setCropSession] = useState(null); // { src, file, isObjectUrl }

  useEffect(() => {
    return () => {
      if (localPreview) {
        URL.revokeObjectURL(localPreview);
      }
      if (cropSession?.isObjectUrl && cropSession?.src) {
        URL.revokeObjectURL(cropSession.src);
      }
    };
  }, [localPreview, cropSession]);

  const closeCropSession = () => {
    setCropSession((prev) => {
      if (prev?.isObjectUrl && prev?.src) {
        URL.revokeObjectURL(prev.src);
      }
      return null;
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const previewUrl = localPreview || (typeof value === 'string' ? value.trim() : '');
  const aspectNum = parseAspectRatio(aspectClass);
  const previewMaxWidthClass =
    aspectNum < 0.75 ? 'max-w-[160px]' : aspectNum < 1 ? 'max-w-[210px]' : 'w-full';

  const performUpload = async (fileToUpload) => {
    setUploadError('');
    setUploadSuccess(false);

    const objectUrl = URL.createObjectURL(fileToUpload);
    setLocalPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });

    closeCropSession();
    setUploading(true);

    try {
      const publicUrl = await uploadImageToGranjaMedia(fileToUpload, folder);
      onChange(publicUrl);
      setLocalPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return '';
      });
      setUploadSuccess(true);
    } catch (err) {
      setUploadError(
        err?.message ||
          'No se pudo subir la imagen. Verifica que el bucket público "granja-media" exista en Supabase.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError('');
    setUploadSuccess(false);

    if (!file.type.startsWith('image/')) {
      setUploadError('Selecciona un archivo de imagen válido (JPG, PNG, WEBP).');
      return;
    }

    const tempSrc = URL.createObjectURL(file);
    setCropSession((prev) => {
      if (prev?.isObjectUrl && prev?.src) {
        URL.revokeObjectURL(prev.src);
      }
      return {
        src: tempSrc,
        file,
        isObjectUrl: true,
      };
    });
  };

  const handleReCropExisting = () => {
    if (!previewUrl) return;
    setUploadError('');
    setCropSession({
      src: previewUrl,
      file: null,
      isObjectUrl: false,
    });
  };

  const handleClear = () => {
    if (localPreview) {
      URL.revokeObjectURL(localPreview);
      setLocalPreview('');
    }
    setUploadError('');
    setUploadSuccess(false);
    onChange('');
  };

  return (
    <div className="rounded-2xl border border-[#1B4332]/12 bg-[#FDFBF7] p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <label
            htmlFor={inputId}
            className="block text-xs font-bold uppercase tracking-wide text-[#1B4332]"
          >
            {label}
          </label>
          <p className="mt-0.5 text-xs text-[#52605A]">{helperText}</p>
        </div>

        {previewUrl && !uploading && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleReCropExisting}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#1B4332]/20 bg-white px-2.5 py-1 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#40916C] hover:bg-[#E9F3EE]"
            >
              <Crop className="h-3.5 w-3.5 text-[#40916C]" />
              <span>Recortar / Ajustar</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Quitar foto</span>
            </button>
          </div>
        )}
      </div>

      {/* Recuadro con la proporción exacta del marco en la web pública */}
      <div className="mt-3 grid gap-4 sm:grid-cols-12 sm:items-center">
        <div className="flex justify-center sm:col-span-5">
          <div
            className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[#1B4332]/18 bg-[#F5EFE6] shadow-2xs ${previewMaxWidthClass} ${aspectClass}`}
          >
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Vista previa — ${label}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-4 text-center text-[#52605A]">
                <ImagePlus className="h-7 w-7 text-[#40916C]" />
                <span className="mt-1.5 text-[11px] font-medium">
                  Sin foto cargada (se usará ilustración orgánica)
                </span>
              </div>
            )}

            {uploading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#132F23]/75 text-xs font-semibold text-[#FDFBF7] backdrop-blur-xs">
                <Loader2 className="h-6 w-6 animate-spin text-[#D4A373]" />
                <span className="mt-1.5">Subiendo imagen ajustada...</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-2.5 sm:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={inputId}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-2xs transition-all ${
                uploading
                  ? 'pointer-events-none bg-[#1B4332]/60 text-[#FDFBF7]'
                  : 'bg-[#1B4332] text-[#FDFBF7] hover:bg-[#40916C]'
              }`}
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4 text-[#D4A373]" />
              )}
              <span>
                {uploading ? 'Subiendo imagen...' : 'Seleccionar y ajustar fotografía'}
              </span>
            </label>

            <input
              ref={fileInputRef}
              id={inputId}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={uploading}
              className="sr-only"
            />
          </div>

          <p className="text-[11px] text-[#52605A]">
            Al elegir una foto podrás <strong>recortarla para llenar el marco</strong> o{' '}
            <strong>encajarla completa</strong> antes de subirla.
          </p>

          <div>
            <label className="block text-[11px] font-semibold text-[#52605A]">
              URL pública (`foto_url`) — se llena automáticamente al subir:
            </label>
            <input
              type="url"
              value={value || ''}
              onChange={(e) => {
                setUploadSuccess(false);
                onChange(e.target.value);
              }}
              placeholder="https://.../storage/v1/object/public/granja-media/..."
              className="mt-1 w-full rounded-xl border border-[#1B4332]/15 bg-white px-3 py-2 text-xs text-[#1F2937] placeholder:text-[#52605A]/50 focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/20"
            />
          </div>

          {uploadSuccess && !uploadError && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1B4332]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#40916C]" />
              <span>Fotografía ajustada y subida correctamente a Supabase Storage.</span>
            </p>
          )}

          {uploadError && (
            <p className="flex items-start gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{uploadError}</span>
            </p>
          )}
        </div>
      </div>

      {/* Modal interactivo de recorte / encaje al marco */}
      {cropSession && (
        <ImageCropModal
          imageSrc={cropSession.src}
          originalFile={cropSession.file}
          aspectClass={aspectClass}
          label={label}
          onCancel={closeCropSession}
          onConfirm={performUpload}
          onUploadOriginal={cropSession.file ? performUpload : undefined}
        />
      )}
    </div>
  );
}
