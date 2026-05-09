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

export function StepParties({ data, updateData }: StepProps) {
  return (
    <div className="space-y-6 py-4">
      <div className="p-4 rounded-lg border border-border bg-slate-50/50 dark:bg-slate-900/30 space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">Owner / Lessor</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ownerName">Owner's Name</Label>
            <Input
              id="ownerName"
              placeholder="Full name of the property owner"
              value={data.ownerName}
              onChange={(e) => updateData({ ownerName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lessorName">Lessor's Name</Label>
            <Input
              id="lessorName"
              placeholder="Full name of the lessor"
              value={data.lessorName}
              onChange={(e) => updateData({ lessorName: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="lessorEmiratesId">Lessor's Emirates ID</Label>
            <Input
              id="lessorEmiratesId"
              placeholder="784-XXXX-XXXXXXX-X"
              value={data.lessorEmiratesId}
              onChange={(e) => updateData({ lessorEmiratesId: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              <Label htmlFor="lessorLicenseNo">License No.</Label>
              <Input
                id="lessorLicenseNo"
                placeholder="If Company"
                value={data.lessorLicenseNo}
                onChange={(e) => updateData({ lessorLicenseNo: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lessorLicensingAuthority">Licensing Authority</Label>
              <Input
                id="lessorLicensingAuthority"
                placeholder="e.g. DED"
                value={data.lessorLicensingAuthority}
                onChange={(e) => updateData({ lessorLicensingAuthority: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-border bg-slate-50/50 dark:bg-slate-900/30 space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">Tenant</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="tenantName">Tenant's Name</Label>
            <Input
              id="tenantName"
              placeholder="Full name of the tenant"
              value={data.tenantName}
              onChange={(e) => updateData({ tenantName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tenantEmiratesId">Tenant's Emirates ID</Label>
            <Input
              id="tenantEmiratesId"
              placeholder="784-XXXX-XXXXXXX-X"
              value={data.tenantEmiratesId}
              onChange={(e) => updateData({ tenantEmiratesId: e.target.value })}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="tenantLicenseNo">License No.</Label>
            <Input
              id="tenantLicenseNo"
              placeholder="If Company"
              value={data.tenantLicenseNo}
              onChange={(e) => updateData({ tenantLicenseNo: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tenantLicensingAuthority">Licensing Authority</Label>
            <Input
              id="tenantLicensingAuthority"
              placeholder="e.g. DED"
              value={data.tenantLicensingAuthority}
              onChange={(e) => updateData({ tenantLicensingAuthority: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
