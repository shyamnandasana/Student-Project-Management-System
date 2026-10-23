import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Upload, AlertCircle, CheckCircle, FileText } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface BulkUploadProps {
    type: "student" | "faculty"
    onUploadComplete: () => void
}

export function BulkUpload({ type, onUploadComplete }: BulkUploadProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [csvData, setCsvData] = useState("")
    const [defaultPassword, setDefaultPassword] = useState("password123")
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState<any>(null)

    const handleUpload = async () => {
        if (!csvData.trim()) return

        setLoading(true)
        setResult(null)

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type,
                    csvData,
                    defaultPassword: defaultPassword.trim() || "password123"
                })
            })

            const data = await res.json()
            setResult(data)

            if (data.success) {
                setCsvData("")
                onUploadComplete()
            }
        } catch (error) {
            setResult({ success: false, message: "Upload failed due to network error" })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="glass-modern border-cyan-500/20 hover:bg-cyan-500/10 cursor-pointer">
                    <Upload className="h-4 w-4 mr-2" />
                    Bulk Upload
                </Button>
            </DialogTrigger>
            <DialogContent className="glass-modern border-cyan-500/20 max-w-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
                        Bulk Upload {type === 'student' ? 'Students' : 'Faculty'}
                    </DialogTitle>
                    <DialogDescription asChild>
                        <div className="text-xs space-y-1 text-muted-foreground">
                            <div>
                                Format:{" "}
                                <span className="font-mono text-[11px] bg-slate-800 px-1.5 py-0.5 rounded text-cyan-300">
                                    {type === 'student'
                                        ? "Name, Email, Department, Batch, [ID Number], [Password]"
                                        : "Name, Email, Department, [Role], [Password]"}
                                </span>
                            </div>
                            <div className="text-slate-400">
                                * Custom password per row in CSV is optional. If omitted, the default password below will be used.
                            </div>
                        </div>
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-3">
                    <div>
                        <label className="text-xs font-medium text-slate-300 mb-1 block">Default Initial Password</label>
                        <input
                            type="text"
                            value={defaultPassword}
                            onChange={(e) => setDefaultPassword(e.target.value)}
                            placeholder="password123"
                            className="w-full h-9 px-3 rounded-md bg-slate-900 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-medium text-slate-300 mb-1 block">CSV Rows</label>
                        <Textarea
                            placeholder={
                                type === 'student'
                                    ? `John Doe, john@example.com, CS, 2024, 21CS001, secretPass123\nJane Smith, jane@example.com, IT, 2024, 21IT002`
                                    : `Dr. Alan Turing, alan@example.com, CS, FACULTY, pass12345\nDr. Grace Hopper, grace@example.com, IT, FACULTY`
                            }
                            className="min-h-[180px] font-mono text-xs glass-modern border-cyan-500/20 text-slate-100"
                            value={csvData}
                            onChange={(e) => setCsvData(e.target.value)}
                        />
                    </div>

                    {result && (
                        <Alert variant={result.success ? "default" : "destructive"} className={`${result.success ? "border-emerald-500/50 bg-emerald-500/10" : "border-red-500/50 bg-red-500/10"}`}>
                            {result.success ? <CheckCircle className="h-4 w-4 text-emerald-400" /> : <AlertCircle className="h-4 w-4" />}
                            <AlertTitle>{result.success ? "Success" : "Error"}</AlertTitle>
                            <AlertDescription>
                                {result.message}
                                {result.details && (
                                    <div className="mt-2 text-xs opacity-80 max-h-20 overflow-y-auto font-mono">
                                        {result.details.map((d: string, i: number) => <div key={i}>{d}</div>)}
                                    </div>
                                )}
                            </AlertDescription>
                        </Alert>
                    )}

                    <div className="flex justify-end gap-3">
                        <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                        <Button
                            onClick={handleUpload}
                            disabled={loading || !csvData.trim()}
                            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white cursor-pointer"
                        >
                            {loading ? "Processing..." : "Upload & Process"}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
