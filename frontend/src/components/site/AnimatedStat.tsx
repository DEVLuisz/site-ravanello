import CountUp from "./CountUp";

interface Props {
  end: number;
  label: string;
  pad?: number;
  milhar?: boolean;
  suffix?: string;
  light?: boolean;
}

/** Big animated stat block — counts up when scrolled into view. */
const AnimatedStat = ({ end, label, pad, milhar, suffix, light }: Props) => (
  <div className={`border-t ${light ? "pt-[2vh] border-background/20" : "pt-5 border-foreground/15"}`}>
    {/* light = dentro dos banners: tamanho acompanha a altura da tela */}
    <div className={`font-display leading-none ${light ? "hero-stat" : "text-6xl lg:text-7xl"}`}>
      <CountUp end={end} pad={pad} milhar={milhar} suffix={suffix} />
    </div>
    <div className={`font-mono text-[10px] uppercase tracking-[0.25em] mt-3 ${light ? "text-background/60" : "text-foreground/60"}`}>
      {label}
    </div>
  </div>
);

export default AnimatedStat;
