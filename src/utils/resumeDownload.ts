const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46, 0x2d]; // "%PDF-"

function isPdfBuffer(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 64) return false;
  const header = new Uint8Array(buffer, 0, PDF_MAGIC.length);
  return PDF_MAGIC.every((byte, idx) => header[idx] === byte);
}

function getCandidateUrls(resumeUrl: string): string[] {
  const trimmed = resumeUrl.trim();
  if (!trimmed) return [];

  if (/^https?:\/\//i.test(trimmed)) {
    return [trimmed];
  }

  const normalized = trimmed.replace(/^\/+/, '');
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const candidates = [
    trimmed,
    `${base}/${normalized}`,
    `./${normalized}`
  ];

  return Array.from(new Set(candidates));
}

export async function downloadValidatedPdf(
  resumeUrl: string,
  filename: string
): Promise<{ ok: true } | { ok: false; reason: string }> {
  const candidates = getCandidateUrls(resumeUrl);
  if (candidates.length === 0) {
    return {
      ok: false,
      reason: 'No resume file path is configured.'
    };
  }

  let sawInvalidContent = false;

  for (const url of candidates) {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) continue;

      const buffer = await response.arrayBuffer();
      if (!isPdfBuffer(buffer)) {
        sawInvalidContent = true;
        continue;
      }

      const blob = new Blob([buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Delay revocation so browsers finish reading the blob before cleanup.
      window.setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 30000);

      return { ok: true };
    } catch {
      // Try next candidate URL.
    }
  }

  if (sawInvalidContent) {
    return {
      ok: false,
      reason:
        'The hosted resume file did not return a valid PDF. Use Print / Save as PDF instead.'
    };
  }

  return {
    ok: false,
    reason:
      'Could not load the resume PDF file. Use Print / Save as PDF instead.'
  };
}
