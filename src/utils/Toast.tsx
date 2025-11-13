import { toast } from "sonner";

class toster {
  success(massage: string) {
    toast.success(massage, {
      style: {
        padding: "10px 15px",
        fontSize: "1rem",
        fontWeight: "600",
        color: "#fff",
        wordBreak: "break-word",
        borderColor: "rgba(0,0,0,0)",
        background: "rgba(8, 190, 119, 1)"
      }
    });
  }
  warn(massage: string) {
    toast.warning(massage, {
      style: {
        padding: "10px 15px",
        fontSize: "1rem",
        fontWeight: "600",
        color: "#fff",
        wordBreak: "break-word",
        borderColor: "rgba(236, 112, 22, 1)",
        backgroundColor: "rgba(236, 112, 22, 1)"
      }
    });
  }
  error(massage: string) {
    toast.error(massage, {
      style: {
        padding: "10px 15px",
        fontSize: "1rem",
        fontWeight: "600",
        color: "#fff",
        wordBreak: "break-word",
        borderColor: "rgba(214, 28, 28, 1)",
        backgroundColor: "rgba(214, 28, 28, 1)"
      }
    });
  }
}

export const toasts = new toster();
