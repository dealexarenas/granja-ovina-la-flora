import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Crop,
  Loader2,
  Maximize2,
  Move,
  RotateCw,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

/**
 * Extrae la relación de aspecto numérica desde una clase Tailwind como `aspect-[4/3]`.
 */
export function parseAspectRatio(aspectClass = 'aspect-[4/3]') {
  const match = String(aspectClass).match(/aspect-\[(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\]/);
  if (match) {
    const w = Number(match[1]);
    const h = Number(match[2]);
    if (w > 0 && h > 0) return w / h;
  }
  return 4 / 3;
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

/**
 * Modal interactivo para recortar ("Llenar marco") o adaptar ("Encajar completa")
 * cualquier imagen dentro de la proporción exacta del recuadro destino.
 * Soporta arrastrar con dedo/mouse, zoom, rotación 90° y exportación optimizada en Canvas.
 */
export default function ImageCropModal({
  imageSrc,
  originalFile,
  aspectClass = 'aspect-[4/3]',
  label = 'Fotografía',
  onCancel,
  onConfirm,
  onUploadOriginal,
}) {
  const aspectRatio = useMemo(() => parseAspectRatio(aspectClass), [aspectClass]);
  const frameRef = useRef(null);
  const imgElementRef = useRef(null);
  const dragStateRef = useRef(null);

  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const [frameWidth, setFrameWidth] = useState(360);
  const [fitMode, setFitMode] = useState('cover'); // 'cover' | 'contain'
  const [bgStyle, setBgStyle] = useState('blur'); // 'blur' | 'cream' | 'forest'
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0); // 0 | 90 | 180 | 270
  const [offsetRatio, setOffsetRatio] = useState({ x: 0, y: 0 });
  const [processing, setProcessing] = useState(false);
  const [loadError, setLoadError] = useState('');

  // Medir el ancho real del marco en pantalla para cálculos exactos de arrastre
  useEffect(() => {
    if (!frameRef.current) return undefined;
    const updateSize = () => {
      if (frameRef.current) {
        setFrameWidth(frameRef.current.clientWidth || 360);
      }
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, [aspectRatio]);

  // Dimensiones efectivas tras rotación
  const rotatedNatural = useMemo(() => {
    const swapped = rotation % 180 !== 0;
    return {
      width: swapped ? naturalSize.height : naturalSize.width,
      height: swapped ? naturalSize.width : naturalSize.height,
    };
  }, [naturalSize, rotation]);

  // Límites de desplazamiento normalizados respecto al ancho/alto del marco
  const getMaxOffsetRatios = useCallback(
    (nextMode = fitMode, nextZoom = zoom, nextRot = rotatedNatural) => {
      if (!nextRot.width || !nextRot.height) return { maxX: 0, maxY: 0 };
      const W = 1;
      const H = 1 / aspectRatio;
      const baseScale =
        nextMode === 'cover'
          ? Math.max(W / nextRot.width, H / nextRot.height)
          : Math.min(W / nextRot.width, H / nextRot.height);

      const dispW = nextRot.width * baseScale * nextZoom;
      const dispH = nextRot.height * baseScale * nextZoom;

      if (nextMode === 'cover') {
        return {
          maxX: Math.max(0, (dispW - W) / 2) / W,
          maxY: Math.max(0, (dispH - H) / 2) / H,
        };
      }

      // En modo "contain" permitimos acomodar libremente dentro del marco
      return {
        maxX: Math.max(Math.abs(W - dispW) / 2, (dispW - W) / 2, 0.35) / W,
        maxY: Math.max(Math.abs(H - dispH) / 2, (dispH - H) / 2, 0.35 * H) / H,
      };
    },
    [aspectRatio, fitMode, rotatedNatural, zoom]
  );

  // Reajustar offset cuando cambia zoom, rotación o modo
  useEffect(() => {
    const { maxX, maxY } = getMaxOffsetRatios(fitMode, zoom, rotatedNatural);
    setOffsetRatio((prev) => ({
      x: clamp(prev.x, -maxX, maxX),
      y: clamp(prev.y, -maxY, maxY),
    }));
  }, [fitMode, zoom, rotatedNatural, getMaxOffsetRatios]);

  const handleImageLoad = (event) => {
    const img = event.currentTarget;
    imgElementRef.current = img;
    setLoadError('');
    setNaturalSize({
      width: img.naturalWidth || 800,
      height: img.naturalHeight || 600,
    });
  };

  const handlePointerDown = (event) => {
    if (!frameRef.current || !naturalSize.width) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      initialOffset: { ...offsetRatio },
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !frameRef.current) return;

    const rect = frameRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const deltaXRatio = (event.clientX - drag.startX) / rect.width;
    const deltaYRatio = (event.clientY - drag.startY) / rect.height;
    const { maxX, maxY } = getMaxOffsetRatios();

    setOffsetRatio({
      x: clamp(drag.initialOffset.x + deltaXRatio, -maxX, maxX),
      y: clamp(drag.initialOffset.y + deltaYRatio, -maxY, maxY),
    });
  };

  const handlePointerUp = (event) => {
    if (dragStateRef.current?.pointerId === event.pointerId) {
      dragStateRef.current = null;
    }
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
    setOffsetRatio({ x: 0, y: 0 });
  };

  const handleModeSwitch = (mode) => {
    setFitMode(mode);
    setZoom(1);
    setOffsetRatio({ x: 0, y: 0 });
  };

  // Cálculo de dimensiones visuales dentro del marco de vista previa
  const frameHeight = frameWidth / aspectRatio;
  const previewTransform = useMemo(() => {
    if (!naturalSize.width || !naturalSize.height) {
      return { width: 0, height: 0, tx: 0, ty: 0 };
    }
    const baseScale =
      fitMode === 'cover'
        ? Math.max(frameWidth / rotatedNatural.width, frameHeight / rotatedNatural.height)
        : Math.min(frameWidth / rotatedNatural.width, frameHeight / rotatedNatural.height);

    const effectiveScale = baseScale * zoom;
    return {
      // Aplicamos la escala a las dimensiones sin rotar y rotamos alrededor del centro
      width: naturalSize.width * effectiveScale,
      height: naturalSize.height * effectiveScale,
      tx: offsetRatio.x * frameWidth,
      ty: offsetRatio.y * frameHeight,
    };
  }, [
    naturalSize,
    fitMode,
    frameWidth,
    frameHeight,
    rotatedNatural,
    zoom,
    offsetRatio,
  ]);

  // Exportar el recorte/ajuste exacto en un archivo optimizado para subir a Supabase
  const handleApplyCrop = async () => {
    const img = imgElementRef.current;
    if (!img || !naturalSize.width || !naturalSize.height) return;

    setProcessing(true);
    try {
      const targetMaxDim = 1600;
      let outW;
      let outH;
      if (aspectRatio >= 1) {
        outW = targetMaxDim;
        outH = Math.round(targetMaxDim / aspectRatio);
      } else {
        outH = targetMaxDim;
        outW = Math.round(targetMaxDim * aspectRatio);
      }

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('No se pudo inicializar el lienzo de recorte.');

      // Fondo para modo "Encajar completa" (o bordes libres)
      if (fitMode === 'contain') {
        if (bgStyle === 'forest') {
          ctx.fillStyle = '#132F23';
          ctx.fillRect(0, 0, outW, outH);
        } else if (bgStyle === 'cream') {
          ctx.fillStyle = '#F5EFE6';
          ctx.fillRect(0, 0, outW, outH);
        } else {
          // Fondo ambiental desenfocado de la misma fotografía
          ctx.fillStyle = '#132F23';
          ctx.fillRect(0, 0, outW, outH);
          const coverScale = Math.max(
            outW / rotatedNatural.width,
            outH / rotatedNatural.height
          ) * 1.12;
          ctx.save();
          ctx.filter = 'blur(22px) brightness(0.78)';
          ctx.translate(outW / 2, outH / 2);
          ctx.rotate((rotation * Math.PI) / 180);
          ctx.drawImage(
            img,
            (-naturalSize.width * coverScale) / 2,
            (-naturalSize.height * coverScale) / 2,
            naturalSize.width * coverScale,
            naturalSize.height * coverScale
          );
          ctx.restore();
        }
      } else {
        ctx.fillStyle = '#F5EFE6';
        ctx.fillRect(0, 0, outW, outH);
      }

      const baseOutScale =
        fitMode === 'cover'
          ? Math.max(outW / rotatedNatural.width, outH / rotatedNatural.height)
          : Math.min(outW / rotatedNatural.width, outH / rotatedNatural.height);

      const finalScale = baseOutScale * zoom;
      const drawW = naturalSize.width * finalScale;
      const drawH = naturalSize.height * finalScale;
      const centerX = outW / 2 + offsetRatio.x * outW;
      const centerY = outH / 2 + offsetRatio.y * outH;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.translate(centerX, centerY);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('No se pudo generar la imagen recortada.'))),
          'image/jpeg',
          0.91
        );
      });

      const originalName = originalFile?.name
        ? originalFile.name.replace(/\.[^/.]+$/, '')
        : 'imagen-recortada';
      const croppedFile = new File([blob], `${originalName}-ajustada.jpg`, {
        type: 'image/jpeg',
      });

      await onConfirm(croppedFile);
    } catch (err) {
      setLoadError(
        err?.message ||
          'No se pudo procesar el recorte de esta imagen. Puedes subir el archivo original.'
      );
    } finally {
      setProcessing(false);
    }
  };

  // Para marcos muy verticales (ej. 9:16), limitar el ancho máximo del visor en modal
  const frameMaxWidthClass =
    aspectRatio < 0.75
      ? 'max-w-[230px]'
      : aspectRatio < 1
        ? 'max-w-[310px]'
        : 'max-w-xl';

  const minZoom = fitMode === 'cover' ? 1 : 0.85;
  const maxZoom = 3;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Ajustar y recortar — ${label}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#132F23]/80 p-3 backdrop-blur-xs sm:p-5"
    >
      <div className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#1B4332]/15 bg-[#FDFBF7] shadow-2xl">
        {/* Encabezado */}
        <div className="flex items-center justify-between border-b border-[#1B4332]/10 bg-white px-5 py-3.5 sm:px-6">
          <div>
            <h3 className="text-base font-semibold text-[#1B4332] sm:text-lg">
              Ajustar imagen al marco
            </h3>
            <p className="text-xs text-[#52605A]">
              {label} · Arrastra la foto o usa el zoom para encuadrarla
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={processing}
            aria-label="Cerrar editor de imagen"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] text-[#1F2937] hover:bg-[#F5EFE6]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Cuerpo desplazable */}
        <div className="overflow-y-auto p-4 sm:p-6">
          {/* Selector de modo: Recortar vs Encajar completa */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl border border-[#1B4332]/15 bg-white p-1">
              <button
                type="button"
                onClick={() => handleModeSwitch('cover')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  fitMode === 'cover'
                    ? 'bg-[#1B4332] text-[#FDFBF7] shadow-2xs'
                    : 'text-[#1F2937] hover:bg-[#E9F3EE]'
                }`}
              >
                <Crop className="h-3.5 w-3.5" />
                <span>Recortar (Llenar marco)</span>
              </button>

              <button
                type="button"
                onClick={() => handleModeSwitch('contain')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  fitMode === 'contain'
                    ? 'bg-[#1B4332] text-[#FDFBF7] shadow-2xs'
                    : 'text-[#1F2937] hover:bg-[#E9F3EE]'
                }`}
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Encajar completa</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleRotate}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#1B4332]/15 bg-white px-3 py-2 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#E9F3EE]"
            >
              <RotateCw className="h-3.5 w-3.5 text-[#40916C]" />
              <span>Girar 90°</span>
            </button>
          </div>

          {/* Opciones de fondo cuando está en modo "Encajar completa" */}
          {fitMode === 'contain' && (
            <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#1B4332]/10 bg-white px-3.5 py-2 text-xs">
              <span className="font-semibold text-[#1B4332]">Relleno del marco:</span>
              {[
                { id: 'blur', label: 'Difuminado suave' },
                { id: 'cream', label: 'Crema claro' },
                { id: 'forest', label: 'Verde bosque' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBgStyle(opt.id)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    bgStyle === opt.id
                      ? 'bg-[#40916C] text-white'
                      : 'bg-[#F5EFE6] text-[#52605A] hover:bg-[#E9F3EE]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Área interactiva del marco */}
          <div className="rounded-2xl border border-[#1B4332]/12 bg-[#132F23]/8 p-3 sm:p-4">
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: 'none' }}
              className={`relative mx-auto w-full ${frameMaxWidthClass} ${aspectClass} cursor-grab select-none overflow-hidden rounded-2xl border-2 border-[#1B4332] shadow-lg active:cursor-grabbing ${
                fitMode === 'contain' && bgStyle === 'cream'
                  ? 'bg-[#F5EFE6]'
                  : 'bg-[#132F23]'
              }`}
            >
              {/* Fondo difuminado en vista previa si modo contain + blur */}
              {fitMode === 'contain' && bgStyle === 'blur' && (
                <img
                  src={imageSrc}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-xl brightness-75"
                />
              )}

              {/* Imagen principal arrastrable y escalable */}
              <img
                src={imageSrc}
                alt="Vista previa de recorte"
                crossOrigin="anonymous"
                draggable={false}
                onLoad={handleImageLoad}
                onError={() =>
                  setLoadError(
                    'No se pudo cargar esta imagen para edición. Selecciona un archivo desde tu dispositivo.'
                  )
                }
                style={{
                  width: previewTransform.width ? `${previewTransform.width}px` : '100%',
                  height: previewTransform.height ? `${previewTransform.height}px` : '100%',
                  maxWidth: 'none',
                  maxHeight: 'none',
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) translate(${previewTransform.tx}px, ${previewTransform.ty}px) rotate(${rotation}deg)`,
                }}
                className="pointer-events-none absolute select-none"
              />

              {/* Cuadrícula guía de tercios sutil */}
              <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div key={idx} className="border border-white/15" />
                ))}
              </div>

              {/* Etiqueta guía */}
              <span className="pointer-events-none absolute bottom-2.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#132F23]/75 px-3 py-1 text-[11px] font-semibold text-[#FDFBF7] backdrop-blur-xs">
                <Move className="h-3 w-3 text-[#D4A373]" />
                <span>Arrastra para encuadrar</span>
              </span>
            </div>
          </div>

          {/* Control deslizante de Zoom */}
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#1B4332]/10 bg-white px-4 py-3">
            <button
              type="button"
              onClick={() => setZoom((z) => clamp(Number((z - 0.15).toFixed(2)), minZoom, maxZoom))}
              aria-label="Alejar imagen"
              className="cursor-pointer rounded-lg p-1 text-[#1B4332] hover:bg-[#E9F3EE]"
            >
              <ZoomOut className="h-4 w-4" />
            </button>

            <input
              type="range"
              min={minZoom}
              max={maxZoom}
              step={0.02}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              aria-label="Nivel de zoom"
              className="h-2 flex-1 cursor-pointer accent-[#1B4332]"
            />

            <button
              type="button"
              onClick={() => setZoom((z) => clamp(Number((z + 0.15).toFixed(2)), minZoom, maxZoom))}
              aria-label="Acercar imagen"
              className="cursor-pointer rounded-lg p-1 text-[#1B4332] hover:bg-[#E9F3EE]"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <span className="w-12 text-right text-xs font-bold text-[#1B4332]">
              {Math.round(zoom * 100)}%
            </span>
          </div>

          {loadError && (
            <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {loadError}
            </p>
          )}
        </div>

        {/* Pie de acciones */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#1B4332]/10 bg-white px-5 py-3.5 sm:px-6">
          {originalFile && onUploadOriginal ? (
            <button
              type="button"
              onClick={() => onUploadOriginal(originalFile)}
              disabled={processing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#1B4332]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-xs font-semibold text-[#52605A] transition-colors hover:bg-[#F5EFE6] hover:text-[#1B4332]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Subir original sin recortar</span>
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={processing}
              className="cursor-pointer rounded-xl border border-[#1B4332]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2937] hover:bg-[#F5EFE6]"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleApplyCrop}
              disabled={processing || Boolean(loadError)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-[#FDFBF7] shadow-xs transition-all hover:bg-[#40916C] disabled:opacity-60"
            >
              {processing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4 text-[#D4A373]" />
              )}
              <span>{processing ? 'Aplicando y subiendo...' : 'Aplicar ajuste y subir'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
