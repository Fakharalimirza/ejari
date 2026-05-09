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

export function StepPropertyDetails({ data, updateData }: StepProps) {
  return (
    <div className="space-y-4 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="buildingName">Building Name</Label>
          <Input
            id="buildingName"
            placeholder="e.g. Burj Khalifa"
            value={data.buildingName}
            onChange={(e) => updateData({ buildingName: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            placeholder="e.g. Downtown Dubai"
            value={data.location}
            onChange={(e) => updateData({ location: e.target.value })}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="propertyType">Property Type</Label>
          <Input
            id="propertyType"
            placeholder="e.g. Apartment"
            value={data.propertyType}
            onChange={(e) => updateData({ propertyType: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="propertyNo">Property No.</Label>
          <Input
            id="propertyNo"
            placeholder="e.g. 1204"
            value={data.propertyNo}
            onChange={(e) => updateData({ propertyNo: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="propertyArea">Property Area (s.m)</Label>
          <Input
            id="propertyArea"
            placeholder="e.g. 110.5"
            value={data.propertyArea}
            onChange={(e) => updateData({ propertyArea: e.target.value })}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="premisesNoDewa">Premises No. (DEWA)</Label>
          <Input
            id="premisesNoDewa"
            placeholder="e.g. 123456789"
            value={data.premisesNoDewa}
            onChange={(e) => updateData({ premisesNoDewa: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plotNo">Plot No.</Label>
          <Input
            id="plotNo"
            placeholder="e.g. 345-123"
            value={data.plotNo}
            onChange={(e) => updateData({ plotNo: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="makaniNo">Makani No.</Label>
          <Input
            id="makaniNo"
            placeholder="e.g. 12345 67890"
            value={data.makaniNo}
            onChange={(e) => updateData({ makaniNo: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
