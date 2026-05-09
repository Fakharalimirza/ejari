/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { ContractFormData } from "../types/contract";
import { PDF_FIELD_MAP } from "./pdfFieldMap";

export async function generateContractPdf(data: ContractFormData, onProgress?: (msg: string) => void): Promise<Blob> {
  try {
    let pdfDoc: PDFDocument;

    onProgress?.("Fetching template...");
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch("tenance contract new.pdf", { 
        signal: controller.signal,
        referrerPolicy: "no-referrer"
      });
      clearTimeout(timeoutId);
      
      onProgress?.("Loading PDF bytes...");
      const contentType = response.headers.get("content-type");
      const contentLength = response.headers.get("content-length");
      
      if (!response.ok || (contentType && !contentType.includes("application/pdf")) || contentLength === "0") {
        throw new Error("Template not found or empty");
      }
      
      const existingPdfBytes = await response.arrayBuffer();
      onProgress?.("Parsing PDF...");
      pdfDoc = await PDFDocument.load(existingPdfBytes);
    } catch (e) {
      console.warn("Template PDF not found, invalid, or empty. Generating mock layout.", e);
      onProgress?.("Template failed, creating mock...");
      pdfDoc = await PDFDocument.create();
      
      // Page 1: Info
      const page1 = pdfDoc.addPage([595.28, 841.89]); 
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      page1.drawText("DUBAI TENANCY CONTRACT", { x: 150, y: 800, size: 20, font: fontBold });
      page1.drawText("INFORMATION PAGE", { x: 200, y: 770, size: 14, font: fontBold });
      
      // Page 2: Terms
      const page2 = pdfDoc.addPage([595.28, 841.89]);
      page2.drawText("TERMS AND CONDITIONS", { x: 180, y: 800, size: 16, font: fontBold });
      
      // Page 3: Additional Terms
      const page3 = pdfDoc.addPage([595.28, 841.89]);
      page3.drawText("ADDITIONAL TERMS & SIGNATURES", { x: 140, y: 800, size: 16, font: fontBold });

      const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const disclaimer = "MOCK TEMPLATE: Use this for testing coordinates. Upload a real template to /public/tenance contract new.pdf";
      page1.drawText(disclaimer, { x: 50, y: 20, size: 8, font: regularFont });
    }

    onProgress?.("Embedding fonts...");
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const pages = pdfDoc.getPages();

    onProgress?.("Drawing fields...");
    const drawField = (key: string, value: string) => {
      try {
        const mapping = PDF_FIELD_MAP[key];
        if (!mapping || !value || typeof value !== "string") return;

        const page = pages[mapping.page];
        if (!page) return;

        const text = value.trim();
        const size = mapping.fontSize || 10;
        const textWidth = font.widthOfTextAtSize(text, size);
        
        let x = mapping.x;
        if (mapping.alignment === "center" && mapping.maxWidth) {
          x = mapping.x + (mapping.maxWidth - textWidth) / 2;
        } else if (mapping.alignment === "right" && mapping.maxWidth) {
          x = mapping.x + (mapping.maxWidth - textWidth);
        }

        page.drawText(text, {
          x,
          y: mapping.y,
          size,
          font,
          color: rgb(0, 0, 0),
          maxWidth: mapping.maxWidth,
        });
      } catch (err) {
        console.warn(`Error drawing field ${key}:`, err);
      }
    };

    // Draw property usage marker
    if (data.propertyUsage) {
      drawField(`propertyUsage_${data.propertyUsage}`, "X");
    }

    // Draw standard fields
    Object.entries(data).forEach(([key, value]) => {
      if (key === "additionalTerms") {
        (value as string[]).forEach((term, index) => {
          drawField(`additionalTerm${index + 1}`, term);
        });
      } else if (key !== "propertyUsage") {
        drawField(key, value as string);
      }
    });

    onProgress?.("Saving PDF...");
    const pdfBytes = await pdfDoc.save();
    onProgress?.("Creating Blob...");
    return new Blob([pdfBytes], { type: "application/pdf" });
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw error;
  }
}

export function sanitizeFilename(name: string): string {
  return name.replace(/[^a-z0-9]/gi, "_").toLowerCase();
}
