import { PropsWithChildren, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const CustomCard = ({ children, className }: PropsWithChildren<{ className?: string }>) => {
  return <section className={twMerge("overflow-hidden rounded border border-muted/30 bg-white", className)}>{children}</section>;
};

function CardHeader({ title }: { title: string }) {
  return (
    <div className="border-b border-muted/30 px-4 py-2.5">
      <h5 className="font-semibold">{title}</h5>
    </div>
  );
}

function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={twMerge("p-4", className)}>{children}</div>;
}

CustomCard.Header = CardHeader;
CustomCard.Body = CardBody;

export default CustomCard;
