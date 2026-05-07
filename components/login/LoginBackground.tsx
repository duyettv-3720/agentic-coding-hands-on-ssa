import Image from 'next/image';

export default function LoginBackground() {
  return (
    <>
      {/* [C] Key Visual background image */}
      <div className="absolute inset-0 z-1">
        <Image
          src="/login/images/hero-background.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* [Ov1] Left gradient: #00101A → transparent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-2 pointer-events-none bg-linear-to-r from-[#00101A] from-25% to-transparent"
      />

      {/* [Ov2] Bottom gradient: #00101A → transparent */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 z-2 pointer-events-none top-34.5 bg-linear-to-t from-[#00101A] from-22% to-transparent"
      />
    </>
  );
}
