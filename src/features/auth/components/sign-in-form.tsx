"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOffOutlined";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { type FieldError, useForm } from "react-hook-form";

import { routes } from "@/shared/config/routes";
import { useRouter } from "@/shared/i18n/navigation";

import { signIn } from "../actions";
import {
  type Credentials,
  credentialsSchema,
  isValidationKey,
} from "../model/credentials";
import type { SignInError } from "../model/errors";
import { SAMPLE_CREDENTIALS } from "../model/sample-account";

interface SignInFormProps {
  /** Offers the sample account, while there is no API. */
  sampleMode: boolean;
  sessionExpired: boolean;
}

export const SignInForm = ({ sampleMode, sessionExpired }: SignInFormProps) => {
  const t = useTranslations("signIn");
  const router = useRouter();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState<SignInError>();
  const [isLeaving, setIsLeaving] = useState(false);
  const { formState, handleSubmit, register, reset } = useForm<Credentials>({
    resolver: zodResolver(credentialsSchema),
    defaultValues: { email: "", password: "" },
  });
  const isBusy = formState.isSubmitting || isLeaving;

  const submit = async (credentials: Credentials) => {
    setError(undefined);
    try {
      const result = await signIn(credentials);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setIsLeaving(true);
      router.replace(routes.home);
    } catch {
      setError("serviceUnavailable");
    }
  };

  const describe = (fieldError?: FieldError) =>
    isValidationKey(fieldError?.message)
      ? t(`validation.${fieldError.message}`)
      : undefined;

  return (
    <Stack
      component="form"
      noValidate
      spacing={3}
      onSubmit={handleSubmit(submit)}
    >
      {sessionExpired && !error && (
        <Alert severity="warning">{t("sessionExpired")}</Alert>
      )}
      {error && <Alert severity="error">{t(`errors.${error}`)}</Alert>}
      <TextField
        {...register("email")}
        type="email"
        label={t("email")}
        autoComplete="email"
        error={Boolean(formState.errors.email)}
        helperText={describe(formState.errors.email)}
        required
      />
      <TextField
        {...register("password")}
        type={isPasswordVisible ? "text" : "password"}
        label={t("password")}
        autoComplete="current-password"
        error={Boolean(formState.errors.password)}
        helperText={describe(formState.errors.password)}
        required
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  edge="end"
                  aria-label={t(
                    isPasswordVisible ? "hidePassword" : "showPassword"
                  )}
                  onClick={() => {
                    setIsPasswordVisible(!isPasswordVisible);
                  }}
                >
                  {isPasswordVisible ? (
                    <VisibilityOffIcon />
                  ) : (
                    <VisibilityIcon />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      <Button type="submit" size="large" loading={isBusy}>
        {t("submit")}
      </Button>
      {sampleMode && (
        <Alert severity="info">
          {t("sampleNotice")}
          <Button
            size="small"
            color="info"
            variant="outlined"
            disabled={isBusy}
            sx={{ display: "block", mt: 1.5 }}
            onClick={() => {
              reset(SAMPLE_CREDENTIALS);
              void handleSubmit(submit)();
            }}
          >
            {t("sampleAction")}
          </Button>
        </Alert>
      )}
    </Stack>
  );
};
