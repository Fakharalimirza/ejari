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

export function StepAdditionalTerms({ data, updateData }: StepProps) {
  const handleTermChange = (index: number, value: string) => {
    const newTerms = [...data.additionalTerms];
    newTerms[index] = value;
    updateData({ additionalTerms: newTerms });
  };

  return (
    <div className="space-y-4 py-4">
      <p className="text-sm text-muted-foreground mb-2">
        Add any additional terms or conditions (optional).
      </p>
      <div className="grid grid-cols-1 gap-3">
        {data.additionalTerms.map((term, index) => (
          <div key={index} className="space-y-1">
            <Label htmlFor={`term-${index}`} className="text-xs">Term {index + 1}</Label>
            <Input
              id={`term-${index}`}
              placeholder={`Additional term ${index + 1}...`}
              value={term}
              onChange={(e) => handleTermChange(index, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
