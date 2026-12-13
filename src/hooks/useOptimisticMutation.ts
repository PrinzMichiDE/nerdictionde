"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";

/**
 * Standardisierte Optimistic Mutation Hook
 * Kombiniert TanStack Query useMutation mit Toast-Feedback & Rollback
 */

export interface OptimisticMutationContext<TData> {
  previousData?: TData;
  [key: string]: unknown;
}

export interface UseOptimisticMutationOptions<
  TData = unknown,
  TError = Error,
  TVariables = void,
  TContext = OptimisticMutationContext<TData>
> {
  mutationFn: (variables: TVariables) => Promise<TData>;
  /** Optional: Custom Erfolgs-Toast */
  successToast?: { title: string; description?: string; variant?: "default" | "destructive" };
  /** Optional: Custom Fehler-Toast (Default: destruktiv mit Error-Message) */
  errorToast?: { title: string; description?: string; variant?: "default" | "destructive" } | ((error: TError) => { title: string; description?: string; variant?: "default" | "destructive" });
  /** Optional: Callback vor Mutation (für optimistisches Update) */
  onMutate?: (variables: TVariables) => Promise<TContext> | TContext;
  /** Optional: Callback bei Fehler (für Rollback + Toast) */
  onError?: (error: TError, variables: TVariables, context: TContext | undefined) => Promise<void> | void;
  /** Optional: Callback bei Erfolg (für Toast + Invalidation) */
  onSuccess?: (data: TData, variables: TVariables, context: TContext | undefined) => Promise<void> | void;
  /** Optional: Callback nach Abschluss (immer ausgeführt) */
  onSettled?: (data: TData | undefined, error: TError | null, variables: TVariables, context: TContext | undefined) => Promise<void> | void;
}

export function useOptimisticMutation<
  TData = unknown,
  TError = Error,
  TVariables = void,
  TContext = OptimisticMutationContext<TData>
>(options: UseOptimisticMutationOptions<TData, TError, TVariables, TContext>) {
  const queryClient = useQueryClient();

  return useMutation<TData, TError, TVariables, TContext>({
    mutationFn: options.mutationFn,
    onMutate: options.onMutate,
    onError: async (error, variables, context) => {
      const errorMsg = error instanceof Error ? error.message : "Ein unerwarteter Fehler ist aufgetreten";
      const toastConfig = typeof options.errorToast === "function"
        ? options.errorToast(error)
        : options.errorToast ?? { title: "Fehler", description: errorMsg, variant: "destructive" as const };
      
      toast({ ...toastConfig, variant: toastConfig.variant ?? "destructive" });

      if (options.onError) {
        await options.onError(error, variables, context);
      }
    },
    onSuccess: async (data, variables, context) => {
      if (options.successToast) {
        toast({ ...options.successToast, variant: options.successToast.variant ?? "default" });
      }
      if (options.onSuccess) {
        await options.onSuccess(data, variables, context);
      }
    },
    onSettled: async (data, error, variables, context) => {
      if (options.onSettled) {
        await options.onSettled(data, error, variables, context);
      }
    },
  });
}

/**
 * Helper für häufige Patterns - konkrete Typen statt Generics
 */

// Toggle Pattern (Like/Follow/Bookmark)
export interface ToggleVariables {
  id: string;
  enabled: boolean;
}

export interface ToggleItem {
  id: string;
  enabled: boolean;
  [key: string]: unknown;
}

export function useToggleMutation(options: {
  mutationFn: (variables: ToggleVariables) => Promise<ToggleItem>;
  queryKey: readonly unknown[];
  successToast?: { title: string; description?: string };
  errorToast?: { title: string; description?: string };
}) {
  const queryClient = useQueryClient();

  return useMutation<ToggleItem, Error, ToggleVariables, { previousData: ToggleItem[] | undefined }>({
    mutationFn: options.mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: options.queryKey });
      const previousData = queryClient.getQueryData<ToggleItem[]>(options.queryKey);
      queryClient.setQueryData<ToggleItem[]>(options.queryKey, (old = []) =>
        old.map((item) =>
          item.id === variables.id ? { ...item, enabled: variables.enabled } : item
        )
      );
      return { previousData };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(options.queryKey, context.previousData);
      }
      const errorMsg = _err instanceof Error ? _err.message : "Fehler";
      toast({ variant: "destructive", title: "Fehler", description: errorMsg });
    },
    onSuccess: () => {
      if (options.successToast) {
        toast({ ...options.successToast, variant: "default" });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: options.queryKey });
    },
  });
}

// Create Pattern (neues Item erstellen)
export interface CreateVariables {
  [key: string]: unknown;
}

export interface CreateItem {
  id: string;
  [key: string]: unknown;
}

export function useCreateMutation(options: {
  mutationFn: (variables: CreateVariables) => Promise<CreateItem>;
  queryKey: readonly unknown[];
  getTempId: (variables: CreateVariables) => string;
  successToast?: { title: string; description?: string };
  errorToast?: { title: string; description?: string };
}) {
  const queryClient = useQueryClient();

  return useMutation<CreateItem, Error, CreateVariables, { previousData: CreateItem[] | undefined }>({
    mutationFn: options.mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: options.queryKey });
      const previousData = queryClient.getQueryData<CreateItem[]>(options.queryKey);
      const tempItem = { ...variables, id: options.getTempId(variables), _optimistic: true } as CreateItem;
      queryClient.setQueryData<CreateItem[]>(options.queryKey, (old = []) => [...old, tempItem]);
      return { previousData };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(options.queryKey, context.previousData);
      }
      const errorMsg = _err instanceof Error ? _err.message : "Fehler";
      toast({ variant: "destructive", title: "Fehler", description: errorMsg });
    },
    onSuccess: (data) => {
      queryClient.setQueryData<CreateItem[]>(options.queryKey, (old = []) =>
        old.map((item) => ("_optimistic" in item && (item as { _optimistic?: boolean })._optimistic ? data : item))
      );
      if (options.successToast) {
        toast({ ...options.successToast, variant: "default" });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: options.queryKey });
    },
  });
}

// Delete Pattern
export interface DeleteVariables {
  id: string;
}

export interface DeleteItem {
  id: string;
  [key: string]: unknown;
}

export function useDeleteMutation(options: {
  mutationFn: (variables: DeleteVariables) => Promise<void>;
  queryKey: readonly unknown[];
  successToast?: { title: string; description?: string };
  errorToast?: { title: string; description?: string };
}) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, DeleteVariables, { previousData: DeleteItem[] | undefined }>({
    mutationFn: options.mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: options.queryKey });
      const previousData = queryClient.getQueryData<DeleteItem[]>(options.queryKey);
      queryClient.setQueryData<DeleteItem[]>(options.queryKey, (old = []) =>
        old.filter((item) => item.id !== variables.id)
      );
      return { previousData };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(options.queryKey, context.previousData);
      }
      const errorMsg = _err instanceof Error ? _err.message : "Fehler";
      toast({ variant: "destructive", title: "Fehler", description: errorMsg });
    },
    onSuccess: () => {
      if (options.successToast) {
        toast({ ...options.successToast, variant: "default" });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: options.queryKey });
    },
  });
}