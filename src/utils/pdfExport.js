import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Exports the hidden #resume-pdf-target element to a multi-page A4 PDF.
 *
 * Fixes vs previous version:
 *  - Uses position:fixed (not absolute) so html2canvas captures full height
 *  - Forces explicit pixel width so layout is deterministic
 *  - Waits longer for fonts to load (500ms)
 *  - Handles multi-page slicing correctly
 *  - Restores styles in a finally block
 */
export async function exportToPDF(filename = 'resume.pdf') {
  const el = document.getElementById('resume-pdf-target');
  if (!el) throw new Error('PDF target not found. Make sure the preview is rendered.');

  // Force the element into a known layout state
  const saved = {
    position: el.style.position,
    left: el.style.left,
    top: el.style.top,
    width: el.style.width,
    zIndex: el.style.zIndex,
    overflow: el.style.overflow,
  };

  el.style.position = 'fixed';
  el.style.left = '-9999px';
  el.style.top = '0px';
  el.style.width = '794px';
  el.style.zIndex = '-999';
  el.style.overflow = 'visible';

  // Wait for fonts/images to render
  await new Promise(r => setTimeout(r, 500));

  try {
    const canvas = await html2canvas(el, {
      scale: 2,                  // 2x for crisp print quality
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: 794,
      windowWidth: 794,
      scrollX: 0,
      scrollY: 0,
      allowTaint: true,
    });

    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfW = pdf.internal.pageSize.getWidth();   // 210mm
    const pdfH = pdf.internal.pageSize.getHeight();  // 297mm

    // How many canvas pixels equal one PDF page height?
    const pageHeightPx = Math.floor((pdfH * canvas.width) / pdfW);
    const totalPages = Math.ceil(canvas.height / pageHeightPx);

    for (let page = 0; page < totalPages; page++) {
      if (page > 0) pdf.addPage();

      const srcY = page * pageHeightPx;
      const srcH = Math.min(pageHeightPx, canvas.height - srcY);

      // Create a slice canvas for this page
      const slice = document.createElement('canvas');
      slice.width = canvas.width;
      slice.height = srcH;
      const ctx = slice.getContext('2d');
      ctx.drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);

      const imgData = slice.toDataURL('image/png');
      const renderH = (srcH * pdfW) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, renderH);
    }

    pdf.save(filename);
  } finally {
    // Always restore original styles
    el.style.position = saved.position;
    el.style.left = saved.left;
    el.style.top = saved.top;
    el.style.width = saved.width;
    el.style.zIndex = saved.zIndex;
    el.style.overflow = saved.overflow;
  }
}
