import React, { ReactNode } from "react";

const PageBodyHeader = ({ description, title, actions }: { description?: string; title: string; actions?: ReactNode }) => {
  return (
    <div className="flex min-w-0 flex-col justify-between gap-3 md:flex-row md:items-start">
      <div className="min-w-0">
        <h2 className="text-[18px] font-semibold leading-6 text-slate-900">{title}</h2>
        {description ? <p className="mt-1 max-w-3xl text-sm text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex min-w-0 flex-wrap items-stretch gap-2 md:w-auto md:justify-end">{actions}</div> : null}
    </div>
  );
};

export default PageBodyHeader;
