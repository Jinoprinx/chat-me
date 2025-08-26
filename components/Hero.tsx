// components/Hero.tsx
export default function Hero() {
  return (
    <section
      className="hero min-h-[80vh] bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: "url('/pti.png')", // Correct path for public folder
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-opacity-60 z-0"></div>

      {/* Content on top of the image */}
      <div className="hero-content text-center z-10 relative text-white">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-5xl font-extrabold font-['Poppins']">
            Discover PTI. Ask Anything.
          </h1>
          <div className="mt-4 text-lg text-white/80">
            Whether you&apos;re a student, lecturer, or visitor,{" "}
            <span className="inline-block">
              <div className="badge badge-lg badge-primary mb-1">Chat-PTI</div>
            </span>{" "}
            helps you explore everything about the Petroleum Training Institute — from admissions to hostel life, courses, fees, and beyond.
          </div>
          <div className="mt-8">
            <a href="#chat" className="btn btn-primary btn-lg">
              Start chatting
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}