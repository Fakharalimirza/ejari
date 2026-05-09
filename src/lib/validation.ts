/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContractFormData } from "../types/contract";

export const validateEmail = (email: string) => {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePhone = (phone: string) => {
  if (!phone) return true;
  return /^[\d\s+\-]+$/.test(phone);
};

export const validateStep = (step: number, data: ContractFormData): string[] => {
  const errors: string[] = [];

  switch (step) {
    case 1:
      if (!data.propertyUsage) errors.push("Property usage is required");
      break;
    case 2:
      if (!data.ownerName.trim()) errors.push("Owner name is required");
      if (!data.lessorName.trim()) errors.push("Lessor name is required");
      if (!data.tenantName.trim()) errors.push("Tenant name is required");
      break;
    case 3:
      if (data.tenantEmail && !validateEmail(data.tenantEmail)) errors.push("Invalid tenant email");
      if (data.lessorEmail && !validateEmail(data.lessorEmail)) errors.push("Invalid lessor email");
      if (data.tenantPhone && !validatePhone(data.tenantPhone)) errors.push("Invalid tenant phone format");
      if (data.lessorPhone && !validatePhone(data.lessorPhone)) errors.push("Invalid lessor phone format");
      break;
    case 4:
      if (!data.buildingName.trim()) errors.push("Building name is required");
      if (!data.location.trim()) errors.push("Location is required");
      if (!data.propertyType.trim()) errors.push("Property type is required");
      if (!data.propertyNo.trim()) errors.push("Property number is required");
      break;
    case 5:
      if (!data.contractFrom) errors.push("Contract start date is required");
      if (!data.contractTo) errors.push("Contract end date is required");
      if (!data.annualRent.trim()) errors.push("Annual rent is required");
      if (!data.contractValue.trim()) errors.push("Contract value is required");
      if (!data.securityDepositAmount.trim()) errors.push("Security deposit amount is required");
      if (!data.modeOfPayment.trim()) errors.push("Mode of payment is required");
      
      if (data.contractFrom && data.contractTo) {
        if (new Date(data.contractTo) < new Date(data.contractFrom)) {
          errors.push("Contract end date must be later than or equal to start date");
        }
      }
      break;
  }

  return errors;
};
