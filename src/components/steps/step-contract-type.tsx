/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContractFormData } from "../../types/contract";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface StepProps {
  data: ContractFormData;
  updateData: (updates: Partial<ContractFormData>) => void;
}

export function StepContractType({ data, updateData }: StepProps) {
  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="propertyUsage">Property Usage</Label>
        <Select
          value={data.propertyUsage}
          onValueChange={(value: any) => updateData({ propertyUsage: value })}
        >
          <SelectTrigger id="propertyUsage">
            <SelectValue placeholder="Select usage type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Residential">Residential</SelectItem>
            <SelectItem value="Commercial">Commercial</SelectItem>
            <SelectItem value="Industrial">Industrial</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground">
          Select the primary purpose of the property being leased.
        </p>
      </div>
    </div>
  );
}
