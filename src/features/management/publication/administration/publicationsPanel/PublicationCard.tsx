"use client";

import Image from "next/image";

import { useState } from "react";
import { NewspaperIcon, EyeIcon, ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import ListCard from "@/components/common/ListCard";
import { PublicationData, PublicationMultimedia } from "@/types/publication.types";
import { FrostedModal } from "@/components/feedback/FrostedModal";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";
import { MarqueeText } from "@/components/common/MarqueeText";

interface PublicationCardProps {
  readonly publication: PublicationData;
  readonly index: number;
}

const renderFilePreview = (file: PublicationMultimedia) => {
  const isImage = file.tipo?.toLowerCase().includes("imag") || 
                  /(png|jpg|jpeg)/.test(file.formato?.toLowerCase() || "");
  const isVideo = file.tipo?.toLowerCase().includes("vid") || 
                  file.formato?.toLowerCase().includes("mp4");

  if (isImage) {
    return (
      <Image
        src={file.url}
        alt={file.descripcion || `Archivo ${file.tipo}`}
        fill
        className="object-cover"
        unoptimized
      />
    );
  }
  
  if (isVideo) {
    return (
      <video src={file.url} className="w-full h-full object-cover" muted playsInline>
        <track kind="captions" srcLang="es" label="Sin subtítulos" />
      </video>
    );
  }

  return (
    <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
    </svg>
  );
};

export function PublicationCard({ publication, index }: PublicationCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const authorName = publication.nombre_autor || "Desconocido";

  const formattedDate = publication.fecha_creacion 
    ? new Date(publication.fecha_creacion).toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : "Sin fecha";

  return (
    <>
      <ListCard
        index={index}
        icon={<NewspaperIcon className="w-7 h-7 text-text-inverse" />}
        title={<MarqueeText text={publication.titulo} speed={30} />}
        subtitle={
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-text-muted min-w-0 w-full">
            <span className="font-medium text-secondary">Autor: {authorName}</span>
            <span>•</span>
            <span>{formattedDate}</span>
            <span>•</span>
            <span className="text-accent-green font-medium">Publicado</span>
          </div>
        }
        actions={
          <button
            type="button"
            title="Ver publicación"
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-primary text-text-inverse text-sm font-semibold hover:opacity-90 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <EyeIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Ver publicación</span>
          </button>
        }
      />
      <FrostedModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={publication.titulo}
        subtitle={`Autor: ${authorName} • ${formattedDate}`}
        maxWidth="max-w-lg"
      >
        <div className="h-1 w-full rounded-full overflow-hidden mb-4">
          <HorizontalSeparator />
        </div>
        <div className="space-y-5 text-text max-h-[65dvh] overflow-y-auto pr-1">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted block mb-1.5">
              Reseña
            </span>
            <p className="text-sm sm:text-base text-text leading-relaxed whitespace-pre-line">
              {publication.resena || "Sin reseña"}
            </p>
          </div>
          {publication.multimedia_lista && publication.multimedia_lista.length > 0 && (
            <div className="w-full overflow-hidden">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-muted block mb-2">
                Archivos Adjuntos
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {publication.multimedia_lista.map((file) => {
                  const isImage =
                    file.tipo?.toLowerCase().includes("imag") ||
                    /(png|jpg|jpeg|webp)/.test(file.formato?.toLowerCase() || "");
                  const isVideo =
                    file.tipo?.toLowerCase().includes("vid") ||
                    file.formato?.toLowerCase().includes("mp4");

                  if (isImage || isVideo) {
                    return (
                      <div
                        key={file.codigo}
                        className="group relative block rounded-xl overflow-hidden border border-gray-200 bg-white"
                      >
                        <div className="relative w-full aspect-video bg-gray-100">
                          {renderFilePreview(file)}
                        </div>
                        <div className="px-3 py-2 bg-white flex items-center justify-between gap-2 border-t border-gray-100">
                          <span className="text-xs font-medium text-text truncate">
                            {file.descripcion || `Archivo ${file.tipo}`}
                          </span>
                          <a
                            href={file.url}
                            download={file.descripcion || `archivo-${file.codigo}`}
                            title="Descargar"
                            aria-label={`Descargar ${file.descripcion || "archivo"}`}
                            className="shrink-0 p-1.5 rounded-lg text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                          >
                            <ArrowDownTrayIcon className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={file.codigo}
                      className="flex items-center gap-3 p-3 bg-white/80 rounded-xl border border-gray-200 w-full overflow-hidden"
                    >
                      <div className="relative shrink-0 w-10 h-10 flex items-center justify-center bg-primary/10 text-primary rounded-lg overflow-hidden">
                        {renderFilePreview(file)}
                      </div>
                      <div className="flex-1 min-w-0 overflow-hidden">
                        <MarqueeText
                          text={file.descripcion || `Archivo ${file.tipo}`}
                          className="text-sm font-medium text-text whitespace-nowrap"
                          speed={30}
                        />
                        <p className="text-xs text-text-muted uppercase mt-0.5 truncate">
                          {file.tipo} • {file.formato}
                        </p>
                      </div>
                      <a
                        href={file.url}
                        download={file.descripcion || `archivo-${file.codigo}`}
                        title="Descargar"
                        aria-label={`Descargar ${file.descripcion || "archivo"}`}
                        className="shrink-0 p-2 rounded-lg text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                      >
                        <ArrowDownTrayIcon className="w-4 h-4" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </FrostedModal>
    </>
  );
}
