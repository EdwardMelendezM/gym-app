import Swal from "sweetalert2";

interface AlertOptions {
  title?: string;
  text?: string;
  html?: string;
  icon?: "success" | "error" | "warning" | "info" | "question";
  confirmButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
  timer?: number;
  timerProgressBar?: boolean;
}

class AlertService {
  // Configuración base para mantener consistencia visual
  private baseConfig = {
    customClass: {
      popup: "rounded-lg shadow-xl",
      title: "text-lg font-semibold text-gray-900",
      content: "text-gray-600",
      confirmButton:
        "bg-primary hover:bg-primary/90 text-white font-medium py-2 px-4 rounded-md transition-colors",
      cancelButton:
        "bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-md transition-colors mr-2",
    },
    buttonsStyling: false,
  };

  /**
   * Muestra una alerta de éxito
   */
  success(options: AlertOptions | string): Promise<any> {
    const config =
      typeof options === "string"
        ? { text: options, icon: "success" as const }
        : { ...options, icon: "success" as const };

    return Swal.fire({
      ...this.baseConfig,
      ...config,
      confirmButtonText: config.confirmButtonText || "Aceptar",
    });
  }

  /**
   * Muestra una alerta de error
   */
  error(options: AlertOptions | string): Promise<any> {
    const config =
      typeof options === "string"
        ? { text: options, icon: "error" as const }
        : { ...options, icon: "error" as const };

    return Swal.fire({
      ...this.baseConfig,
      ...config,
      confirmButtonText: config.confirmButtonText || "Aceptar",
    });
  }

  /**
   * Muestra una alerta de advertencia
   */
  warning(options: AlertOptions | string): Promise<any> {
    const config =
      typeof options === "string"
        ? { text: options, icon: "warning" as const }
        : { ...options, icon: "warning" as const };

    return Swal.fire({
      ...this.baseConfig,
      ...config,
      confirmButtonText: config.confirmButtonText || "Aceptar",
    });
  }

  /**
   * Muestra una alerta informativa
   */
  info(options: AlertOptions | string): Promise<any> {
    const config =
      typeof options === "string"
        ? { text: options, icon: "info" as const }
        : { ...options, icon: "info" as const };

    return Swal.fire({
      ...this.baseConfig,
      ...config,
      confirmButtonText: config.confirmButtonText || "Aceptar",
    });
  }

  /**
   * Muestra una alerta de confirmación (reemplaza window.confirm)
   */
  async confirm(options: AlertOptions | string): Promise<boolean> {
    const config =
      typeof options === "string"
        ? { text: options, icon: "question" as const }
        : { ...options, icon: "question" as const };

    const result = await Swal.fire({
      ...this.baseConfig,
      ...config,
      showCancelButton: true,
      confirmButtonText: config.confirmButtonText || "Confirmar",
      cancelButtonText: config.cancelButtonText || "Cancelar",
      customClass: {
        ...this.baseConfig.customClass,
        confirmButton:
          "bg-primary hover:bg-primary/90 text-white font-medium py-2 px-4 mx-2 rounded-md transition-colors",
      },
    });

    return result.isConfirmed;
  }

  /**
   * Muestra una alerta de confirmación para eliminación
   */
  async confirmDelete(itemName?: string): Promise<boolean> {
    const result = await Swal.fire({
      ...this.baseConfig,
      title: "¿Estás seguro?",
      text: itemName
        ? `Esta acción eliminará ${itemName} permanentemente.`
        : "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      customClass: {
        ...this.baseConfig.customClass,
        confirmButton:
          "bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 mx-2 rounded-md transition-colors",
      },
    });

    return result.isConfirmed;
  }

  /**
   * Muestra un toast (notificación pequeña)
   */
  toast(options: AlertOptions | string): void {
    const config =
      typeof options === "string"
        ? { text: options, icon: "success" as const }
        : options;

    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: config.timer || 3000,
      timerProgressBar: config.timerProgressBar !== false,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon: config.icon || "success",
      title: config.title || config.text,
    });
  }

  /**
   * Toast de éxito
   */
  toastSuccess(message: string, timer: number = 3000): void {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      background: "#f0fdf4",
      timer,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon: "success",
      title: message,
    });
  }

  /**
   * Toast de error
   */
  toastError(message: string, timer: number = 4000): void {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      background: "#fef2f2",
      timer,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon: "error",
      title: message,
    });
  }

  /**
   * Toast de advertencia
   */
  toastWarning(message: string, timer: number = 4000): void {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      background: "#fefce8",
      timer,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon: "warning",
      title: message,
    });
  }

  /**
   * Toast informativo
   */
  toastInfo(message: string, timer: number = 3000): void {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      background: "#eff6ff",
      timer,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon: "info",
      title: message,
    });
  }

  /**
   * Toast personalizado con más opciones
   */
  toastCustom({
                message,
                icon = "success",
                position = "top-end",
                timer = 3000,
                showProgressBar = true,
                background,
                color,
              }: {
    message: string;
    icon?: "success" | "error" | "warning" | "info" | "question";
    position?:
      | "top"
      | "top-start"
      | "top-end"
      | "center"
      | "center-start"
      | "center-end"
      | "bottom"
      | "bottom-start"
      | "bottom-end";
    timer?: number;
    showProgressBar?: boolean;
    background?: string;
    color?: string;
  }): void {
    const Toast = Swal.mixin({
      toast: true,
      position,
      showConfirmButton: false,
      timer,
      timerProgressBar: showProgressBar,
      background,
      color,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon,
      title: message,
    });
  }

  /**
   * Muestra un loading/spinner
   */
  loading(text: string = "Cargando..."): void {
    Swal.fire({
      title: text,
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  }

  /**
   * Cierra cualquier alerta abierta
   */
  close(): void {
    Swal.close();
  }
}

// Exportar una instancia singleton
export const alertService = new AlertService();

// Exportar también métodos individuales para facilidad de uso
export const {
  success,
  error,
  warning,
  info,
  confirm,
  confirmDelete,
  toast,
  toastSuccess,
  toastError,
  toastWarning,
  toastInfo,
  toastCustom,
  loading,
} = alertService;
