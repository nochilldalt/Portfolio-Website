"use client";

interface ParallaxBackgroundProps {
  scrollY: number;
}

export default function ParallaxBackground({
  scrollY,
}: ParallaxBackgroundProps) {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"></div>

      {/* Parallax Layer 1 - Slowest, deepest */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.03}px)` }}
      >
        {/* Large blob - top */}
        <div
          className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(147, 51, 234, 0.2) 50%, transparent 70%)",
            filter: "blur(60px)",
            animation:
              "float 25s ease-in-out infinite, morph 20s ease-in-out infinite",
          }}
        ></div>

        {/* Large blob - hero/about transition */}
        <div
          className="absolute"
          style={{
            top: "80vh",
            right: "5%",
            width: "550px",
            height: "550px",
            borderRadius: "50%",
            opacity: 0.25,
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.35) 0%, rgba(147, 51, 234, 0.2) 50%, transparent 70%)",
            filter: "blur(65px)",
            animation:
              "float 28s ease-in-out infinite, morph 22s ease-in-out infinite",
          }}
        ></div>

        {/* Large blob - skills section */}
        <div
          className="absolute"
          style={{
            top: "160vh",
            left: "8%",
            width: "620px",
            height: "620px",
            borderRadius: "50%",
            opacity: 0.27,
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, rgba(59, 130, 246, 0.2) 50%, transparent 70%)",
            filter: "blur(68px)",
            animation:
              "float 30s ease-in-out infinite reverse, morph 25s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Large blob - experience top */}
        <div
          className="absolute"
          style={{
            top: "240vh",
            right: "10%",
            width: "580px",
            height: "580px",
            borderRadius: "50%",
            opacity: 0.26,
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.38) 0%, rgba(6, 182, 212, 0.22) 50%, transparent 70%)",
            filter: "blur(66px)",
            animation:
              "float 26s ease-in-out infinite reverse, morph 24s ease-in-out infinite",
          }}
        ></div>

        {/* Large blob - experience bottom */}
        <div
          className="absolute"
          style={{
            top: "320vh",
            left: "6%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            opacity: 0.28,
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.36) 0%, rgba(147, 51, 234, 0.21) 50%, transparent 70%)",
            filter: "blur(67px)",
            animation:
              "float 27s ease-in-out infinite, morph 23s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Large blob - projects section */}
        <div
          className="absolute"
          style={{
            top: "400vh",
            right: "12%",
            width: "590px",
            height: "590px",
            borderRadius: "50%",
            opacity: 0.27,
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.37) 0%, rgba(147, 51, 234, 0.22) 50%, transparent 70%)",
            filter: "blur(69px)",
            animation:
              "float 29s ease-in-out infinite reverse, morph 26s ease-in-out infinite",
          }}
        ></div>

        {/* Large blob - contact section */}
        <div
          className="absolute"
          style={{
            top: "480vh",
            left: "10%",
            width: "610px",
            height: "610px",
            borderRadius: "50%",
            opacity: 0.29,
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.38) 0%, rgba(59, 130, 246, 0.23) 50%, transparent 70%)",
            filter: "blur(70px)",
            animation:
              "float 28s ease-in-out infinite, morph 25s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Large blob - footer */}
        <div
          className="absolute"
          style={{
            top: "560vh",
            right: "8%",
            width: "580px",
            height: "580px",
            borderRadius: "50%",
            opacity: 0.26,
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.39) 0%, rgba(6, 182, 212, 0.24) 50%, transparent 70%)",
            filter: "blur(68px)",
            animation:
              "float 30s ease-in-out infinite reverse, morph 27s ease-in-out infinite",
          }}
        ></div>
      </div>

      {/* Parallax Layer 2 - Medium speed, middle depth */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
      >
        {/* Large glass blob - hero */}
        <div
          className="absolute w-[420px] h-[420px] rounded-[40%_60%_70%_30%/60%_30%_70%_40%]"
          style={{
            top: "15vh",
            right: "10%",
            background:
              "linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(147, 51, 234, 0.1) 100%)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.1)",
            animation:
              "float 20s ease-in-out infinite, morphBlob 15s ease-in-out infinite",
          }}
        ></div>

        {/* Medium glass blob - hero right */}
        <div
          className="absolute w-[280px] h-[280px] rounded-[50%_50%_40%_60%/55%_45%_60%_40%]"
          style={{
            top: "35vh",
            right: "35%",
            background:
              "linear-gradient(200deg, rgba(147, 51, 234, 0.12) 0%, rgba(6, 182, 212, 0.08) 100%)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255, 255, 255, 0.09)",
            boxShadow: "0 8px 32px 0 rgba(147, 51, 234, 0.09)",
            animation:
              "float 17s ease-in-out infinite reverse, morphBlob 16s ease-in-out infinite",
          }}
        ></div>

        {/* Medium glass blob - about top */}
        <div
          className="absolute w-[320px] h-[320px] rounded-[60%_40%_30%_70%/60%_30%_70%_40%]"
          style={{
            top: "70vh",
            left: "8%",
            background:
              "linear-gradient(225deg, rgba(6, 182, 212, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 8px 32px 0 rgba(6, 182, 212, 0.1)",
            animation:
              "float 18s ease-in-out infinite reverse, morphBlob 18s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Small glass blob - about right */}
        <div
          className="absolute w-[220px] h-[220px] rounded-[45%_55%_50%_50%/50%_50%_55%_45%]"
          style={{
            top: "95vh",
            right: "12%",
            background:
              "linear-gradient(170deg, rgba(59, 130, 246, 0.13) 0%, rgba(147, 51, 234, 0.09) 100%)",
            backdropFilter: "blur(17px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.09)",
            animation:
              "float 16s ease-in-out infinite, morphBlob 14s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Large glass blob - skills top */}
        <div
          className="absolute w-[400px] h-[400px] rounded-[30%_70%_70%_30%/30%_30%_70%_70%]"
          style={{
            top: "140vh",
            right: "18%",
            background:
              "linear-gradient(45deg, rgba(147, 51, 234, 0.12) 0%, rgba(6, 182, 212, 0.08) 100%)",
            backdropFilter: "blur(15px)",
            border: "1px solid rgba(255, 255, 255, 0.06)",
            boxShadow: "0 8px 32px 0 rgba(147, 51, 234, 0.08)",
            animation:
              "float 22s ease-in-out infinite, morphBlob 20s ease-in-out infinite",
          }}
        ></div>

        {/* Small glass blob - skills left */}
        <div
          className="absolute w-[240px] h-[240px] rounded-[55%_45%_60%_40%/45%_55%_50%_50%]"
          style={{
            top: "165vh",
            left: "5%",
            background:
              "linear-gradient(110deg, rgba(6, 182, 212, 0.14) 0%, rgba(59, 130, 246, 0.09) 100%)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 8px 32px 0 rgba(6, 182, 212, 0.09)",
            animation:
              "float 15s ease-in-out infinite reverse, morphBlob 17s ease-in-out infinite",
          }}
        ></div>

        {/* Medium glass blob - skills/experience transition */}
        <div
          className="absolute w-[340px] h-[340px] rounded-[50%_50%_40%_60%/40%_60%_50%_50%]"
          style={{
            top: "200vh",
            left: "12%",
            background:
              "linear-gradient(160deg, rgba(59, 130, 246, 0.14) 0%, rgba(6, 182, 212, 0.09) 100%)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.09)",
            animation:
              "float 19s ease-in-out infinite reverse, morphBlob 17s ease-in-out infinite",
          }}
        ></div>

        {/* Large glass blob - experience top */}
        <div
          className="absolute w-[380px] h-[380px] rounded-[40%_60%_50%_50%/60%_40%_60%_40%]"
          style={{
            top: "260vh",
            right: "15%",
            background:
              "linear-gradient(200deg, rgba(147, 51, 234, 0.13) 0%, rgba(59, 130, 246, 0.08) 100%)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.07)",
            boxShadow: "0 8px 32px 0 rgba(147, 51, 234, 0.09)",
            animation:
              "float 21s ease-in-out infinite, morphBlob 19s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Small glass blob - experience mid left */}
        <div
          className="absolute w-[260px] h-[260px] rounded-[60%_40%_45%_55%/50%_50%_55%_45%]"
          style={{
            top: "285vh",
            left: "25%",
            background:
              "linear-gradient(80deg, rgba(6, 182, 212, 0.13) 0%, rgba(147, 51, 234, 0.08) 100%)",
            backdropFilter: "blur(17px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 8px 32px 0 rgba(6, 182, 212, 0.09)",
            animation:
              "float 16s ease-in-out infinite reverse, morphBlob 15s ease-in-out infinite",
          }}
        ></div>

        {/* Medium glass blob - experience mid */}
        <div
          className="absolute w-[350px] h-[350px] rounded-[55%_45%_50%_50%/50%_50%_45%_55%]"
          style={{
            top: "320vh",
            left: "10%",
            background:
              "linear-gradient(100deg, rgba(6, 182, 212, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)",
            backdropFilter: "blur(19px)",
            border: "1px solid rgba(255, 255, 255, 0.09)",
            boxShadow: "0 8px 32px 0 rgba(6, 182, 212, 0.11)",
            animation:
              "float 20s ease-in-out infinite reverse, morphBlob 18s ease-in-out infinite",
          }}
        ></div>

        {/* Small glass blob - experience bottom right */}
        <div
          className="absolute w-[230px] h-[230px] rounded-[50%_50%_60%_40%/55%_45%_50%_50%]"
          style={{
            top: "355vh",
            right: "8%",
            background:
              "linear-gradient(140deg, rgba(59, 130, 246, 0.14) 0%, rgba(6, 182, 212, 0.09) 100%)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255, 255, 255, 0.09)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.1)",
            animation:
              "float 17s ease-in-out infinite, morphBlob 16s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Medium glass blob - experience/projects transition */}
        <div
          className="absolute w-[310px] h-[310px] rounded-[50%_50%_35%_65%/45%_55%_60%_40%]"
          style={{
            top: "380vh",
            right: "20%",
            background:
              "linear-gradient(140deg, rgba(59, 130, 246, 0.16) 0%, rgba(147, 51, 234, 0.11) 100%)",
            backdropFilter: "blur(19px)",
            border: "1px solid rgba(255, 255, 255, 0.09)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.12)",
            animation:
              "float 20s ease-in-out infinite, morphBlob 18s ease-in-out infinite reverse",
          }}
        ></div>

       {/* Large glass blob - projects top */}
<div 
  className="absolute w-[410px] h-[410px] rounded-[45%_55%_60%_40%/50%_50%_55%_45%]"
  style={{
    top: '440vh',
    left: '15%',
    background: 'linear-gradient(80deg, rgba(147, 51, 234, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.11)',
    animation: 'float 23s ease-in-out infinite reverse, morphBlob 21s ease-in-out infinite',
  }}
></div>

{/* Medium glass blob - projects upper mid */}
<div 
  className="absolute w-[320px] h-[320px] rounded-[55%_45%_50%_50%/45%_55%_60%_40%]"
  style={{
    top: '480vh',
    right: '18%',
    background: 'linear-gradient(130deg, rgba(6, 182, 212, 0.14) 0%, rgba(59, 130, 246, 0.09) 100%)',
    backdropFilter: 'blur(19px)',
    border: '1px solid rgba(255, 255, 255, 0.09)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.1)',
    animation: 'float 19s ease-in-out infinite, morphBlob 18s ease-in-out infinite reverse',
  }}
></div>

{/* Small glass blob - projects mid left */}
<div 
  className="absolute w-[260px] h-[260px] rounded-[60%_40%_50%_50%/45%_55%_50%_50%]"
  style={{
    top: '520vh',
    left: '8%',
    background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.13) 0%, rgba(147, 51, 234, 0.08) 100%)',
    backdropFilter: 'blur(17px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.09)',
    animation: 'float 18s ease-in-out infinite reverse, morphBlob 17s ease-in-out infinite',
  }}
></div>

{/* Large glass blob - projects mid right */}
<div 
  className="absolute w-[390px] h-[390px] rounded-[50%_50%_40%_60%/55%_45%_55%_45%]"
  style={{
    top: '560vh',
    right: '10%',
    background: 'linear-gradient(170deg, rgba(147, 51, 234, 0.14) 0%, rgba(6, 182, 212, 0.1) 100%)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.09)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.11)',
    animation: 'float 22s ease-in-out infinite, morphBlob 20s ease-in-out infinite reverse',
  }}
></div>

{/* Medium glass blob - projects lower */}
<div 
  className="absolute w-[340px] h-[340px] rounded-[45%_55%_55%_45%/50%_50%_60%_40%]"
  style={{
    top: '600vh',
    left: '20%',
    background: 'linear-gradient(100deg, rgba(6, 182, 212, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)',
    backdropFilter: 'blur(19px)',
    border: '1px solid rgba(255, 255, 255, 0.09)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.11)',
    animation: 'float 20s ease-in-out infinite reverse, morphBlob 19s ease-in-out infinite',
  }}
></div>

{/* Small glass blob - projects/contact transition */}
<div 
  className="absolute w-[280px] h-[280px] rounded-[50%_50%_45%_55%/60%_40%_55%_45%]"
  style={{
    top: '640vh',
    right: '25%',
    background: 'linear-gradient(190deg, rgba(59, 130, 246, 0.13) 0%, rgba(147, 51, 234, 0.09) 100%)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.1)',
    animation: 'float 18s ease-in-out infinite, morphBlob 17s ease-in-out infinite reverse',
  }}
></div>

{/* Medium glass blob - contact top */}
<div 
  className="absolute w-[360px] h-[360px] rounded-[55%_45%_50%_50%/50%_50%_45%_55%]"
  style={{
    top: '680vh',
    right: '12%',
    background: 'linear-gradient(120deg, rgba(6, 182, 212, 0.14) 0%, rgba(59, 130, 246, 0.09) 100%)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.09)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.1)',
    animation: 'float 24s ease-in-out infinite, morphBlob 22s ease-in-out infinite reverse',
  }}
></div>

{/* Small glass blob - contact left */}
<div 
  className="absolute w-[270px] h-[270px] rounded-[45%_55%_55%_45%/60%_40%_55%_45%]"
  style={{
    top: '715vh',
    left: '8%',
    background: 'linear-gradient(150deg, rgba(147, 51, 234, 0.13) 0%, rgba(6, 182, 212, 0.09) 100%)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.09)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.1)',
    animation: 'float 19s ease-in-out infinite reverse, morphBlob 17s ease-in-out infinite',
  }}
></div>

{/* Medium glass blob - contact mid */}
<div 
  className="absolute w-[330px] h-[330px] rounded-[50%_50%_40%_60%/55%_45%_55%_45%]"
  style={{
    top: '740vh',
    left: '18%',
    background: 'linear-gradient(170deg, rgba(59, 130, 246, 0.16) 0%, rgba(147, 51, 234, 0.12) 100%)',
    backdropFilter: 'blur(22px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.12)',
    animation: 'float 25s ease-in-out infinite, morphBlob 20s ease-in-out infinite',
  }}
></div>

{/* Large glass blob - footer left */}
<div 
  className="absolute w-[390px] h-[390px] rounded-[60%_40%_50%_50%/45%_55%_50%_50%]"
  style={{
    top: '800vh',
    left: '8%',
    background: 'linear-gradient(200deg, rgba(147, 51, 234, 0.17) 0%, rgba(6, 182, 212, 0.13) 100%)',
    backdropFilter: 'blur(21px)',
    border: '1px solid rgba(255, 255, 255, 0.11)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.13)',
    animation: 'float 22s ease-in-out infinite reverse, morphBlob 19s ease-in-out infinite reverse',
  }}
></div>

{/* Medium glass blob - footer center */}
<div 
  className="absolute w-[300px] h-[300px] rounded-[55%_45%_45%_55%/50%_50%_60%_40%]"
  style={{
    top: '815vh',
    left: '45%',
    background: 'linear-gradient(100deg, rgba(59, 130, 246, 0.15) 0%, rgba(6, 182, 212, 0.11) 100%)',
    backdropFilter: 'blur(19px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.12)',
    animation: 'float 20s ease-in-out infinite, morphBlob 18s ease-in-out infinite',
  }}
></div>

{/* Large glass blob - footer right */}
<div 
  className="absolute w-[380px] h-[380px] rounded-[50%_50%_45%_55%/50%_50%_60%_40%]"
  style={{
    top: '820vh',
    right: '22%',
    background: 'linear-gradient(90deg, rgba(6, 182, 212, 0.16) 0%, rgba(59, 130, 246, 0.12) 100%)',
    backdropFilter: 'blur(23px)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.12)',
    animation: 'float 21s ease-in-out infinite, morphBlob 20s ease-in-out infinite',
  }}
></div>
      </div>

      {/* Parallax Layer 3 - Fastest, closest */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      >
        {/* Medium glass blob - hero */}
        <div
          className="absolute w-[280px] h-[280px] rounded-[70%_30%_50%_50%/30%_30%_70%_70%]"
          style={{
            top: "20vh",
            left: "15%",
            background:
              "linear-gradient(180deg, rgba(59, 130, 246, 0.2) 0%, rgba(147, 51, 234, 0.1) 100%)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.15)",
            animation:
              "float 15s ease-in-out infinite, morphBlob 12s ease-in-out infinite",
          }}
        ></div>

        {/* Tiny glass blob - hero top right */}
        <div
          className="absolute w-[160px] h-[160px] rounded-[60%_40%_55%_45%/50%_50%_45%_55%]"
          style={{
            top: "30vh",
            right: "8%",
            background:
              "linear-gradient(250deg, rgba(147, 51, 234, 0.18) 0%, rgba(6, 182, 212, 0.12) 100%)",
            backdropFilter: "blur(22px)",
            border: "1px solid rgba(255, 255, 255, 0.13)",
            boxShadow: "0 8px 32px 0 rgba(147, 51, 234, 0.12)",
            animation:
              "float 12s ease-in-out infinite reverse, morphBlob 11s ease-in-out infinite",
          }}
        ></div>

        {/* Small glass blob - about */}
        <div
          className="absolute w-[220px] h-[220px] rounded-[50%_50%_30%_70%/50%_50%_70%_30%]"
          style={{
            top: "90vh",
            right: "20%",
            background:
              "linear-gradient(315deg, rgba(6, 182, 212, 0.18) 0%, rgba(59, 130, 246, 0.12) 100%)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            boxShadow: "0 8px 32px 0 rgba(6, 182, 212, 0.12)",
            animation:
              "float 16s ease-in-out infinite reverse, morphBlob 14s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Tiny glass blob - about left */}
        <div
          className="absolute w-[170px] h-[170px] rounded-[55%_45%_50%_50%/60%_40%_50%_50%]"
          style={{
            top: "105vh",
            left: "35%",
            background:
              "linear-gradient(130deg, rgba(59, 130, 246, 0.17) 0%, rgba(147, 51, 234, 0.11) 100%)",
            backdropFilter: "blur(23px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.13)",
            animation:
              "float 13s ease-in-out infinite, morphBlob 12s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Medium glass blob - skills */}
        <div
          className="absolute w-[260px] h-[260px] rounded-[40%_60%_60%_40%/70%_30%_70%_30%]"
          style={{
            top: "160vh",
            left: "35%",
            background:
              "linear-gradient(90deg, rgba(147, 51, 234, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 8px 32px 0 rgba(147, 51, 234, 0.1)",
            animation:
              "float 14s ease-in-out infinite, morphBlob 16s ease-in-out infinite",
          }}
        ></div>

        {/* Tiny glass blob - skills right */}
        <div
          className="absolute w-[150px] h-[150px] rounded-[50%_50%_60%_40%/55%_45%_60%_40%]"
          style={{
            top: "180vh",
            right: "10%",
            background:
              "linear-gradient(210deg, rgba(6, 182, 212, 0.19) 0%, rgba(59, 130, 246, 0.13) 100%)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxShadow: "0 8px 32px 0 rgba(6, 182, 212, 0.14)",
            animation:
              "float 11s ease-in-out infinite reverse, morphBlob 10s ease-in-out infinite",
          }}
        ></div>

        {/* Small glass blob - experience top */}
        <div
          className="absolute w-[240px] h-[240px] rounded-[60%_40%_40%_60%/50%_60%_40%_50%]"
          style={{
            top: "240vh",
            right: "25%",
            background:
              "linear-gradient(270deg, rgba(59, 130, 246, 0.16) 0%, rgba(147, 51, 234, 0.1) 100%)",
            backdropFilter: "blur(22px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.12)",
            animation:
              "float 17s ease-in-out infinite reverse, morphBlob 15s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Tiny glass blob - experience top left */}
        <div
          className="absolute w-[165px] h-[165px] rounded-[45%_55%_60%_40%/55%_45%_50%_50%]"
          style={{
            top: "265vh",
            left: "10%",
            background:
              "linear-gradient(100deg, rgba(147, 51, 234, 0.18) 0%, rgba(6, 182, 212, 0.12) 100%)",
            backdropFilter: "blur(23px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 8px 32px 0 rgba(147, 51, 234, 0.13)",
            animation:
              "float 12s ease-in-out infinite, morphBlob 11s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Small glass blob - experience mid */}
        <div
          className="absolute w-[230px] h-[230px] rounded-[55%_45%_60%_40%/45%_55%_45%_55%]"
          style={{
            top: "300vh",
            left: "22%",
            background:
              "linear-gradient(120deg, rgba(6, 182, 212, 0.17) 0%, rgba(147, 51, 234, 0.11) 100%)",
            backdropFilter: "blur(23px)",
            border: "1px solid rgba(255, 255, 255, 0.13)",
            boxShadow: "0 8px 32px 0 rgba(6, 182, 212, 0.11)",
            animation:
              "float 13s ease-in-out infinite, morphBlob 14s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Tiny glass blob - experience mid right */}
        <div
          className="absolute w-[175px] h-[175px] rounded-[50%_50%_55%_45%/60%_40%_55%_45%]"
          style={{
            top: "330vh",
            right: "35%",
            background:
              "linear-gradient(80deg, rgba(59, 130, 246, 0.19) 0%, rgba(6, 182, 212, 0.13) 100%)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.14)",
            animation:
              "float 14s ease-in-out infinite reverse, morphBlob 13s ease-in-out infinite",
          }}
        ></div>

        {/* Small glass blob - experience bottom */}
        <div
          className="absolute w-[210px] h-[210px] rounded-[45%_55%_50%_50%/60%_40%_50%_50%]"
          style={{
            top: "360vh",
            right: "30%",
            background:
              "linear-gradient(60deg, rgba(59, 130, 246, 0.18) 0%, rgba(6, 182, 212, 0.12) 100%)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 8px 32px 0 rgba(59, 130, 246, 0.13)",
            animation:
              "float 15s ease-in-out infinite reverse, morphBlob 13s ease-in-out infinite",
          }}
        ></div>

        {/* Tiny glass blob - projects transition */}
        <div
          className="absolute w-[155px] h-[155px] rounded-[60%_40%_50%_50%/45%_55%_55%_45%]"
          style={{
            top: "395vh",
            left: "40%",
            background:
              "linear-gradient(160deg, rgba(147, 51, 234, 0.2) 0%, rgba(59, 130, 246, 0.14) 100%)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            boxShadow: "0 8px 32px 0 rgba(147, 51, 234, 0.15)",
            animation:
              "float 11s ease-in-out infinite, morphBlob 10s ease-in-out infinite reverse",
          }}
        ></div>

        {/* Medium glass blob - projects top */}
<div 
  className="absolute w-[270px] h-[270px] rounded-[55%_45%_45%_55%/50%_50%_60%_40%]"
  style={{
    top: '420vh',
    left: '18%',
    background: 'linear-gradient(150deg, rgba(147, 51, 234, 0.19) 0%, rgba(59, 130, 246, 0.13) 100%)',
    backdropFilter: 'blur(26px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.14)',
    animation: 'float 14s ease-in-out infinite, morphBlob 15s ease-in-out infinite reverse',
  }}
></div>

{/* Tiny glass blob - projects upper */}
<div 
  className="absolute w-[175px] h-[175px] rounded-[60%_40%_55%_45%/50%_50%_45%_55%]"
  style={{
    top: '450vh',
    right: '12%',
    background: 'linear-gradient(210deg, rgba(6, 182, 212, 0.2) 0%, rgba(147, 51, 234, 0.14) 100%)',
    backdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.15)',
    animation: 'float 12s ease-in-out infinite reverse, morphBlob 11s ease-in-out infinite',
  }}
></div>

{/* Small glass blob - projects mid left */}
<div 
  className="absolute w-[230px] h-[230px] rounded-[50%_50%_40%_60%/55%_45%_60%_40%]"
  style={{
    top: '490vh',
    left: '25%',
    background: 'linear-gradient(80deg, rgba(59, 130, 246, 0.18) 0%, rgba(6, 182, 212, 0.12) 100%)',
    backdropFilter: 'blur(25px)',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.13)',
    animation: 'float 13s ease-in-out infinite, morphBlob 14s ease-in-out infinite reverse',
  }}
></div>

{/* Tiny glass blob - projects mid */}
<div 
  className="absolute w-[165px] h-[165px] rounded-[45%_55%_60%_40%/55%_45%_50%_50%]"
  style={{
    top: '520vh',
    right: '30%',
    background: 'linear-gradient(140deg, rgba(147, 51, 234, 0.19) 0%, rgba(6, 182, 212, 0.13) 100%)',
    backdropFilter: 'blur(23px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.14)',
    animation: 'float 11s ease-in-out infinite reverse, morphBlob 10s ease-in-out infinite',
  }}
></div>

{/* Small glass blob - projects mid right */}
<div 
  className="absolute w-[220px] h-[220px] rounded-[55%_45%_50%_50%/60%_40%_55%_45%]"
  style={{
    top: '555vh',
    right: '8%',
    background: 'linear-gradient(100deg, rgba(6, 182, 212, 0.17) 0%, rgba(59, 130, 246, 0.12) 100%)',
    backdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.13)',
    animation: 'float 14s ease-in-out infinite, morphBlob 13s ease-in-out infinite reverse',
  }}
></div>

{/* Medium glass blob - projects lower */}
<div 
  className="absolute w-[255px] h-[255px] rounded-[50%_50%_45%_55%/50%_50%_60%_40%]"
  style={{
    top: '590vh',
    left: '15%',
    background: 'linear-gradient(160deg, rgba(59, 130, 246, 0.18) 0%, rgba(147, 51, 234, 0.12) 100%)',
    backdropFilter: 'blur(26px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.14)',
    animation: 'float 15s ease-in-out infinite reverse, morphBlob 16s ease-in-out infinite',
  }}
></div>

{/* Tiny glass blob - projects bottom */}
<div 
  className="absolute w-[170px] h-[170px] rounded-[60%_40%_50%_50%/45%_55%_55%_45%]"
  style={{
    top: '625vh',
    right: '35%',
    background: 'linear-gradient(220deg, rgba(147, 51, 234, 0.2) 0%, rgba(6, 182, 212, 0.14) 100%)',
    backdropFilter: 'blur(25px)',
    border: '1px solid rgba(255, 255, 255, 0.17)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.15)',
    animation: 'float 12s ease-in-out infinite, morphBlob 11s ease-in-out infinite reverse',
  }}
></div>

{/* Small glass blob - projects/contact transition */}
<div 
  className="absolute w-[210px] h-[210px] rounded-[50%_50%_55%_45%/55%_45%_50%_50%]"
  style={{
    top: '660vh',
    left: '28%',
    background: 'linear-gradient(90deg, rgba(6, 182, 212, 0.19) 0%, rgba(59, 130, 246, 0.13) 100%)',
    backdropFilter: 'blur(27px)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.14)',
    animation: 'float 13s ease-in-out infinite reverse, morphBlob 14s ease-in-out infinite',
  }}
></div>

{/* Tiny glass blob - contact top */}
<div 
  className="absolute w-[180px] h-[180px] rounded-[55%_45%_50%_50%/50%_50%_55%_45%]"
  style={{
    top: '695vh',
    left: '12%',
    background: 'linear-gradient(110deg, rgba(59, 130, 246, 0.19) 0%, rgba(6, 182, 212, 0.13) 100%)',
    backdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.14)',
    animation: 'float 12s ease-in-out infinite, morphBlob 11s ease-in-out infinite reverse',
  }}
></div>

{/* Small glass blob - contact mid */}
<div 
  className="absolute w-[235px] h-[235px] rounded-[60%_40%_50%_50%/45%_55%_50%_50%]"
  style={{
    top: '720vh',
    left: '25%',
    background: 'linear-gradient(100deg, rgba(59, 130, 246, 0.19) 0%, rgba(6, 182, 212, 0.13) 100%)',
    backdropFilter: 'blur(25px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.14)',
    animation: 'float 13s ease-in-out infinite, morphBlob 16s ease-in-out infinite reverse',
  }}
></div>

{/* Tiny glass blob - contact right */}
<div 
  className="absolute w-[160px] h-[160px] rounded-[45%_55%_60%_40%/50%_50%_45%_55%]"
  style={{
    top: '755vh',
    right: '18%',
    background: 'linear-gradient(150deg, rgba(147, 51, 234, 0.2) 0%, rgba(6, 182, 212, 0.14) 100%)',
    backdropFilter: 'blur(26px)',
    border: '1px solid rgba(255, 255, 255, 0.17)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.15)',
    animation: 'float 11s ease-in-out infinite reverse, morphBlob 10s ease-in-out infinite',
  }}
></div>

{/* Medium glass blob - footer left */}
<div 
  className="absolute w-[255px] h-[255px] rounded-[50%_50%_40%_60%/60%_40%_55%_45%]"
  style={{
    top: '780vh',
    left: '15%',
    background: 'linear-gradient(140deg, rgba(147, 51, 234, 0.18) 0%, rgba(59, 130, 246, 0.12) 100%)',
    backdropFilter: 'blur(26px)',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.13)',
    animation: 'float 15s ease-in-out infinite reverse, morphBlob 17s ease-in-out infinite',
  }}
></div>

{/* Small glass blob - footer center */}
<div 
  className="absolute w-[215px] h-[215px] rounded-[60%_40%_45%_55%/50%_50%_55%_45%]"
  style={{
    top: '810vh',
    left: '50%',
    background: 'linear-gradient(70deg, rgba(6, 182, 212, 0.18) 0%, rgba(147, 51, 234, 0.12) 100%)',
    backdropFilter: 'blur(25px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.14)',
    animation: 'float 14s ease-in-out infinite, morphBlob 15s ease-in-out infinite reverse',
  }}
></div>

{/* Small glass blob - footer right */}
<div 
  className="absolute w-[225px] h-[225px] rounded-[45%_55%_55%_45%/50%_50%_50%_50%]"
  style={{
    top: '820vh',
    right: '20%',
    background: 'linear-gradient(80deg, rgba(6, 182, 212, 0.19) 0%, rgba(147, 51, 234, 0.13) 100%)',
    backdropFilter: 'blur(27px)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.14)',
    animation: 'float 14s ease-in-out infinite, morphBlob 15s ease-in-out infinite reverse',
  }}
></div>

{/* Tiny glass blob - very bottom left */}
<div 
  className="absolute w-[170px] h-[170px] rounded-[55%_45%_50%_50%/60%_40%_50%_50%]"
  style={{
    top: '845vh',
    left: '25%',
    background: 'linear-gradient(120deg, rgba(59, 130, 246, 0.2) 0%, rgba(6, 182, 212, 0.14) 100%)',
    backdropFilter: 'blur(28px)',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.16)',
    animation: 'float 12s ease-in-out infinite reverse, morphBlob 11s ease-in-out infinite',
  }}
></div>

{/* Medium glass blob - very bottom center */}
<div 
  className="absolute w-[250px] h-[250px] rounded-[55%_45%_50%_50%/45%_55%_60%_40%]"
  style={{
    top: '860vh',
    left: '40%',
    background: 'linear-gradient(160deg, rgba(59, 130, 246, 0.2) 0%, rgba(6, 182, 212, 0.14) 100%)',
    backdropFilter: 'blur(28px)',
    border: '1px solid rgba(255, 255, 255, 0.17)',
    boxShadow: '0 8px 32px 0 rgba(59, 130, 246, 0.15)',
    animation: 'float 16s ease-in-out infinite, morphBlob 18s ease-in-out infinite',
  }}
></div>

{/* Tiny glass blob - very bottom right */}
<div 
  className="absolute w-[165px] h-[165px] rounded-[50%_50%_60%_40%/55%_45%_50%_50%]"
  style={{
    top: '865vh',
    right: '15%',
    background: 'linear-gradient(200deg, rgba(147, 51, 234, 0.21) 0%, rgba(59, 130, 246, 0.15) 100%)',
    backdropFilter: 'blur(29px)',
    border: '1px solid rgba(255, 255, 255, 0.19)',
    boxShadow: '0 8px 32px 0 rgba(147, 51, 234, 0.17)',
    animation: 'float 13s ease-in-out infinite, morphBlob 12s ease-in-out infinite reverse',
  }}
></div>
      </div>

      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/20 to-gray-950/40"></div>
    </div>
  );
}
