import { useMemo } from "react";
import Lanyard from "./Lanyard";
import Tooltip from "./Tooltip";
import profilePic from "../assets/2_Mercado_JamesFrancis_Pic 2.png";
import { personalInfo } from "../data/portfolioData";

function createBadgeBackDataUri(): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="900" viewBox="0 0 640 900">
  <rect width="640" height="900" fill="#181816"/>
  <rect x="28" y="28" width="584" height="844" rx="22" fill="none" stroke="#2d302a" stroke-width="2"/>

  <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" fill="#a3a29a" font-size="18" letter-spacing="2">
    <text x="58" y="168" fill="#6fc471">@JAMEXUU</text>
  </g>

  <line x1="58" y1="196" x2="582" y2="196" stroke="#2d302a" stroke-width="2"/>

  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif">
    <text x="58" y="278" fill="#f0efe9" font-size="44" font-weight="600" letter-spacing="-0.8">James Francis</text>
    <text x="58" y="330" fill="#f0efe9" font-size="44" font-weight="600" letter-spacing="-0.8">L. Mercado</text>
    <text x="58" y="378" fill="#b5b4ac" font-size="24" font-weight="400">Student Software Engineer</text>
  </g>

  <line x1="58" y1="428" x2="582" y2="428" stroke="#2d302a" stroke-width="2"/>

  <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
    <text x="58" y="478" fill="#a3a29a" font-size="16" letter-spacing="1.5">PROGRAM</text>
    <text x="58" y="510" fill="#f0efe9" font-size="21">BS Information Technology</text>

    <text x="58" y="568" fill="#a3a29a" font-size="16" letter-spacing="1.5">UNIVERSITY</text>
    <text x="58" y="600" fill="#f0efe9" font-size="21">PUP Sto. Tomas</text>

    <text x="58" y="658" fill="#a3a29a" font-size="16" letter-spacing="1.5">FOCUS</text>
    <text x="58" y="690" fill="#f0efe9" font-size="21">Backend · Databases</text>
    <text x="58" y="722" fill="#f0efe9" font-size="21">Web · App Development</text>
  </g>

  <line x1="58" y1="766" x2="582" y2="766" stroke="#2d302a" stroke-width="2"/>

  <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="16" letter-spacing="1">
    <text x="58" y="822" fill="#f0efe9">github.com/Jamexuu</text>
    <text x="582" y="822" text-anchor="end" fill="#a3a29a">Batangas, PH</text>
  </g>
</svg>`.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function createStrapDataUri(): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="440" height="192" viewBox="0 0 440 192">
  <rect width="440" height="192" fill="#266127"/>

  <line x1="0" y1="14" x2="440" y2="14" stroke="#f0efe9" stroke-opacity="0.22" stroke-width="2" stroke-dasharray="10 8"/>
  <line x1="0" y1="178" x2="440" y2="178" stroke="#f0efe9" stroke-opacity="0.22" stroke-width="2" stroke-dasharray="10 8"/>

  <g transform="translate(28 34) scale(0.103)">
    <rect x="602.658" width="850" height="850" rx="86" transform="rotate(45.1544 602.658 0)" fill="#f0efe9"/>
    <path d="M551.647 84.4238C577.371 58.5981 619.159 58.5149 644.985 84.2383L712.845 151.83L637.596 207.086C632.225 205.509 626.542 204.661 620.661 204.661C587.524 204.661 560.661 231.524 560.661 264.661C560.661 285.175 570.956 303.283 586.661 314.103V422.218C570.956 433.038 560.661 451.147 560.661 471.661C560.661 493.87 572.727 513.259 590.661 523.634V837.691L466.486 725.525C467.255 721.69 467.66 717.723 467.66 713.661C467.66 680.524 440.797 653.661 407.66 653.661C374.523 653.661 347.66 680.524 347.66 713.661C347.66 746.798 374.523 773.661 407.66 773.661C410.993 773.661 414.263 773.389 417.448 772.866L568.215 909.051C576.56 932.151 598.682 948.661 624.661 948.661C657.798 948.661 684.661 921.798 684.661 888.661C684.661 868.148 674.365 850.039 658.661 839.219V519.661H656.666C662.208 515.497 667.006 510.396 670.824 504.592L807.58 427.217C813.858 429.446 820.618 430.661 827.661 430.661C860.798 430.661 887.661 403.798 887.661 370.661C887.661 337.524 860.798 310.661 827.661 310.661C794.524 310.661 767.661 337.524 767.661 370.661C767.661 370.997 767.664 371.333 767.67 371.668L664.096 430.269C661.241 427.273 658.079 424.574 654.661 422.219V314.103C670.365 303.283 680.661 285.175 680.661 264.661C680.661 263.08 680.598 261.513 680.478 259.962L761.601 200.393L1118.27 555.647C1144.09 581.371 1144.18 623.16 1118.45 648.985L647.045 1122.27C621.321 1148.09 579.532 1148.18 553.707 1122.45L80.4235 651.045C54.5979 625.321 54.5146 583.533 80.238 557.707L551.647 84.4238Z" fill="#46A347"/>
  </g>

  <text x="174" y="114" fill="#f0efe9" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="52" font-weight="600" letter-spacing="6">JAMES</text>
</svg>`.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function PortraitLanyard() {
  const backImage = useMemo(() => createBadgeBackDataUri(), []);
  const strapImage = useMemo(() => createStrapDataUri(), []);

  return (
    <Tooltip content="Drag to swing · Click to flip" side="bottom" mono>
      <div
        role="img"
        aria-label={`Interactive 3D lanyard badge with portrait of ${personalInfo.name}. Drag to swing or click to flip.`}
        className="w-full h-[360px] sm:h-[400px] md:absolute md:top-14 lg:top-16 md:right-0 md:w-[44%] lg:w-[46%] md:h-[480px] lg:h-[520px] md:z-10"
      >
        <Lanyard
          frontImage={profilePic}
          backImage={backImage}
          strapImage={strapImage}
          imageFit="cover"
          cardColor="#181816"
          orientation="portrait"
          finish="glossy"
          cornerRadius={0.28}
          size={0.7}
          anchor="center"
          strapLength={0.38}
          strapColor="#266127"
          strapWidth={0.68}
          metal="silver"
          gravity={1}
          damping={0.55}
          elasticity={0.5}
          breeze={0.35}
          interactive
          intro
        />
      </div>
    </Tooltip>
  );
}
