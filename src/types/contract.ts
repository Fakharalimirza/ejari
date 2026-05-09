/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ContractFormData {
  // Page Header
  contractDate: string;

  // Owner/Lessor
  ownerName: string;
  lessorName: string;
  lessorEmiratesId: string;
  lessorLicenseNo: string;
  lessorLicensingAuthority: string;
  lessorEmail: string;
  lessorPhone: string;

  // Tenant
  tenantName: string;
  tenantEmiratesId: string;
  tenantLicenseNo: string;
  tenantLicensingAuthority: string;
  tenantEmail: string;
  tenantPhone: string;

  // Property
  propertyUsage: "Residential" | "Commercial" | "Industrial" | "";
  plotNo: string;
  makaniNo: string;
  buildingName: string;
  propertyNo: string;
  propertyType: string;
  propertyArea: string;
  location: string;
  premisesNoDewa: string;

  // Contract
  contractFrom: string;
  contractTo: string;
  contractValue: string;
  annualRent: string;
  securityDepositAmount: string;
  modeOfPayment: string;

  // Additional
  additionalTerms: string[];
}

export const initialFormData: ContractFormData = {
  contractDate: new Date().toISOString().split('T')[0],
  ownerName: "",
  lessorName: "",
  lessorEmiratesId: "",
  lessorLicenseNo: "",
  lessorLicensingAuthority: "",
  lessorEmail: "",
  lessorPhone: "",
  tenantName: "",
  tenantEmiratesId: "",
  tenantLicenseNo: "",
  tenantLicensingAuthority: "",
  tenantEmail: "",
  tenantPhone: "",
  propertyUsage: "",
  plotNo: "",
  makaniNo: "",
  buildingName: "",
  propertyNo: "",
  propertyType: "",
  propertyArea: "",
  location: "",
  premisesNoDewa: "",
  contractFrom: "",
  contractTo: "",
  contractValue: "",
  annualRent: "",
  securityDepositAmount: "",
  modeOfPayment: "",
  additionalTerms: Array(5).fill(""),
};
