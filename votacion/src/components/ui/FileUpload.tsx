interface FileUploadProps {
  label: string;
  accept?: string;
  onChange: (file: File | null) => void;
}

export function FileUpload({
  label,
  accept = ".xlsx,.xls",
  onChange,
}: FileUploadProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-medium text-gray-700">{label}</label>

      <input
        type="file"
        accept={accept}
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        className="border p-2 rounded-lg bg-white"
      />
    </div>
  );
}
