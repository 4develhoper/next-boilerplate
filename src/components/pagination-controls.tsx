import { IPaginationData } from "@/types/shared.types";
import Button from "./ui/custom-button";
import { twMerge } from "tailwind-merge";

type PaginationControlsProps = Pick<
  IPaginationData<unknown>,
  "currentPage" | "endIndex" | "handleNext" | "handlePrev" | "setCurrentPage" | "startIndex" | "totalPages" | "totalRows"
> & {
  singularLabel: string;
  pluralLabel: string;
};

const MAX_VISIBLE_PAGES = 3;

const buildVisiblePages = (currentPage: number, totalPages: number): number[] => {
  const startPage = Math.max(1, Math.min(currentPage - Math.floor(MAX_VISIBLE_PAGES / 2), totalPages - MAX_VISIBLE_PAGES + 1));
  const endPage = Math.min(totalPages, startPage + MAX_VISIBLE_PAGES - 1);
  return Array.from({ length: endPage - startPage + 1 }, (_, index) => startPage + index);
};

const PaginationControls = ({ currentPage, endIndex, handleNext, handlePrev, pluralLabel, setCurrentPage, singularLabel, startIndex, totalPages, totalRows }: PaginationControlsProps) => {
  const visiblePages = buildVisiblePages(currentPage, totalPages);
  const rowsLabel = totalRows > 1 ? pluralLabel : singularLabel;

  return (
    <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-slate-500 text-xs">
        {totalRows === 0 ? `Aucun ${singularLabel.toLowerCase()} à afficher.` : `${startIndex + 1}-${endIndex} sur ${totalRows} ${rowsLabel.toLowerCase()}`}
      </p>

      <nav
        aria-label={`Pagination des ${rowsLabel.toLowerCase()}`}
        className="flex flex-wrap items-center gap-2"
      >
        <Button
          type="button"
          variant="outline"
          onClick={handlePrev}
          disabled={currentPage === 1 || totalRows === 0}
          className="inline-flex items-center justify-center border border-border px-3 py-2 font-medium text-slate-700 transition-colors w-fit hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400 text-xs disabled:hover:bg-white"
        >
          Précédent
        </Button>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {visiblePages.map((page) => {
            const isActivePage = page === currentPage;
            return (
              <Button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={isActivePage ? "page" : undefined}
                className={twMerge(
                  "inline-flex min-w-10 py-1.5 items-center justify-center border-border border px-3 font-medium transition-colors w-fit",
                  isActivePage ? "border-slate-900 bg-slate-900 text-white" : "border-border bg-white text-slate-700 hover:bg-slate-100"
                )}
              >
                {page}
              </Button>
            );
          })}
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleNext}
          disabled={currentPage === totalPages || totalRows === 0}
          className="inline-flex w-fit items-center justify-center border border-border px-3 py-2 font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400 text-xs disabled:hover:bg-white"
        >
          Suivant
        </Button>
      </nav>
    </div>
  );
};

export default PaginationControls;
