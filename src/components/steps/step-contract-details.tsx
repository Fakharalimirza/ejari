/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContractFormData } from "../../types/contract";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface StepProps {
  data: ContractFormData;
  updateData: (updates: Partial<ContractFormData>) => void;
}

export function StepContractDetails({ data, updateData }: StepProps) {
  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="contractDate">Date of Contract Creation</Label>
        <Input
          id="contractDate"
          type="date"
          value={data.contractDate}
          onChange={(e) => updateData({ contractDate: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="contractFrom">Contract Start Date</Label>
          <Input
            id="contractFrom"
            type="date"
            value={data.contractFrom}
            onChange={(e) => updateData({ contractFrom: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contractTo">Contract End Date</Label>
          <Input
            id="contractTo"
            type="date"
            value={data.contractTo}
            onChange={(e) => updateData({ contractTo: e.target.value })}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="annualRent">Annual Rent (AED)</Label>
          <Input
            id="annualRent"
            placeholder="e.g. 85,000"
            value={data.annualRent}
            onChange={(e) => updateData({ annualRent: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contractValue">Total Value (AED)</Label>
          <Input
            id="contractValue"
            placeholder="e.g. 85,000"
            value={data.contractValue}
            onChange={(e) => updateData({ contractValue: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="securityDepositAmount">Security Deposit (AED)</Label>
          <Input
            id="securityDepositAmount"
            placeholder="e.g. 5,000"
            value={data.securityDepositAmount}
            onChange={(e) => updateData({ securityDepositAmount: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="modeOfPayment">Mode of Payment</Label>
        <Input
          id="modeOfPayment"
          placeholder="e.g. 4 Cheques"
          value={data.modeOfPayment}
          onChange={(e) => updateData({ modeOfPayment: e.target.value })}
        />
      </div>
    </div>
  );
}
