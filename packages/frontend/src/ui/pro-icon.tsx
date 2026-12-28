import { type ReactNode } from "preact/compat";
import { StarIcon } from "lucide-react";

const proIconGradient = "linear-gradient(135deg, #af52de, #ff2d55)";
type GradientIconProps = {
  icon: ReactNode;
  gradient: string;
};

function GradientIcon({ icon, gradient }: GradientIconProps) {
  return (
    <div
      className="rounded-lg w-7.5 h-7.5 flex flex-col justify-center items-center text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.16), rgba(255,255,255,0) 60%), ${gradient}`,
      }}
    >
      {icon}
    </div>
  );
}

type PlanGradientIconProps = {
  icon: ReactNode;
};

function ProGradientIcon({ icon }: PlanGradientIconProps) {
  return <GradientIcon icon={icon} gradient={proIconGradient} />;
}

export function ProIcon() {
  return (
    <ProGradientIcon
      icon={<StarIcon className="size-4.5" fill="currentColor" />}
    />
  );
}
