"use client";

import { OriginatingOrganizationData } from "@/lib/types";

import { useState } from "react";
import { Button, ButtonProps } from "../../ui/button";
import FormAddEditOriginatingOrganization from "./form-add-edit-originating-organization";

interface Props extends ButtonProps {
  originatingOrganization?: OriginatingOrganizationData;
  initialValue?: string;
  onOriginatingOrganizationAdded: (
    originatingOrganization: OriginatingOrganizationData,
  ) => void;
}

export default function ButtonAddEditOriginatingOrganization({
  originatingOrganization,
  initialValue,
  onOriginatingOrganizationAdded,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        title={
          originatingOrganization
            ? `Update Originating Organization`
            : `Create a new Originating Organization`
        }
        onClick={() => setOpen(true)}
        {...props}
      />
      <FormAddEditOriginatingOrganization
        open={open}
        setOpen={setOpen}
        originatingOrganization={originatingOrganization}
        onOriginatingOrganizationAdded={onOriginatingOrganizationAdded}
        initialValue={initialValue}
      />
    </>
  );
}
