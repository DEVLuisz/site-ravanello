import { useCountUp } from "@/hooks/useCountUp";

interface Props {
  end: number;
  duration?: number;
  decimals?: number;
  pad?: number; // pad with leading zeros to N digits (e.g. pad=2 → 06)
  milhar?: boolean; // separador de milhar pt-BR (8.000); desligar para anos (1972)
  className?: string;
  suffix?: string;
  prefix?: string;
}

const CountUp = ({ end, duration, decimals = 0, pad, milhar = true, className, suffix, prefix }: Props) => {
  const [ref, value] = useCountUp({ end, duration, decimals });
  const numero = Number(value);
  const formatado = milhar
    ? numero.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : value;
  const display = pad ? formatado.padStart(pad, "0") : formatado;

  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

export default CountUp;
