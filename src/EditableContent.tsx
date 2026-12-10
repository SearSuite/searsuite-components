"use client";

const editable = { contentEditable: 'plaintext-only', suppressContentEditableWarning: true } as const;

export function EditableParagraph({ initialText, placeholder }: { initialText?: string; placeholder?: string }) {
  return <p className="searsuite-editable" {...editable} data-placeholder={placeholder}>{initialText}</p>;
}

export function EditableList({ items }: { items: readonly string[] }) {
  return <ul>{items.map((text, index) => <li className="searsuite-editable" key={index} {...editable}>{text}</li>)}</ul>;
}

export function EditableTable({ label, rows }: { label: string; rows: readonly (readonly string[])[] }) {
  return <table className="searsuite-editable-table" aria-label={label}>
    <thead><tr>{rows[0]?.map((value, column) =>
      <th key={column} scope="col" className="searsuite-editable" {...editable}>{value}</th>)}</tr></thead>
    <tbody>{rows.slice(1).map((cells, row) => <tr key={row}>{cells.map((value, column) =>
      <td key={column} className="searsuite-editable" {...editable}>{value}</td>)}</tr>)}</tbody>
  </table>;
}

export function CoverImage({ src, alt }: { src: string; alt: string }) {
  return <figure className="searsuite-cover-image"><img src={src} alt={alt} /></figure>;
}
