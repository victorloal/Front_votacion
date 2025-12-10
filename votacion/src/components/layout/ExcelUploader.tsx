import { useState } from "react";
import * as XLSX from "xlsx";

interface ExcelUploaderProps {
  onDataLoaded: (rows: any[]) => void;
  label: string;
}

export default function ExcelUploader({ onDataLoaded, label }: ExcelUploaderProps) {
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<any[]>([]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt) => {
      const data = evt.target?.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const parsed = XLSX.utils.sheet_to_json<any>(sheet, { header: 1 });

      if (parsed.length === 0) return;

      const extractedHeaders = parsed[0];
      const extractedRows = parsed.slice(1).map((row: any[]) => {
        const obj: any = {};
        extractedHeaders.forEach((header: string, i: number) => {
          obj[header] = row[i];
        });
        return obj;
      });

      setHeaders(extractedHeaders);
      setRows(extractedRows);
      onDataLoaded(extractedRows);
    };

    reader.readAsBinaryString(file);
  };

  const handleCellChange = (rowIndex: number, header: string, value: string) => {
    const updated = [...rows];
    updated[rowIndex][header] = value;

    setRows(updated);
    onDataLoaded(updated);
  };

  return (
    <div className="space-y-4">
      {/* Label */}
      <label className="text-base font-semibold tracking-wide">
        {label}
      </label>

      {/* Input file */}
      <div className="flex items-center gap-3">
        <input
          type="file"
          accept=".xlsx, .xls"
          onChange={handleFile}
          className="border rounded-xl px-4 py-2 text-sm cursor-pointer transition-all duration-150 hover:shadow-sm"
        />
      </div>

      {/* Table */}
      {rows.length > 0 && (
        <div className="overflow-auto border rounded-2xl shadow-sm max-h-96 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="sticky top-0 backdrop-blur">
                {headers.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 font-medium border whitespace-nowrap text-left text-sm tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="transition-all duration-100 hover:bg-gray-50"
                >
                  {headers.map((h) => (
                    <td key={h} className="border px-3 py-2">
                      <input
                        type="text"
                        value={row[h] ?? ""}
                        onChange={(e) =>
                          handleCellChange(rowIndex, h, e.target.value)
                        }
                        className="w-full px-2 py-1 border rounded-lg text-sm focus:outline-none focus:ring-1"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
