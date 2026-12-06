"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog, focusOpener } from "@/components/ui/Dialog";

export function StyleguideDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={(event) => {
          focusOpener(event);
          setOpen(true);
        }}
      >
        Open a dialog
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} label="Team member">
        <h3 className="t-title">Team member</h3>
        <p className="mt-4">A biography opens here from the About page. Escape or the close button returns you to the page.</p>
      </Dialog>
    </>
  );
}
