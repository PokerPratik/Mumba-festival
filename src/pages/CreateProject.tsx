import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Basic Info", "Credits", "Media", "Review"];

const CreateProject = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", type: "Feature Film", logline: "", genre: "Drama",
    director: "", producer: "", cast: "",
    trailerLink: "",
  });

  const update = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => navigate("/dashboard/projects");

  return (
    <div className="p-6 md:p-8 max-w-3xl space-y-6">
      <button onClick={() => navigate(-1)} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <h1 className="text-2xl font-display font-bold text-primary">Create New Project</h1>

      {/* Stepper */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold",
              i <= step ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
            )}>
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={cn("text-sm hidden sm:inline", i <= step ? "text-foreground font-medium" : "text-muted-foreground")}>{s}</span>
            {i < steps.length - 1 && <div className="w-8 h-px bg-border" />}
          </div>
        ))}
      </div>

      <Card>
        <CardContent className="p-6 space-y-5">
          {step === 0 && (
            <>
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="My Film Title" />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={form.type} onValueChange={(v) => update("type", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Feature Film">Feature Film</SelectItem>
                    <SelectItem value="Short Film">Short Film</SelectItem>
                    <SelectItem value="Documentary">Documentary</SelectItem>
                    <SelectItem value="Screenplay">Screenplay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Genre</Label>
                <Select value={form.genre} onValueChange={(v) => update("genre", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Drama", "Thriller", "Comedy", "Horror", "Sci-Fi", "Documentary", "Animation"].map((g) => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Logline</Label>
                <Textarea value={form.logline} onChange={(e) => update("logline", e.target.value)} placeholder="A brief summary of your project..." rows={3} />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label>Director</Label>
                <Input value={form.director} onChange={(e) => update("director", e.target.value)} placeholder="Director name" />
              </div>
              <div className="space-y-2">
                <Label>Producer</Label>
                <Input value={form.producer} onChange={(e) => update("producer", e.target.value)} placeholder="Producer name" />
              </div>
              <div className="space-y-2">
                <Label>Cast (comma separated)</Label>
                <Textarea value={form.cast} onChange={(e) => update("cast", e.target.value)} placeholder="Actor 1, Actor 2, ..." rows={3} />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label>Poster</Label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground">
                  <p className="text-sm">Drag and drop your poster here, or click to browse</p>
                  <p className="text-xs mt-1">(Upload functionality is simulated for this prototype)</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Trailer Link</Label>
                <Input value={form.trailerLink} onChange={(e) => update("trailerLink", e.target.value)} placeholder="https://youtube.com/..." />
              </div>
            </>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-lg">Review Your Project</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">Title:</span> <span className="font-medium">{form.title || "—"}</span></div>
                <div><span className="text-muted-foreground">Type:</span> <span className="font-medium">{form.type}</span></div>
                <div><span className="text-muted-foreground">Genre:</span> <span className="font-medium">{form.genre}</span></div>
                <div><span className="text-muted-foreground">Director:</span> <span className="font-medium">{form.director || "—"}</span></div>
                <div><span className="text-muted-foreground">Producer:</span> <span className="font-medium">{form.producer || "—"}</span></div>
              </div>
              {form.logline && <div className="text-sm"><span className="text-muted-foreground">Logline:</span> <p className="mt-1">{form.logline}</p></div>}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Previous
        </Button>
        {step < steps.length - 1 ? (
          <Button onClick={() => setStep(step + 1)} className="bg-accent text-accent-foreground hover:bg-accent/90">
            Next <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleSave} className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Check className="h-4 w-4 mr-2" /> Save Project
          </Button>
        )}
      </div>
    </div>
  );
};

export default CreateProject;
