import Image from "next/image"

interface ImageWrapperProps {
  src: string
  alt: string
}

export default function ImageWrapper({ src, alt }: ImageWrapperProps) {
  return (
    <div className="rounded-xl overflow-hidden shadow-md">
      <Image
        src={src}
        alt={alt}
        width={400}
        height={300}
        className="object-cover w-full h-auto"
      />
    </div>
  )
}