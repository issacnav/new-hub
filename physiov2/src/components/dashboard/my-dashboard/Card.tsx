interface CardProps {
  children: React.ReactNode;
  color: string;
}

export default function Card({ children, color }: CardProps) {
  return (
    <div className="flex w-full flex-col rounded-lg bg-white">
      <div className={`h-3 w-full rounded-t-lg ${color}`} />
      <div className="relative flex overflow-hidden">{children}</div>
    </div>
  );
}
