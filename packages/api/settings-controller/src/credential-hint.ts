/**
 * Mask a credential so configuration UIs can identify the loaded key without
 * receiving the secret.
 *
 * @module @deepseek-ai/dsh-api-settings-controller/credential-hint
 */

/**
 * Build a recognizable mask from the first and last four characters.
 * Short values collapse to bullets so the mask cannot reconstruct them.
 * @param value - resolved credential; callers must not log it.
 * @returns a hint that does not contain the full secret.
 */
export function credentialHint(value: string): string {
  const trimmed = value.trim()
  if (trimmed.length <= 8) return '••••'
  return `${trimmed.slice(0, 4)}••••${trimmed.slice(-4)}`
}
