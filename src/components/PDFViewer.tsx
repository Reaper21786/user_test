import { useState, useMemo } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight, X, Download, ZoomIn, ZoomOut } from "lucide-react";
import { FileWarning } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface PDFViewerProps {
  url: string;
  onClose: () => void;
  isModal?: boolean;
  className?: string;
}

export function PDFViewer({ url, onClose, isModal = true, className = "" }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  console.log(url, "url");

  const pdfOptions = useMemo(
    () => ({
      cMapUrl: "https://unpkg.com/pdfjs-dist@3.11.174/cmaps/",
      cMapPacked: true,
      standardFontDataUrl: "https://unpkg.com/pdfjs-dist@3.11.174/standard_fonts/"
    }),
    []
  );

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setError(null);
    setIsLoading(false);
  }

  function onDocumentLoadError(err: Error) {
    console.error("PDF loading error:", err);
    setError("This PDF is currently unavailable. Please try downloading it directly or contact support if the issue persists.");
    setIsLoading(false);
  }

  const nextPage = () => {
    if (pageNumber < (numPages || 0)) {
      setPageNumber(pageNumber + 1);
    }
  };

  const previousPage = () => {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  };

  const zoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 2));
  };

  const zoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.6));
  };

  const renderPages = () => {
    if (!numPages) return null;

    if (numPages <= 10) {
      // Show all pages at once
      return Array.from(new Array(numPages), (_, index) => (
        <Page
          key={`page_${index + 1}`}
          pageNumber={index + 1}
          scale={scale}
          renderTextLayer={true}
          renderAnnotationLayer={true}
          className="mb-4 shadow-lg"
        />
      ));
    } else {
      // Show single page with pagination
      return <Page pageNumber={pageNumber} scale={scale} renderTextLayer={true} renderAnnotationLayer={true} className="shadow-lg" />;
    }
  };

  const content = (
    <div className={`flex flex-col rounded-xl bg-white ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-4">
          <button onClick={zoomOut} className="rounded-lg p-2 transition-colors hover:bg-gray-100" disabled={scale <= 0.6}>
            <ZoomOut className="h-5 w-5" />
          </button>
          <span className="text-sm">{Math.round(scale * 100)}%</span>
          <button onClick={zoomIn} className="rounded-lg p-2 transition-colors hover:bg-gray-100" disabled={scale >= 2}>
            <ZoomIn className="h-5 w-5" />
          </button>
          {numPages && numPages > 10 && (
            <>
              <div className="mx-2 h-6 w-px bg-gray-200" />
              <div className="flex items-center gap-2">
                <button
                  onClick={previousPage}
                  disabled={pageNumber <= 1}
                  className="rounded-lg p-2 transition-colors hover:bg-gray-100 disabled:opacity-50"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-sm">
                  Page {pageNumber} of {numPages}
                </span>
                <button
                  onClick={nextPage}
                  disabled={pageNumber >= numPages}
                  className="rounded-lg p-2 transition-colors hover:bg-gray-100 disabled:opacity-50"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <a href={url} download className="rounded-lg p-2 transition-colors hover:bg-gray-100">
            <Download className="h-5 w-5" />
          </a>
          <button onClick={onClose} className="rounded-lg p-2 transition-colors hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* PDF Viewer */}
      <div className="max-h-[80vh] flex-1 overflow-auto bg-gray-100 p-4">
        <div className="flex flex-col items-center">
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            options={pdfOptions}
            loading={
              isLoading && (
                <div className="flex h-full items-center justify-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-indigo-600" />
                    <p className="text-gray-600">Loading PDF...</p>
                  </div>
                </div>
              )
            }
            error={
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                <FileWarning className="h-12 w-12 text-red-600" />
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-red-600">PDF Not Available</h3>
                  <p className="text-gray-600">{error || "Please try again later or download the file directly."}</p>
                  <p className="mt-2 text-sm text-gray-500">Error code: PDF_LOAD_FAILED</p>
                </div>
                {/* <a href={url} download className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-white transition-colors hover:bg-indigo-700">
                  <span className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download PDF
                  </span>
                </a> */}
              </div>
            }
          >
            {renderPages()}
          </Document>
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="h-[90vh] w-full max-w-6xl">{content}</div>
      </div>
    );
  }

  return content;
}
