import { useMemo } from "react";
import Lanyard from "./Lanyard";
import profilePic from "../assets/2_Mercado_JamesFrancis_Pic 2.png";
import { personalInfo } from "../data/portfolioData";

function createBadgeBackDataUri(): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="900" viewBox="0 0 640 900">
  <rect width="640" height="900" fill="#181816"/>
  <rect x="28" y="28" width="584" height="844" rx="22" fill="none" stroke="#2d302a" stroke-width="2"/>

  <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" fill="#a3a29a" font-size="18" letter-spacing="2">
    <text x="58" y="168">ID // 01</text>
    <text x="582" y="168" text-anchor="end" fill="#6fc471">@JAMEXUU</text>
  </g>

  <line x1="58" y1="196" x2="582" y2="196" stroke="#2d302a" stroke-width="2"/>

  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif">
    <text x="58" y="278" fill="#f0efe9" font-size="44" font-weight="600" letter-spacing="-0.8">James Francis</text>
    <text x="58" y="330" fill="#f0efe9" font-size="44" font-weight="600" letter-spacing="-0.8">L. Mercado</text>
    <text x="58" y="378" fill="#b5b4ac" font-size="24" font-weight="400">Student Software Engineer</text>
  </g>

  <line x1="58" y1="428" x2="582" y2="428" stroke="#2d302a" stroke-width="2"/>

  <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
    <text x="58" y="482" fill="#a3a29a" font-size="16" letter-spacing="1.5">PROGRAM</text>
    <text x="58" y="514" fill="#f0efe9" font-size="21">BS Information Technology</text>

    <text x="58" y="576" fill="#a3a29a" font-size="16" letter-spacing="1.5">UNIVERSITY</text>
    <text x="58" y="608" fill="#f0efe9" font-size="21">PUP · Philippines</text>

    <text x="58" y="670" fill="#a3a29a" font-size="16" letter-spacing="1.5">FOCUS</text>
    <text x="58" y="702" fill="#f0efe9" font-size="21">Backend · Databases · Web</text>
  </g>

  <line x1="58" y1="766" x2="582" y2="766" stroke="#2d302a" stroke-width="2"/>

  <circle cx="66" cy="816" r="6" fill="#6fc471"/>
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="16" letter-spacing="1.2">
    <text x="86" y="822" fill="#f0efe9">LEARNING &amp; BUILDING</text>
    <text x="582" y="822" text-anchor="end" fill="#a3a29a">PH · GMT+8</text>
  </g>
</svg>`.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function PortraitLanyard() {
  const backImage = useMemo(() => createBadgeBackDataUri(), []);

  return (
    <div
      role="img"
      aria-label={`Interactive 3D lanyard badge with portrait of ${personalInfo.name}. Drag to swing or click to flip.`}
      className="md:col-start-8 lg:col-start-9 md:col-end-13 md:row-start-1 md:row-end-3 w-full h-[380px] sm:h-[420px] md:h-[460px] md:-mt-10 lg:-mt-12"
    >
      <Lanyard
        frontImage={profilePic}
        backImage={backImage}
        imageFit="cover"
        cardColor="#181816"
        orientation="portrait"
        finish="glossy"
        cornerRadius={0.28}
        size={0.58}
        anchor="center"
        strapLength={0.45}
        strapColor="#266127"
        strapWidth={0.62}
        metal="silver"
        gravity={1}
        damping={0.55}
        elasticity={0.5}
        breeze={0.35}
        interactive
        intro
      />
    </div>
  );
}
