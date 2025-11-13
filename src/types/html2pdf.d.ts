declare module "html2pdf.js" {
  interface Options {
    margin?: number | number[]; // Can be a single number or array of [top, right, bottom, left]
    filename?: string;
    image?: { type: string; quality: number };
    html2canvas?: {
      scale?: number;
      useCORS?: boolean;
      logging?: boolean;
    };
    jsPDF?: {
      unit: string;
      format: string;
      orientation: string;
    };
  }

  interface Html2PdfInstance {
    set: (options: Options) => Html2PdfInstance;
    from: (element: Element) => Html2PdfInstance;
    save: () => Promise<void>;
  }

  function html2pdf(): Html2PdfInstance;
  export default html2pdf;
}
