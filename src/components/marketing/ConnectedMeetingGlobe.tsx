'use client';

import Image from 'next/image';

const photos = {
  ghana: '/images/cinematic/speech-ghana-meeting.jpg',
  collaboration: '/images/cinematic/speech-collaboration.jpg',
  remote: '/images/cinematic/hero-remote.jpg',
  network: '/images/cinematic/network-call.jpg',
};

function Participant({ src, name }: { src: string; name: string }) {
  return (
    <div className="relative min-h-0 overflow-hidden rounded-[3px] bg-[#27332D]">
      <Image src={src} alt="" fill sizes="120px" className="object-cover" />
      <span className="absolute inset-x-0 bottom-0 bg-[#17221E]/75 px-1.5 py-1 text-[7px] font-medium text-white sm:text-[8px]">{name}</span>
    </div>
  );
}

function LaptopMeeting({
  className,
  room,
  participants,
  tilt,
}: {
  className: string;
  room: string;
  participants: Array<{ src: string; name: string }>;
  tilt: string;
}) {
  return (
    <div aria-hidden="true" style={{ transform: tilt, transformStyle: 'preserve-3d' }} className={`absolute z-10 ${className}`}>
      <div className="rounded-t-[10px] border-[3px] border-b-0 border-[#202824] bg-[#202824] p-1.5 pb-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_13px_22px_rgba(23,34,30,0.2)]">
        <div className="mb-1 flex h-3 items-center justify-between px-0.5 text-[6px] text-white/80">
          <span className="truncate">LUUM&nbsp; / &nbsp;{room}</span>
          <span className="ml-1 flex items-center gap-1"><span className="size-1 rounded-full bg-[#80B497]" /> LIVE</span>
        </div>
        <div className="grid aspect-[1.52] grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-[3px] bg-[#18201C] p-1">
          {participants.map((participant) => <Participant key={participant.name} {...participant} />)}
        </div>
        <div className="flex h-4 items-center justify-center gap-1.5">
          <span className="size-1.5 rounded-full bg-white/70" />
          <span className="size-1.5 rounded-full bg-white/70" />
          <span className="size-1.5 rounded-full bg-[#D76562]" />
        </div>
      </div>
      <div className="relative mx-[-5%] h-[10px] [clip-path:polygon(0_0,100%_0,95%_100%,5%_100%)] rounded-b-[5px] border-t border-[#E5E8E2] bg-[#BFC7BF] shadow-[0_7px_12px_rgba(23,34,30,0.18)]">
        <span className="absolute left-1/2 top-0 h-[2px] w-[22%] -translate-x-1/2 rounded-b bg-[#929B93]" />
      </div>
    </div>
  );
}

