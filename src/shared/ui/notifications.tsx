"use client";

import Alert, { type AlertColor } from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import { useTranslations } from "next-intl";
import {
  type ReactNode,
  createContext,
  use,
  useCallback,
  useState,
} from "react";

interface Notification {
  severity: AlertColor;
  message: string;
}

type Notify = (notification: Notification) => void;

const NotificationsContext = createContext<Notify | undefined>(undefined);

interface NotificationsProviderProps {
  children: ReactNode;
}

export const NotificationsProvider = ({
  children,
}: NotificationsProviderProps) => {
  const t = useTranslations("notifications");
  const [current, setCurrent] = useState<Notification & { id: number }>();
  const [isOpen, setIsOpen] = useState(false);

  const notify = useCallback<Notify>(notification => {
    setCurrent(previous => ({ ...notification, id: (previous?.id ?? 0) + 1 }));
    setIsOpen(true);
  }, []);

  return (
    <NotificationsContext value={notify}>
      {children}
      <Snackbar
        key={current?.id}
        open={isOpen}
        autoHideDuration={6000}
        onClose={(_event, reason) => {
          if (reason !== "clickaway") setIsOpen(false);
        }}
      >
        <Alert
          variant="filled"
          severity={current?.severity}
          closeText={t("close")}
          onClose={() => {
            setIsOpen(false);
          }}
        >
          {current?.message}
        </Alert>
      </Snackbar>
    </NotificationsContext>
  );
};

export const useNotify = () => {
  const notify = use(NotificationsContext);
  if (!notify) throw new Error("useNotify requires NotificationsProvider");
  return notify;
};
