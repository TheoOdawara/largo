import { encode } from 'uqr';

export type QrCode = { size: number; path: string };

/** Transforma um texto no desenho de um QR code: o lado, em quadrados, e o `d` de um <path>. */
export function drawQrCode(text: string): QrCode {
  const { data, size } = encode(text, { border: 0 });
  const squares = data.flatMap((row, y) =>
    row.flatMap((dark, x) => (dark ? [`M${x} ${y}h1v1h-1z`] : [])),
  );

  return { size, path: squares.join('') };
}
