import { useState } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const CATEGORIES = [
  { value: "ITR", label: "ITR (Income Tax Return)" },
  { value: "GST", label: "GST Returns" },
  { value: "TAX_DOCUMENTS", label: "Tax Documents" },
  { value: "PAN_CARD", label: "PAN Card" },
  { value: "AADHAAR_CARD", label: "Aadhaar Card" },
  { value: "FINANCIAL_STATEMENTS", label: "Financial Statements" },
  { value: "INVOICES", label: "Invoices" },
  { value: "BANK_STATEMENTS", label: "Bank Statements" },
  { value: "OTHER", label: "Other" },
];

const FINANCIAL_YEARS = [
  "2024-25", "2023-24", "2022-23", "2021-22", "2020-21",
  "2019-20", "2018-19", "2017-18"
];

interface UploadDocumentFormProps {
  onUpload: (phoneNumber: string, file: File, category: string, financialYear: string, description?: string) => void;
  phoneNumber: string;
}

export default function UploadDocumentForm({ onUpload, phoneNumber }: UploadDocumentFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [category, setCategory] = useState<string>("");
  const [financialYear, setFinancialYear] = useState<string>("2024-25");
  const [description, setDescription] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFile && phoneNumber && category && financialYear) {
      onUpload(phoneNumber, selectedFile, category, financialYear, description || undefined);
      setSelectedFile(null);
      setCategory("");
      setFinancialYear("2024-25");
      setDescription("");
    }
  };

  const handleClearFile = () => {
    setSelectedFile(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Single File</CardTitle>
        <CardDescription>
          Upload one PDF file for the client
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category" data-testid="label-category">
              Document Category *
            </Label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger data-testid="select-category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="financial-year" data-testid="label-financial-year">
              Financial Year *
            </Label>
            <Select value={financialYear} onValueChange={setFinancialYear} required>
              <SelectTrigger data-testid="select-financial-year">
                <SelectValue placeholder="Select financial year" />
              </SelectTrigger>
              <SelectContent>
                {FINANCIAL_YEARS.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="file-upload" data-testid="label-file">
              Document File *
            </Label>
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover-elevate">
              {!selectedFile ? (
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF files up to 10MB
                    </p>
                  </div>
                  <Input
                    id="file-upload"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    data-testid="input-file"
                    required
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Upload className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium" data-testid="text-selected-file">
                      {selectedFile.name}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleClearFile}
                    data-testid="button-clear-file"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" data-testid="label-description">
              Description (Optional)
            </Label>
            <Textarea
              id="description"
              placeholder="Add notes or description for this document..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              data-testid="input-description"
              rows={3}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={!selectedFile || !phoneNumber || !category || !financialYear}
            data-testid="button-upload"
          >
            Upload Document
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
