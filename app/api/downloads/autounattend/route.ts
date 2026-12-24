import { UNATTEND_FILENAME, readUnattendBytes } from "@/lib/unattend";
import {
  resolveDownloadAccess,
  setDownloadAccessCookie,
  swedishError,
} from "@/lib/windows-xml-payment";

export async function GET(request: Request) {
  const access = await resolveDownloadAccess(request);

  if (!access.allowed) {
    return swedishError("Betalning krävs för att ladda ner eller visa autounattend.xml.", 403);
  }

  if (access.sessionId) {
    await setDownloadAccessCookie({ mode: "stripe", sessionId: access.sessionId });
  }

  const file = readUnattendBytes();

  return new Response(file, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Content-Disposition": `attachment; filename="${UNATTEND_FILENAME}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
