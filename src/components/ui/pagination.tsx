import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal, Search } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button, ButtonProps, buttonVariants } from "@/components/ui/button";
import Input from "./Input";

// Base container component
const PaginationContainer = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav role="navigation" aria-label="pagination" className={cn("mx-auto flex w-full justify-center", className)} {...props} />
);
PaginationContainer.displayName = "PaginationContainer";

// List container for pagination items
const PaginationList = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(({ className, ...props }, ref) => (
  <ul ref={ref} className={cn("flex flex-row items-center gap-1", className)} {...props} />
));
PaginationList.displayName = "PaginationList";

// Individual pagination item
const PaginationListItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("", className)} {...props} />
));
PaginationListItem.displayName = "PaginationListItem";

// Page number link
type PageLinkProps = {
  isActive?: boolean;
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">;

const PageLink = ({ className, isActive, size = "icon", ...props }: PageLinkProps) => (
  <a
    aria-current={isActive ? "page" : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? "secondary" : "outline",
        size
      }),
      className
    )}
    {...props}
  />
);
PageLink.displayName = "PageLink";

// Previous page button
const PreviousPageButton = ({ className, ...props }: React.ComponentProps<typeof PageLink>) => (
  <PageLink aria-label="Go to previous page" size="default" className={cn("gap-1 pl-2.5", className)} {...props}>
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </PageLink>
);
PreviousPageButton.displayName = "PreviousPageButton";

// Next page button
const NextPageButton = ({ className, ...props }: React.ComponentProps<typeof PageLink>) => (
  <PageLink aria-label="Go to next page" size="default" className={cn("gap-1 pr-2.5", className)} {...props}>
    <span>Next</span>
    <ChevronRight className="h-4 w-4" />
  </PageLink>
);
NextPageButton.displayName = "NextPageButton";

// Ellipsis indicator
const PageEllipsis = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span aria-hidden className={cn("flex h-9 w-9 items-center justify-center", className)} {...props}>
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
);
PageEllipsis.displayName = "PageEllipsis";

// Main pagination component that combines all the pieces
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  inputShowLimit?: number;
}

/** A pagination component that displays page numbers and navigation controls.
 * Shows a page input field when total pages exceed the inputShowLimit.
 * @example
 * ```tsx
 * <Pagination
 *   currentPage={1}
 *   totalPages={10}
 *   onPageChange={(page) => setPage(page)}
 *   inputShowLimit={20} // Optional, defaults to 20
 * />
 * ```
 */
const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange, inputShowLimit = 20 }) => {
  const [searchPage, setSearchPage] = React.useState("");

  const getVisiblePages = () => {
    const pages = [];
    // Show up to 5 pages, with ellipsis if needed
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, currentPage + 2);
    if (currentPage <= 3) {
      end = Math.min(5, totalPages);
    }
    if (currentPage >= totalPages - 2) {
      start = Math.max(1, totalPages - 4);
    }
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const handlePageSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNumber = parseInt(searchPage);
    if (pageNumber && pageNumber > 0 && pageNumber <= totalPages) {
      onPageChange(pageNumber);
      setSearchPage("");
    }
  };

  const visiblePages = getVisiblePages();

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col items-center gap-4 pb-4 pt-2">
      <PaginationContainer>
        <PaginationList>
          <PaginationListItem>
            <PreviousPageButton
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage > 1) onPageChange(currentPage - 1);
              }}
              aria-disabled={currentPage === 1}
            />
          </PaginationListItem>
          {visiblePages[0] > 1 && (
            <PaginationListItem>
              <PageLink
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(1);
                }}
              >
                1
              </PageLink>
            </PaginationListItem>
          )}
          {visiblePages[0] > 2 && (
            <PaginationListItem>
              <PageEllipsis />
            </PaginationListItem>
          )}
          {visiblePages.map((page) => (
            <PaginationListItem key={page}>
              <PageLink
                href="#"
                isActive={page === currentPage}
                onClick={(e) => {
                  e.preventDefault();
                  if (page !== currentPage) onPageChange(page);
                }}
              >
                {page}
              </PageLink>
            </PaginationListItem>
          ))}
          {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
            <PaginationListItem>
              <PageEllipsis />
            </PaginationListItem>
          )}
          {visiblePages[visiblePages.length - 1] < totalPages && (
            <PaginationListItem>
              <PageLink
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(totalPages);
                }}
              >
                {totalPages}
              </PageLink>
            </PaginationListItem>
          )}
          <PaginationListItem>
            <NextPageButton
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage < totalPages) onPageChange(currentPage + 1);
              }}
              aria-disabled={currentPage === totalPages}
            />
          </PaginationListItem>
        </PaginationList>
      </PaginationContainer>

      {totalPages > inputShowLimit && (
        <form onSubmit={handlePageSearch} className="flex items-center gap-2">
          <div className="relative">
            <input
              type="number"
              min={1}
              max={totalPages}
              value={searchPage}
              onChange={(e) => {
                if (e.target.value === "" || parseInt(e.target.value) > totalPages) {
                  setSearchPage("1");
                } else {
                  setSearchPage(e.target.value);
                }
              }}
              placeholder="0"
              className="input-primary w-[70px] appearance-none rounded-md px-4 py-1"
            />
          </div>
          <Button type="submit" className="min-h-[44px]" disabled={!searchPage} variant={searchPage ? "default" : "outline"}>
            Go
          </Button>
        </form>
      )}
    </div>
  );
};

export { Pagination, PaginationContainer, PaginationList, PaginationListItem, PageLink, PreviousPageButton, NextPageButton, PageEllipsis };
