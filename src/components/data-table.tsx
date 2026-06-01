import { TCellAlignment, TDataListColumn, TDataListeProps } from "@/types/shared.types";
import { twMerge } from "tailwind-merge";
import Table from "./ui/custom-table";

function getAlignmentClass(align: TCellAlignment = "left") {
  if (align === "center") return "text-center";
  if (align === "right") return "text-right";
  return "text-left";
}

function getCellValue<TData>(row: TData, key: keyof TData | string) {
  return (row as Record<string, unknown>)[String(key)];
}

const DataListeHeader = <TData,>({ columns }: { columns: TDataListColumn<TData>[] }) => (
  <Table.THeader>
    <Table.TRow className="bg-white">
      {columns.map((column) => (
        <Table.THead
          key={String(column.key)}
          className={twMerge("border-b border-border px-4 py-3 font-semibold text-slate-900", getAlignmentClass(column.align), column.headerClassName, column.className)}
        >
          {column.title}
        </Table.THead>
      ))}
    </Table.TRow>
  </Table.THeader>
);

const DataListeRow = <TData,>({ row, rowIndex, columns }: { row: TData; rowIndex: number; columns: TDataListColumn<TData>[] }) => (
  <Table.TRow className="border-slate-200 odd:bg-slate-50/80">
    {columns.map((column) => {
      const value = getCellValue(row, column.key);
      return (
        <Table.TCell
          key={`${String(column.key)}-${rowIndex}`}
          className={twMerge("whitespace-nowrap border-t border-slate-200 px-4 py-3 align-middle text-slate-700", getAlignmentClass(column.align), column.cellClassName, column.className)}
        >
          {column.render ? column.render(value, row, rowIndex) : String(value ?? "")}
        </Table.TCell>
      );
    })}
  </Table.TRow>
);

const DataListeBody = <TData,>({ data, columns, keyExtractor, emptyMessage }: Pick<TDataListeProps<TData>, "data" | "columns" | "keyExtractor" | "emptyMessage">) => {
  if (data.length === 0) {
    return (
      <Table.TBody>
        <Table.TRow>
          <Table.TCell
            colSpan={columns.length}
            className="border border-slate-200 px-4 py-10 text-center text-sm text-slate-500"
          >
            {emptyMessage ?? "Aucune donnée disponible."}
          </Table.TCell>
        </Table.TRow>
      </Table.TBody>
    );
  }

  return (
    <Table.TBody>
      {data.map((row, rowIndex) => (
        <DataListeRow
          key={keyExtractor ? keyExtractor(row, rowIndex) : `row-${rowIndex}`}
          row={row}
          rowIndex={rowIndex}
          columns={columns}
        />
      ))}
    </Table.TBody>
  );
};

const DataTable = <TData,>({
  contentClassName,
  data,
  columns,
  tableId = "page-data-table",
  emptyMessage,
  keyExtractor,
  footer,
}: Pick<TDataListeProps<TData>, "data" | "columns" | "keyExtractor" | "emptyMessage" | "tableId" | "contentClassName" | "footer">) => {
  return (
    <div className={twMerge("", contentClassName)}>
      <div className="overflow-x-auto border border-border">
        <Table
          id={tableId}
          className="w-full min-w-[760px] border-collapse text-sm text-slate-700"
        >
          <DataListeHeader columns={columns} />
          <DataListeBody
            data={data}
            columns={columns}
            keyExtractor={keyExtractor}
            emptyMessage={emptyMessage}
          />
        </Table>
      </div>
      {footer}
    </div>
  );
};

export default DataTable;
