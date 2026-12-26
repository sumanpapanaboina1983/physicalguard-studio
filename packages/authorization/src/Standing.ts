export function standing(nowMs: number, expiresMs: number, revoked: boolean, control: boolean) {
  const reason = revoked
    ? "revoked"
    : nowMs < 0 || nowMs >= expiresMs
      ? "expired"
      : !control
        ? "control"
        : "clear";
  return { usable: reason === "clear", reason };
}
