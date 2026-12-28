import { ReactNode } from "preact/compat";

type Props = {
  icon: ReactNode;
  title: string;
  description?: string;
};

export function FeatureHeader({ icon, title, description }: Props) {
  return (
    <div className="flex flex-col items-center px-4 pb-6 text-center">
      {icon}
      <h2 className="mt-3 text-2xl font-bold text-balance">{title}</h2>
      {description && (
        <p className="mt-1 max-w-72 text-sm text-balance text-hint">
          {description}
        </p>
      )}
    </div>
  );
}
