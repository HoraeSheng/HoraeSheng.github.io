import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface ProjectImage {
  src: string;
  caption?: string;
}

type ProjectImageInput = string | ProjectImage;

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: ProjectImageInput[];
  offset?: number;
}

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className: string;
  sizes: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

const THUMBNAIL_WIDTH = 960;
const LIGHTBOX_WIDTH = 1920;

const normalizeImage = (img: ProjectImageInput): ProjectImage => {
  return typeof img === 'string' ? { src: img } : img;
};

/**
 * Original photos remain untouched in /images/portfolio.
 * The build script creates 960px and 1920px WebP derivatives.
 */
const getOptimizedImageSrc = (src: string, width: number): string | undefined => {
  const prefix = '/images/portfolio/';
  if (!src.startsWith(prefix)) return undefined;

  const relativePath = src.slice(prefix.length);
  if (!/\.(jpe?g|png|webp|tiff?|avif)$/i.test(relativePath)) return undefined;

  return `/images/portfolio-optimized/${relativePath}-${width}.webp`;
};

const ResponsiveImage = ({
  src,
  alt,
  className,
  sizes,
  loading = 'lazy',
  fetchPriority = 'low',
}: ResponsiveImageProps) => {
  const optimizedSrc = getOptimizedImageSrc(src, THUMBNAIL_WIDTH);

  return (
    <picture className="block h-full w-full">
      {optimizedSrc && <source type="image/webp" srcSet={optimizedSrc} sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  );
};

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedImage, setSelectedImage] = useState<ProjectImage | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const projects = useMemo(() => {
    const modules = import.meta.glob('../../content/portfolio/*.json', { eager: true }) as Record<
      string,
      { default: Project }
    >;

    return Object.values(modules)
      .map(module => module.default)
      .sort((a, b) => (a.offset ?? 0) - (b.offset ?? 0));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '-50px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="portfolio" ref={sectionRef} className="relative bg-white py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center md:mb-24">
          <div
            className={`mb-6 flex items-center justify-center gap-4 transition-all duration-600 ease-out-expo ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="h-px w-12 bg-teal-500" />
            <span className="text-sm font-medium uppercase tracking-wider text-teal-500">我的作品</span>
            <div className="h-px w-12 bg-teal-500" />
          </div>

          <h2
            className={`text-3xl font-semibold text-black transition-all duration-700 ease-spring md:text-4xl lg:text-5xl ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            捕捉瞬间
          </h2>
          <p className="mt-4 text-sm tracking-wide text-gray-500">
            {projects.length} 个系列 · {projects.reduce((total, project) => total + (project.images?.length ?? 0), 0)} 张照片
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project, index) => {
            const cover = project.images?.length ? normalizeImage(project.images[0]) : null;

            return (
              <div
                key={project.id}
                className={`group relative transition-all duration-800 ease-spring ${
                  isVisible ? 'translate-y-0 rotate-0 opacity-100' : 'translate-y-20 -rotate-y-15 opacity-0'
                }`}
                style={{
                  transitionDelay: `${200 + index * 120}ms`,
                  marginTop: index < 3 ? `${project.offset ?? 0}px` : 0,
                }}
              >
                <button
                  type="button"
                  aria-label={`查看${project.title}摄影作品`}
                  aria-haspopup="dialog"
                  className="card-hover relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-lg border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-4"
                  onClick={() => {
                    setSelectedProject(project);
                    setSelectedImage(null);
                  }}
                >
                  {cover ? (
                    <ResponsiveImage
                      src={cover.src}
                      alt={project.title}
                      className="img-zoom h-full w-full object-cover"
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      loading="lazy"
                      fetchPriority="low"
                    />
                  ) : (
                    <div className="h-full w-full bg-gray-100" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="transform transition-all duration-400 ease-out-expo">
                      <p className="mb-1 text-xs font-light tracking-wider text-white/60">{project.subtitle}</p>
                      <h3 className="text-xl font-semibold text-white md:text-2xl">{project.title}</h3>
                    </div>

                    <div className="max-h-0 overflow-hidden transition-all duration-500 ease-out-expo group-hover:max-h-24">
                      <p className="mt-3 line-clamp-2 text-sm text-white/80">{project.description}</p>
                    </div>

                    <div className="mt-4 flex translate-y-4 items-center gap-2 opacity-0 transition-all duration-400 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-sm font-medium text-white">查看全部</span>
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <Dialog
        open={!!selectedProject}
        onOpenChange={open => {
          if (!open) {
            setSelectedProject(null);
            setSelectedImage(null);
          }
        }}
      >
        <DialogContent className="max-h-[90vh] w-[95vw] max-w-6xl overflow-y-auto p-0">
          {selectedProject && (
            <>
              <DialogHeader className="p-6 pb-0">
                <DialogTitle className="text-2xl font-semibold md:text-3xl">
                  {selectedProject.title}
                </DialogTitle>
                <p className="mt-1 text-sm text-gray-500">{selectedProject.subtitle}</p>
                <p className="mt-4 leading-relaxed text-gray-600">{selectedProject.description}</p>
              </DialogHeader>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {selectedProject.images.map((imgRaw, index) => {
                    const img = normalizeImage(imgRaw);

                    return (
                      <button
                        type="button"
                        key={img.src}
                        aria-label={`查看${selectedProject.title}第${index + 1}张照片`}
                        className="group aspect-[3/4] cursor-pointer overflow-hidden rounded-lg border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                        onClick={() => setSelectedImage(img)}
                      >
                        <ResponsiveImage
                          src={img.src}
                          alt={img.caption || `${selectedProject.title} - ${index + 1}`}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-110"
                          sizes="(max-width: 767px) 50vw, 33vw"
                          loading="lazy"
                          fetchPriority="low"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!selectedImage}
        onOpenChange={open => {
          if (!open) setSelectedImage(null);
        }}
      >
        <DialogContent className="w-[95vw] max-w-5xl border-none bg-black/95 p-0">
          {selectedImage && (
            <div className="relative">
              <img
                src={getOptimizedImageSrc(selectedImage.src, LIGHTBOX_WIDTH) ?? selectedImage.src}
                alt={selectedImage.caption || '摄影作品'}
                className="max-h-[80vh] w-full object-contain"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />

              <a
                href={selectedImage.src}
                download
                aria-label="下载原始照片"
                className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-md bg-black/65 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Download className="h-4 w-4" />
                下载原图
              </a>

              {selectedImage.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4">
                  <p className="text-sm leading-relaxed text-white/90">{selectedImage.caption}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Portfolio;
