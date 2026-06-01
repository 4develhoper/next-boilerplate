"use client";

import Modal from "@/components/ui/custom-modal";
import { cloneElement, isValidElement, ReactNode, useImperativeHandle, useMemo, useRef, useState, type ReactElement } from "react";
import { X } from "react-feather";
import CustomButton from "./custom-button";

const modalSizes = {
  md: "w-lg",
  sm: "w-sm",
  lg: "w-xl",
  full: "w-full",
  screen: "w-screen",
};

export interface TDialogRef {
  open: () => void;
  close: () => void;
}

type DialogProps = {
  triggerLabel?: string;
  trigger?: ReactNode;
  body: ReactNode;
  title?: string;
  closeLabel?: string;
  saveLabel?: string;
  confirmAction?: () => void;
  modalSize?: "sm" | "md" | "lg" | "full" | "screen";
  viewFooter?: boolean;
  closeAfterSubmit?: boolean;
  ref?: React.RefObject<TDialogRef | null>;
};

const Dialog = ({
  triggerLabel = "Ouvrir",
  title = "Titre",
  body,
  closeLabel,
  saveLabel,
  modalSize = "md",
  confirmAction = () => null,
  trigger,
  closeAfterSubmit,
  viewFooter,
  ref,
}: DialogProps) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  const Trigger = useMemo(
    () =>
      trigger && isValidElement(trigger) ? (
        cloneElement(trigger as ReactElement<{ onClick: () => void }>, {
          onClick: () => setOpen(true),
        })
      ) : typeof triggerLabel === "string" && triggerLabel.trim().length > 0 ? (
        <CustomButton
          type="button"
          variant="primary"
          className="px-4"
          onClick={() => setOpen(true)}
        >
          {triggerLabel}
        </CustomButton>
      ) : null,
    [trigger, triggerLabel]
  );

  useImperativeHandle(ref, () => ({
    open: () => setOpen(true),
    close: () => setOpen(false),
  }));

  return (
    <div ref={dialogRef}>
      {Trigger}

      <Modal
        open={open}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      >
        <Modal.Dialog
          className={modalSizes[modalSize]}
          onClick={(event) => event.stopPropagation()}
        >
          <Modal.Content>
            <Modal.Header>
              <h5 className="font-semibold">{title}</h5>
              <CustomButton
                type="button"
                aria-label="Fermer"
                variant="ghost"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 p-0 items-center justify-center transition-colors hover:bg-red-500/10 hover:text-red-500"
              >
                <X size={15} />
              </CustomButton>
            </Modal.Header>

            <Modal.Body>{body}</Modal.Body>

            {viewFooter ? (
              <Modal.Footer>
                {closeLabel ? (
                  <CustomButton
                    type="button"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    {closeLabel}
                  </CustomButton>
                ) : null}
                {saveLabel ? (
                  <CustomButton
                    type="button"
                    onClick={() => {
                      confirmAction();
                      if (closeAfterSubmit) setOpen(false);
                    }}
                  >
                    {saveLabel}
                  </CustomButton>
                ) : null}
              </Modal.Footer>
            ) : null}
          </Modal.Content>
        </Modal.Dialog>
      </Modal>
    </div>
  );
};

export default Dialog;
