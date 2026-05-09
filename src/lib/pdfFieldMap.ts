export interface PdfFieldMapping {
  page: number;
  x: number;
  y: number;
  maxWidth?: number;
  fontSize?: number;
  alignment?: "left" | "center" | "right";
}

export const PDF_FIELD_MAP: Record<string, PdfFieldMapping> = {
  // Page 1 - Date
  contractDate: { page: 0, x: 50, y: 741, maxWidth: 95, fontSize: 10 },

  // Owner / Lessor Information - Page 1
  ownerName: { page: 0, x: 92, y: 666, maxWidth: 410, fontSize: 10 },
  lessorName: { page: 0, x: 92, y: 644, maxWidth: 410, fontSize: 10 },
  lessorEmiratesId: { page: 0, x: 110, y: 620, maxWidth: 390, fontSize: 10 },

  lessorLicenseNo: { page: 0, x: 82, y: 599, maxWidth: 95, fontSize: 10 },
  lessorLicensingAuthority: { page: 0, x: 390, y: 599, maxWidth: 105, fontSize: 10 },

  lessorEmail: { page: 0, x: 90, y: 573, maxWidth: 410, fontSize: 9 },
  lessorPhone: { page: 0, x: 90, y: 552, maxWidth: 410, fontSize: 9 },

  // Tenant Information - Page 1
  tenantName: { page: 0, x: 92, y: 496, maxWidth: 410, fontSize: 10 },
  tenantEmiratesId: { page: 0, x: 92, y: 473, maxWidth: 410, fontSize: 10 },

  tenantLicenseNo: { page: 0, x: 82, y: 450, maxWidth: 95, fontSize: 10 },
  tenantLicensingAuthority: { page: 0, x: 390, y: 450, maxWidth: 105, fontSize: 10 },

  tenantEmail: { page: 0, x: 90, y: 426, maxWidth: 410, fontSize: 9 },
  tenantPhone: { page: 0, x: 90, y: 404, maxWidth: 410, fontSize: 9 },

  // Property Usage - Page 1
  // Use these if you are drawing a checkmark ✓ inside the circle
  propertyUsage_Industrial: { page: 0, x: 148, y: 339, fontSize: 12 },
  propertyUsage_Commercial: { page: 0, x: 254, y: 339, fontSize: 12 },
  propertyUsage_Residential: { page: 0, x: 365, y: 339, fontSize: 12 },

  // Property Information - Page 1
  plotNo: { page: 0, x: 70, y: 323, maxWidth: 175, fontSize: 10 },
  makaniNo: { page: 0, x: 350, y: 323, maxWidth: 170, fontSize: 10 },

  buildingName: { page: 0, x: 92, y: 300, maxWidth: 155, fontSize: 10 },
  propertyNo: { page: 0, x: 355, y: 300, maxWidth: 165, fontSize: 10 },

  propertyType: { page: 0, x: 90, y: 277, maxWidth: 160, fontSize: 10 },
  propertyArea: { page: 0, x: 370, y: 277, maxWidth: 150, fontSize: 10 },

  location: { page: 0, x: 72, y: 255, maxWidth: 175, fontSize: 10 },
  premisesNoDewa: { page: 0, x: 379, y: 255, maxWidth: 140, fontSize: 10 },

  // Contract Information - Page 1
  contractFrom: { page: 0, x: 95, y: 197, maxWidth: 70, fontSize: 10 },
  contractTo: { page: 0, x: 178, y: 197, maxWidth: 70, fontSize: 10 },
  contractValue: { page: 0, x: 363, y: 197, maxWidth: 155, fontSize: 10 },

  annualRent: { page: 0, x: 82, y: 172, maxWidth: 155, fontSize: 10 },
  securityDepositAmount: { page: 0, x: 400, y: 172, maxWidth: 125, fontSize: 10 },

  modeOfPayment: { page: 0, x: 105, y: 151, maxWidth: 405, fontSize: 10 },

  // Additional Terms - Page 3
  additionalTerm1: { page: 2, x: 58, y: 487, maxWidth: 485, fontSize: 8.5 },
  additionalTerm2: { page: 2, x: 58, y: 462, maxWidth: 485, fontSize: 8.5 },
  additionalTerm3: { page: 2, x: 58, y: 437, maxWidth: 485, fontSize: 8.5 },
  additionalTerm4: { page: 2, x: 58, y: 412, maxWidth: 485, fontSize: 8.5 },
  additionalTerm5: { page: 2, x: 58, y: 387, maxWidth: 485, fontSize: 8.5 },
};