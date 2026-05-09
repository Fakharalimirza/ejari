/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { format, parseISO } from "date-fns";
import { ContractFormData } from "../types/contract";
import { Separator } from "./ui/separator";

interface ReviewSectionProps {
  data: ContractFormData;
}

export function ReviewSection({ data }: ReviewSectionProps) {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "—";
    try {
      return format(parseISO(dateStr), "dd MMM yyyy");
    } catch (e) {
      return dateStr;
    }
  };

  const Section = ({ title, items }: { title: string; items: { label: string; value: string }[] }) => (
    <div className="space-y-3">
      <h3 className="font-semibold text-blue-700">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
        {items.map((item, i) => (
          <div key={i} className="flex justify-between border-b border-gray-100 pb-1">
            <span className="text-muted-foreground">{item.label}:</span>
            <span className="font-medium">{item.value || "—"}</span>
          </div>
        ))}
      </div>
      <Separator className="my-4" />
    </div>
  );

  return (
    <div className="space-y-6 py-4">
      <Section
        title="Contract Summary"
        items={[
          { label: "Contract Date", value: formatDate(data.contractDate) },
          { label: "Property Usage", value: data.propertyUsage }
        ]}
      />
      
      <Section
        title="Owner / Lessor"
        items={[
          { label: "Owner Name", value: data.ownerName },
          { label: "Lessor Name", value: data.lessorName },
          { label: "Lessor Emirates ID", value: data.lessorEmiratesId },
          { label: "Lessor License No.", value: data.lessorLicenseNo },
          { label: "Lessor Email", value: data.lessorEmail },
          { label: "Lessor Phone", value: data.lessorPhone },
        ]}
      />

      <Section
        title="Tenant"
        items={[
          { label: "Tenant Name", value: data.tenantName },
          { label: "Tenant Emirates ID", value: data.tenantEmiratesId },
          { label: "Tenant License No.", value: data.tenantLicenseNo },
          { label: "Tenant Email", value: data.tenantEmail },
          { label: "Tenant Phone", value: data.tenantPhone },
        ]}
      />

      <Section
        title="Property Details"
        items={[
          { label: "Building", value: data.buildingName },
          { label: "Location", value: data.location },
          { label: "Type", value: data.propertyType },
          { label: "Property No.", value: data.propertyNo },
          { label: "Area (s.m)", value: data.propertyArea },
          { label: "DEWA No.", value: data.premisesNoDewa },
          { label: "Plot No.", value: data.plotNo },
          { label: "Makani No.", value: data.makaniNo },
        ]}
      />

      <Section
        title="Contract Terms"
        items={[
          { label: "Period From", value: formatDate(data.contractFrom) },
          { label: "Period To", value: formatDate(data.contractTo) },
          { label: "Annual Rent", value: data.annualRent },
          { label: "Contract Value", value: data.contractValue },
          { label: "Security Deposit", value: data.securityDepositAmount },
          { label: "Payment Mode", value: data.modeOfPayment },
        ]}
      />

      <div className="space-y-3">
        <h3 className="font-semibold text-blue-700">Additional Terms</h3>
        <ul className="list-disc list-inside text-sm space-y-1">
          {data.additionalTerms.filter(t => t.trim()).length > 0 ? (
            data.additionalTerms.filter(t => t.trim()).map((term, i) => (
              <li key={i} className="text-muted-foreground">{term}</li>
            ))
          ) : (
            <li className="text-muted-foreground italic">No additional terms provided</li>
          )}
        </ul>
      </div>
    </div>
  );
}
