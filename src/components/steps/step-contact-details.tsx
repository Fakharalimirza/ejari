/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContractFormData } from "../../types/contract";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { validateEmail, validatePhone } from "../../lib/validation";

interface StepProps {
  data: ContractFormData;
  updateData: (updates: Partial<ContractFormData>) => void;
}

export function StepContactDetails({ data, updateData }: StepProps) {
  const tenantEmailValid = validateEmail(data.tenantEmail);
  const lessorEmailValid = validateEmail(data.lessorEmail);
  const tenantPhoneValid = validatePhone(data.tenantPhone);
  const lessorPhoneValid = validatePhone(data.lessorPhone);

  return (
    <div className="space-y-4 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="tenantEmail">Tenant Email</Label>
          <Input
            id="tenantEmail"
            type="email"
            placeholder="tenant@example.com"
            value={data.tenantEmail}
            onChange={(e) => updateData({ tenantEmail: e.target.value })}
            className={!tenantEmailValid ? "border-destructive" : ""}
          />
          {!tenantEmailValid && <p className="text-xs text-destructive">Invalid email format</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="lessorEmail">Lessor Email</Label>
          <Input
            id="lessorEmail"
            type="email"
            placeholder="lessor@example.com"
            value={data.lessorEmail}
            onChange={(e) => updateData({ lessorEmail: e.target.value })}
            className={!lessorEmailValid ? "border-destructive" : ""}
          />
          {!lessorEmailValid && <p className="text-xs text-destructive">Invalid email format</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="tenantPhone">Tenant Phone</Label>
          <Input
            id="tenantPhone"
            placeholder="+971 50 000 0000"
            value={data.tenantPhone}
            onChange={(e) => updateData({ tenantPhone: e.target.value })}
            className={!tenantPhoneValid ? "border-destructive" : ""}
          />
          {!tenantPhoneValid && <p className="text-xs text-destructive">Digits, spaces, +, - only</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="lessorPhone">Lessor Phone</Label>
          <Input
            id="lessorPhone"
            placeholder="+971 50 000 0000"
            value={data.lessorPhone}
            onChange={(e) => updateData({ lessorPhone: e.target.value })}
            className={!lessorPhoneValid ? "border-destructive" : ""}
          />
          {!lessorPhoneValid && <p className="text-xs text-destructive">Digits, spaces, +, - only</p>}
        </div>
      </div>
    </div>
  );
}
