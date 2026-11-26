// File: src/sections/Trust.tsx  (fanitt-website)
import { BadgeCheck, Lock, ShieldCheck, Headphones } from 'lucide-react';
import { Reveal, RevealWords, Spotlight, Stagger, StaggerItem } from '@/components/motion';

const ITEMS = [
  { icon: BadgeCheck, title: 'Verified accounts', text: 'Creators, brands and agencies are reviewed before they get a verified badge.' },
  { icon: ShieldCheck, title: 'Safe payments', text: 'Payments run through Razorpay. Campaign money waits in escrow until work is approved.' },
  { icon: Lock, title: 'Your data stays yours', text: 'We never sell personal data. Card and bank details are handled by our payment partner.' },
  { icon: Headphones, title: 'A real team', text: 'Our team in Bengaluru answers on email and phone.' },
];

export function Trust() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <RevealWords text="Built to be trusted with your money and your name." className="max-w-2xl text-[34px] font-extrabold leading-[1.02] sm:text-[52px]" />
          <Reveal delay={0.15}>
            <p className="max-w-sm text-[15.5px] leading-relaxed text-ink-soft lg:text-right">Every rupee and every profile on Fanitt is protected — so you can focus on the work.</p>
          </Reveal>
        </div>
        <Stagger className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title} className="h-full">
              <Spotlight tilt={4} className="h-full rounded-[24px] border border-ink/[0.07] bg-white p-6 shadow-[0_1px_0_rgba(14,22,48,0.04),0_24px_48px_-32px_rgba(14,22,48,0.35)] transition-[border-color] duration-500 hover:border-flame/30">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-flame-soft text-flame transition-all duration-500 group-hover/spot:rotate-[-8deg] group-hover/spot:bg-flame group-hover/spot:text-white">
                    <Icon size={22} />
                  </span>
                  <span className="font-display text-[13px] font-bold text-ink/25">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-sans text-[18px] font-bold tracking-[-0.01em]">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{text}</p>
              </Spotlight>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