function PhoneMeeting({
  className,
  src,
  city,
  tilt,
}: {
  className: string;
  src: string;
  city: string;
  tilt: string;
}) {
  return (
    <div aria-hidden="true" style={{ transform: tilt, transformStyle: 'preserve-3d' }} className={`absolute z-20 ${className}`}>
      <div className="relative overflow-hidden rounded-[15px] border-[3px] border-[#252D29] bg-[#252D29] p-[3px] shadow-[0_10px_24px_rgba(23,34,30,0.2)]">
        <div className="relative aspect-[0.49] overflow-hidden rounded-[10px] bg-[#17221E]">
          <Image src={src} alt="" fill sizes="80px" className="object-cover" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-[#17221E]/75 px-1.5 pb-1 pt-2.5 text-[6px] font-medium text-white">
            <span>LUUM · {city}</span><span className="size-1 rounded-full bg-[#80B497]" />
          </div>
          <div className="absolute inset-x-1 bottom-1 flex h-4 items-center justify-center gap-1 rounded-full bg-[#17221E]/85">
            <span className="size-1.5 rounded-full bg-white/80" />
            <span className="size-1.5 rounded-full bg-white/80" />
            <span className="size-1.5 rounded-full bg-[#D76562]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConnectedMeetingGlobe() {
  return (
    <div
      role="img"
      aria-label="People meeting on laptops and phones across Accra, Nairobi, and London, connected through LUUM."
      className="relative mx-auto aspect-[1.12] w-full max-w-[570px] select-none [perspective:1200px]"
    >
      <svg viewBox="0 0 530 470" fill="none" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <clipPath id="luum-globe-clip"><circle cx="265" cy="235" r="181" /></clipPath>
        </defs>
        <circle cx="265" cy="235" r="181" fill="#EDF0EA" stroke="#DCE2DA" strokeWidth="1.5" />
        <ellipse cx="265" cy="235" rx="181" ry="181" fill="none" stroke="#FFFFFF" strokeOpacity=".72" strokeWidth="1.5" />
        <g className="luum-globe-turn" clipPath="url(#luum-globe-clip)">
          <g stroke="#D6DED5" strokeWidth="1">
            <ellipse cx="265" cy="235" rx="181" ry="66" />
            <ellipse cx="265" cy="235" rx="181" ry="126" />
            <ellipse cx="265" cy="235" rx="74" ry="181" />
            <ellipse cx="265" cy="235" rx="137" ry="181" />
            <path d="M84 235h362M97 173h336M97 297h336" />
          </g>
          <g fill="#DDE5DC">
            <path d="M151 138l20-19 26 4 9 16 25 7 12 17-12 13-4 20-16 10-8 21-18 5-9-17-17-10-8-21-19-9 7-19 22-3 10-15z" />
            <path d="M216 245l15 9 11 21-7 27-13 26-6 30-12 19-8-22-12-17 2-25-10-24 13-21 4-19 13-4z" />
            <path d="M246 124l26-17 34 6 19 14 31 2 26 19 24 6 18 18-12 16-31 1-19 14-26-4-22 13-19-12-24 6-19-12-20 3-13-14 13-17-7-17 12-12-10-14 19-10z" />
            <path d="M340 286l20-14 22 7 15 16-8 20-21 14-22-8-12-18 6-17z" />
          </g>
        </g>
        <g className="luum-signal-flow" stroke="#5145D4" strokeWidth="1.8" strokeDasharray="4 7" strokeLinecap="round">
          <path d="M104 195C165 103 273 102 392 168" />
          <path d="M105 326C190 382 313 375 420 267" />
          <path d="M108 198C206 274 323 281 419 263" />
          <path d="M390 167C372 233 396 298 420 265" />
        </g>
        <g fill="#5145D4" stroke="#F7F7F4" strokeWidth="4">
          <circle cx="104" cy="195" r="6" /><circle cx="392" cy="168" r="6" />
          <circle cx="105" cy="326" r="6" /><circle cx="420" cy="267" r="6" />
        </g>
        <g fill="#5145D4"><circle cx="104" cy="195" r="2" /><circle cx="392" cy="168" r="2" /><circle cx="105" cy="326" r="2" /><circle cx="420" cy="267" r="2" /></g>
      </svg>

      <LaptopMeeting
        room="Product sync"
        tilt="perspective(1000px) rotateX(7deg) rotateY(-11deg) rotateZ(-6deg)"
        participants={[
          { src: photos.ghana, name: 'Ama · Accra' },
          { src: photos.remote, name: 'David · Nairobi' },
          { src: photos.collaboration, name: 'Zainab · Lagos' },
          { src: photos.network, name: 'Kofi · Kumasi' },
        ]}
        className="left-[1%] top-[14%] w-[43%] sm:w-[46%]"
      />
      <PhoneMeeting src={photos.remote} city="London" tilt="perspective(700px) rotateY(-12deg) rotateZ(8deg)" className="right-[2%] top-[12%] w-[14%]" />
      <PhoneMeeting src={photos.ghana} city="Accra" tilt="perspective(700px) rotateY(12deg) rotateZ(-9deg)" className="bottom-[10%] left-[4%] w-[13%]" />
      <LaptopMeeting
        room="Team stand-up"
        tilt="perspective(1000px) rotateX(8deg) rotateY(12deg) rotateZ(5deg)"
        participants={[
          { src: photos.collaboration, name: 'Ama · Accra' },
          { src: photos.network, name: 'Jo · London' },
          { src: photos.remote, name: 'David · Nairobi' },
          { src: photos.ghana, name: 'Team · Online' },
        ]}
        className="bottom-[8%] right-[1%] w-[42%] sm:w-[44%]"
      />

      <div aria-hidden="true" className="absolute left-[3%] top-[53%] z-30 rounded-full border border-[#DDE2DA] bg-[#F7F7F4] px-2.5 py-1 text-[9px] font-medium text-[#526057] shadow-sm">Accra</div>
      <div aria-hidden="true" className="absolute right-[13%] top-[51%] z-30 rounded-full border border-[#DDE2DA] bg-[#F7F7F4] px-2.5 py-1 text-[9px] font-medium text-[#526057] shadow-sm">Nairobi</div>
      <div aria-hidden="true" className="absolute right-[7%] top-[3%] z-30 inline-flex items-center gap-1.5 rounded-full border border-[#DDE2DA] bg-[#F7F7F4] px-2.5 py-1.5 text-[8px] font-semibold tracking-[0.08em] text-[#526057] shadow-sm">
        <span className="relative flex size-1.5"><span className="absolute inline-flex size-full rounded-full bg-[#4C8062] opacity-70 motion-safe:animate-ping" /><span className="relative size-1.5 rounded-full bg-[#4C8062]" /></span>
        LIVE CONNECTION
      </div>
    </div>
  );
}
