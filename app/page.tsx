import { permanentRedirect } from "next/navigation";

// Vaste (308) doorsturing, zodat Google / en /home niet als dubbele pagina's ziet.
export default function RootPage() {
  permanentRedirect("/home");
}
