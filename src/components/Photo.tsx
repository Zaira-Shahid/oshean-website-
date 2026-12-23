import Image from "next/image";

type Props = {
  /** File inside /public/images. Leave empty until the real photo is supplied. */
  src?: string;
  alt: string;
  /** Short note for the content team describing the photo that should go here. */
  brief: string;
  className?: string;
};

export default function Photo({ src, alt, brief, className = "" }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center bg-[#dce6ee] p-3 text-center text-sm font-medium text-[#3d5166] ${className}`}
    >
      {brief.replace(/^Photo:/, "Real photo:").replace(/^Video:/, "Real video:")}
    </div>
  );
}
