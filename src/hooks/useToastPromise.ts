import { getFriendlyErrorMessage } from "@/utils/errorHandler";
import { toast } from "sonner";

export const useToastPromise = () => {
  const execute = <T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
    },
    params?: {
      duration?: number;
      suppressError?: (error: unknown) => boolean;
      position?:
        | "top-right"
        | "top-center"
        | "top-left"
        | "bottom-right"
        | "bottom-center"
        | "bottom-left";
    },
  ): Promise<T> => {
    if (params?.suppressError) {
      const id = toast.loading(messages.loading, {
        position: params.position ?? "top-right",
      });

      return promise.then(
        (result) => {
          toast.success(messages.success, {
            id,
            duration: params.duration ?? 4000,
            position: params.position ?? "top-right",
          });
          return result;
        },
        (error: unknown) => {
          if (params.suppressError?.(error)) {
            toast.dismiss(id);
          } else {
            toast.error(getFriendlyErrorMessage(error), {
              id,
              duration: params.duration ?? 4000,
              position: params.position ?? "top-right",
            });
          }
          throw error;
        },
      );
    }

    toast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: (error) => getFriendlyErrorMessage(error),
      duration: params?.duration ?? 4000,
      position: params?.position ?? "top-right",
    });

    return promise;
  };

  return { execute };
};
