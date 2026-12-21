// Confere o conteúdo real do arquivo (assinatura/"magic bytes"),
// já que o tipo informado pelo navegador pode ser falsificado.
const startsWith = (buffer, bytes) =>
  buffer.length >= bytes.length && bytes.every((byte, i) => buffer[i] === byte);

const PDF = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-
const DOC = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]; // OLE (Word 97-2003)
const ZIP = [0x50, 0x4b, 0x03, 0x04]; // DOCX é um ZIP

const EXPECTED = {
  "application/pdf": (b) => startsWith(b, PDF),
  "application/msword": (b) => startsWith(b, DOC),
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": (b) =>
    startsWith(b, ZIP) && b.includes("word/"),
};

export const isFileContentValid = (file) => {
  if (!file?.buffer) return false;
  const check = EXPECTED[file.mimetype];
  return Boolean(check && check(file.buffer));
};
