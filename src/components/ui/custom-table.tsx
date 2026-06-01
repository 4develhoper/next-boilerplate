import React, { ComponentProps, PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

const Table = ({ children, className, ...props }: PropsWithChildren<ComponentProps<"table">>) => {
  return (
    <table
      {...props}
      className={twMerge("w-full border-collapse text-sm text-slate-700", className)}
    >
      {children}
    </table>
  );
};

const TableHeader = ({ children, ...props }: PropsWithChildren<ComponentProps<"thead">>) => <thead {...props}>{children}</thead>;

const TableHead = ({ children, className, ...props }: PropsWithChildren<ComponentProps<"th">>) => (
  <th
    className={twMerge("border-b-2 border-border px-4 py-3 font-semibold text-slate-900", className)}
    {...props}
  >
    {children}
  </th>
);

const TableFooter = ({ children, ...props }: PropsWithChildren<ComponentProps<"tfoot">>) => <tfoot {...props}>{children}</tfoot>;

const TableBody = ({ children, ...props }: PropsWithChildren<ComponentProps<"tbody">>) => <tbody {...props}>{children}</tbody>;

const TableRow = ({ children, className, ...props }: PropsWithChildren<ComponentProps<"tr">>) => (
  <tr
    className={twMerge("bg-white", className)}
    {...props}
  >
    {children}
  </tr>
);

const TableCell = ({ children, className, ...props }: PropsWithChildren<ComponentProps<"td">>) => (
  <td
    className={twMerge("", className)}
    {...props}
  >
    {children}
  </td>
);

Table.THeader = TableHeader;
Table.THead = TableHead;
Table.TFooter = TableFooter;
Table.TBody = TableBody;
Table.TRow = TableRow;
Table.TCell = TableCell;

export default Table;
