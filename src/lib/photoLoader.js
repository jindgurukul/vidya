// next/image loader for API photos: picks one of the ready-made sizes.
export const photoLoader =
  (sizes) =>
  ({ width }) =>
    (sizes.find((s) => s.width >= width) ?? sizes[sizes.length - 1]).url;
