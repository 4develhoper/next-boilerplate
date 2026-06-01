import { Route } from "next";
import { Dispatch, ElementType, ReactNode, SetStateAction } from "react";

export type TErrorDetails<P extends string = string, T extends string = string> = Record<P, T>;

type SuccessResult<T> = readonly [T, null];
type ErrorResult<E = Error> = readonly [null, E];
export type TryCatchResult<T, E = Error> = SuccessResult<T> | ErrorResult<E>;

export type TCellAlignment = "left" | "center" | "right";

export type TDataListColumn<TData> = {
  key: keyof TData | "actions";
  title: ReactNode;
  className?: string;
  headerClassName?: string;
  cellClassName?: string;
  align?: TCellAlignment;
  render?: (value: unknown, row: TData, rowIndex: number) => ReactNode;
};

export type TDataListeProps<TData> = {
  title: ReactNode;
  description?: ReactNode;
  data: TData[];
  columns: TDataListColumn<TData>[];
  keyExtractor?: (row: TData, rowIndex: number) => string;
  emptyMessage?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  tableId?: string;
  className?: string;
  contentClassName?: string;
};

export type IPaginationData<TData> = {
  currentPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  endIndex: number;
  startIndex: number;
  handleNext: () => void;
  handlePrev: () => void;
  totalPages: number;
  totalRows: number;
  paginatedData: TData[];
};

export interface TSidebarItem {
  href: Route;
  label: string;
  id: string;
  icon: ElementType;
  adminOnly?: boolean;
}
