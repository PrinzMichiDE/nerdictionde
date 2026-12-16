"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Review, ReviewCategory, VideoChapter } from "@/types/review";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { upload } from "@vercel/blob/client";
import { Loader2, Upload, X, Plus, Youtube, ListVideo, Trash2, Edit2 } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface FormPanelProps {
  review: Review;
  setReview: (review: Review) => void;
}

export function FormPanel({ review, setReview }: FormPanelProps) {
  const [uploading, setUploading] = useState(false);
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [videoChapters, setVideoChapters] = useState<VideoChapter[]>(review.videoChapters || []);
  const [chapterDialogOpen, setChapterDialogOpen] = useState(false);
  const [editingChapter, setEditingChapter] = useState<VideoChapter | null>(null);
  const [newChapter, setNewChapter] = useState({ videoId: "", title: "", timestamp: 0, description: "" });
  const [savingChapter, setSavingChapter] = useState(false);
  const { toast } = useToast();

  const handleChange = <K extends keyof Review>(field: K, value: Review[K]) => {
    setReview({ ...review, [field]: value });
  };

  // Video Chapters Management
  const fetchVideoChapters = async () => {
    try {
      const res = await fetch(`/api/reviews/${review.id}/video-chapters`);
      if (res.ok) {
        const data = await res.json();
        setVideoChapters(data);
      }
    } catch (error) {
      console.error("Failed to fetch video chapters:", error);
    }
  };

  const handleCreateChapter = async () => {
    if (!newChapter.videoId || !newChapter.title.trim() || newChapter.timestamp < 0) {
      toast({ title: "Fehler", description: "Video-ID, Titel und Timestamp sind erforderlich.", variant: "destructive" });
      return;
    }
    setSavingChapter(true);
    try {
      const res = await fetch(`/api/reviews/${review.id}/video-chapters`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoId: newChapter.videoId.trim(),
          title: newChapter.title.trim(),
          timestamp: newChapter.timestamp,
          description: newChapter.description.trim() || null,
        }),
      });
      if (res.ok) {
        toast({ title: "Erstellt", description: "Video-Kapitel wurde hinzugefügt." });
        setNewChapter({ videoId: "", title: "", timestamp: 0, description: "" });
        setChapterDialogOpen(false);
        await fetchVideoChapters();
      } else {
        const err = await res.json();
        toast({ title: "Fehler", description: err.error || "Erstellen fehlgeschlagen.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Fehler", description: "Netzwerkfehler beim Erstellen.", variant: "destructive" });
    } finally {
      setSavingChapter(false);
    }
  };

  const handleUpdateChapter = async () => {
    if (!editingChapter) return;
    if (!editingChapter.title.trim() || editingChapter.timestamp < 0) {
      toast({ title: "Fehler", description: "Titel und Timestamp sind erforderlich.", variant: "destructive" });
      return;
    }
    setSavingChapter(true);
    try {
      const res = await fetch(`/api/reviews/${review.id}/video-chapters`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterId: editingChapter.id,
          videoId: editingChapter.videoId,
          title: editingChapter.title.trim(),
          timestamp: editingChapter.timestamp,
          description: editingChapter.description?.trim() || null,
        }),
      });
      if (res.ok) {
        toast({ title: "Gespeichert", description: "Video-Kapitel wurde aktualisiert." });
        setEditingChapter(null);
        await fetchVideoChapters();
      } else {
        const err = await res.json();
        toast({ title: "Fehler", description: err.error || "Aktualisieren fehlgeschlagen.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Fehler", description: "Netzwerkfehler beim Speichern.", variant: "destructive" });
    } finally {
      setSavingChapter(false);
    }
  };

  const handleDeleteChapter = async (chapterId: string) => {
    if (!confirm("Diesen Video-Kapitel wirklich löschen?")) return;
    try {
      const res = await fetch(`/api/reviews/${review.id}/video-chapters?chapterId=${chapterId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast({ title: "Gelöscht", description: "Video-Kapitel wurde entfernt." });
        await fetchVideoChapters();
      } else {
        const err = await res.json();
        toast({ title: "Fehler", description: err.error || "Löschen fehlgeschlagen.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Fehler", description: "Netzwerkfehler beim Löschen.", variant: "destructive" });
    }
  };

  const openEditDialog = (chapter: VideoChapter) => {
    setEditingChapter(chapter);
    setChapterDialogOpen(true);
  };

  const openCreateDialog = () => {
    // Pre-fill with first YouTube video if available
    const firstVideo = review.youtubeVideos?.[0] || "";
    setNewChapter({ videoId: firstVideo, title: "", timestamp: 0, description: "" });
    setEditingChapter(null);
    setChapterDialogOpen(true);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;

    const file = event.target.files[0];
    setUploading(true);

    try {
      const newBlob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/media/upload",
      });

      handleChange("images", [...review.images, newBlob.url]);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Upload fehlgeschlagen.");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...review.images];
    newImages.splice(index, 1);
    handleChange("images", newImages);
  };

  const addYouTubeVideo = () => {
    if (newVideoUrl && newVideoUrl.trim()) {
      const currentVideos = review.youtubeVideos || [];
      handleChange("youtubeVideos", [...currentVideos, newVideoUrl.trim()]);
      setNewVideoUrl("");
    }
  };

  const handleVideoUrlKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addYouTubeVideo();
    }
  };

  const removeYouTubeVideo = (index: number) => {
    const newVideos = [...(review.youtubeVideos || [])];
    newVideos.splice(index, 1);
    handleChange("youtubeVideos", newVideos);
  };

  return (
    <div className="space-y-6 pb-8">
      <Tabs defaultValue="de" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="de">Deutsch</TabsTrigger>
          <TabsTrigger value="en">English</TabsTrigger>
        </TabsList>
        
        <TabsContent value="de" className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Titel (DE)</Label>
            <Input
              id="title"
              value={review.title}
              onChange={(e) => handleChange("title", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Inhalt (Markdown - DE)</Label>
            <Textarea
              id="content"
              className="min-h-[400px] resize-none font-mono text-sm"
              value={review.content}
              onChange={(e) => handleChange("content", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
                <Label htmlFor="pros" className="text-success">Pros (DE)</Label>
                <Textarea
                id="pros"
                className="min-h-[100px] border-success/20 focus:border-success"
                value={review.pros.join("\n")}
                onChange={(e) => handleChange("pros", e.target.value.split("\n").filter(line => line.trim() !== ""))}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="cons" className="text-destructive">Cons (DE)</Label>
                <Textarea
                id="cons"
                className="min-h-[100px] border-destructive/20 focus:border-destructive"
                value={review.cons.join("\n")}
                onChange={(e) => handleChange("cons", e.target.value.split("\n").filter(line => line.trim() !== ""))}
                />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="en" className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="title_en">Title (EN)</Label>
            <Input
              id="title_en"
              value={review.title_en || ""}
              onChange={(e) => handleChange("title_en", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content_en">Content (Markdown - EN)</Label>
            <Textarea
              id="content_en"
              className="min-h-[400px] resize-none font-mono text-sm"
              value={review.content_en || ""}
              onChange={(e) => handleChange("content_en", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
                <Label htmlFor="pros_en" className="text-success">Pros (EN)</Label>
                <Textarea
                id="pros_en"
                className="min-h-[100px] border-success/20 focus:border-success"
                value={(review.pros_en || []).join("\n")}
                onChange={(e) => handleChange("pros_en", e.target.value.split("\n").filter(line => line.trim() !== ""))}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="cons_en" className="text-destructive">Cons (EN)</Label>
                <Textarea
                id="cons_en"
                className="min-h-[100px] border-destructive/20 focus:border-destructive"
                value={(review.cons_en || []).join("\n")}
                onChange={(e) => handleChange("cons_en", e.target.value.split("\n").filter(line => line.trim() !== ""))}
                />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <div className="space-y-2 border-t pt-4">
        <Label htmlFor="slug">Slug</Label>
        <Input
          id="slug"
          value={review.slug}
          onChange={(e) => handleChange("slug", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
            <Label htmlFor="category">Kategorie</Label>
            <Select 
                value={review.category} 
                onValueChange={(v) => handleChange("category", v as ReviewCategory)}
            >
                <SelectTrigger>
                    <SelectValue placeholder="Kategorie" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="game">Game</SelectItem>
                    <SelectItem value="movie">Film</SelectItem>
                    <SelectItem value="series">Serie</SelectItem>
                </SelectContent>
            </Select>
        </div>

        <div className="space-y-2">
            <Label htmlFor="score">Score (0-100)</Label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="100"
                value={review.score}
                onChange={(e) => handleChange("score", parseInt(e.target.value) || 0)}
                className="flex-1 accent-primary"
                aria-label="Score"
              />
              <Input
                id="score"
                type="number"
                min="0"
                max="100"
                value={review.score}
                onChange={(e) => handleChange("score", parseInt(e.target.value) || 0)}
                className="w-24 shrink-0"
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span className={review.score >= 80 ? "font-medium text-success" : ""}>80+ = Top</span>
              <span>100</span>
            </div>
        </div>
      </div>

      {/* Image Management */}
      <div className="space-y-4 border-t pt-4">
        <Label>Bilder {review.category === "game" ? "(IGDB Auto-Sync aktiv)" : ""}</Label>
        
        <div className="grid grid-cols-3 gap-2">
          {review.images.map((url, i) => (
            <div key={i} className="group relative aspect-video overflow-hidden rounded-md border">
              <Image src={url} alt={`Bild ${i}`} fill className="object-cover" unoptimized />
              <button
                onClick={() => removeImage(i)}
                aria-label={`Bild ${i + 1} entfernen`}
                className="absolute right-1 top-1 rounded-full bg-destructive p-1 text-destructive-foreground opacity-0 transition-opacity group-hover:opacity-100"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          
          {review.category !== "game" && (
            <label className="flex aspect-video cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-muted-foreground/40 bg-muted/5 transition-colors hover:border-primary/50">
              {uploading ? (
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              ) : (
                <>
                  <Upload className="mb-1 h-6 w-6 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Hochladen</span>
                </>
              )}
              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={uploading} />
            </label>
          )}
        </div>
      </div>

      {/* YouTube Videos Management */}
      <div className="space-y-4 border-t pt-4">
        <Label className="flex items-center gap-2">
          <Youtube className="h-4 w-4" />
          YouTube Videos & Trailer
        </Label>
        
        <div className="flex gap-2">
          <Input
            id="youtube-url"
            placeholder="YouTube URL oder Video-ID (z.B. dQw4w9WgXcQ)"
            value={newVideoUrl}
            onChange={(e) => setNewVideoUrl(e.target.value)}
            onKeyPress={handleVideoUrlKeyPress}
            className="flex-1"
            aria-label="YouTube URL oder Video-ID"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addYouTubeVideo}
            disabled={!newVideoUrl.trim()}
            aria-label="Video hinzufügen"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        
        {(review.youtubeVideos || []).length > 0 && (
          <div className="space-y-3">
            {(review.youtubeVideos || []).map((videoId, i) => (
              <div key={i} className="flex items-center gap-3 rounded-md border bg-muted/30 p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm text-muted-foreground">
                    {videoId}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeYouTubeVideo(i)}
                  aria-label={`Video ${i + 1} entfernen`}
                  className="shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
        
        {(review.youtubeVideos || []).length === 0 && (
          <p className="text-sm text-muted-foreground italic">
            Noch keine Videos hinzugefügt. Füge ein YouTube-Video oder einen Trailer hinzu.
          </p>
        )}
      </div>

      {/* Video Chapters Management */}
      {(review.youtubeVideos || []).length > 0 && (
        <div className="space-y-4 border-t pt-4">
          <Label className="flex items-center gap-2">
            <ListVideo className="h-4 w-4" />
            Video-Kapitel (Timestamps)
          </Label>
          <p className="text-xs text-muted-foreground">
            Füge Kapitel mit Timestamps zu YouTube-Videos hinzu. Nutzer können im Frontend direkt zu Kapiteln springen.
          </p>

          {videoChapters.length > 0 && (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {videoChapters.map((chapter) => (
                <div key={chapter.id} className="flex items-center gap-3 rounded-md border bg-muted/30 p-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">{chapter.title}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono tabular-nums">
                        {Math.floor(chapter.timestamp / 60)}:{String(chapter.timestamp % 60).padStart(2, "0")}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-mono">
                        {chapter.videoId}
                      </span>
                      {chapter.description && (
                        <span className="truncate max-w-[200px]">{chapter.description}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(chapter)}
                      aria-label={`Kapitel "${chapter.title}" bearbeiten`}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteChapter(chapter.id)}
                      aria-label={`Kapitel "${chapter.title}" löschen`}
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={openCreateDialog}
            className="w-full justify-start gap-2"
            disabled={savingChapter}
          >
            <Plus className="h-4 w-4" />
            Kapitel hinzufügen
          </Button>

          {/* Chapter Dialog */}
          <Dialog open={chapterDialogOpen} onOpenChange={setChapterDialogOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>{editingChapter ? "Kapitel bearbeiten" : "Neues Kapitel"}</DialogTitle>
                <DialogDescription>
                  {editingChapter
                    ? "Bearbeite die Details dieses Video-Kapitels."
                    : "Füge ein neues Kapitel zu einem YouTube-Video hinzu."}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="space-y-2">
                  <Label htmlFor="chapter-video-id">Video-ID</Label>
                  <Select
                    value={editingChapter ? editingChapter.videoId : newChapter.videoId}
                    onValueChange={(v) => editingChapter
                      ? setEditingChapter({ ...editingChapter, videoId: v })
                      : setNewChapter({ ...newChapter, videoId: v })}
                    disabled={!!editingChapter}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Video auswählen" />
                    </SelectTrigger>
                    <SelectContent>
                      {(review.youtubeVideos || []).map((vid, idx) => (
                        <SelectItem key={vid} value={vid}>
                          Video {idx + 1} ({vid})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chapter-title">Titel</Label>
                  <Input
                    id="chapter-title"
                    placeholder="z.B. Gameplay, Fazit, Benchmark"
                    value={editingChapter ? editingChapter.title : newChapter.title}
                    onChange={(e) => editingChapter
                      ? setEditingChapter({ ...editingChapter, title: e.target.value })
                      : setNewChapter({ ...newChapter, title: e.target.value })}
                    maxLength={200}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chapter-timestamp">Timestamp (Sekunden)</Label>
                  <div className="flex items-center gap-3">
                    <Input
                      id="chapter-timestamp"
                      type="number"
                      min="0"
                      value={editingChapter ? editingChapter.timestamp : newChapter.timestamp}
                      onChange={(e) => editingChapter
                        ? setEditingChapter({ ...editingChapter, timestamp: parseInt(e.target.value) || 0 })
                        : setNewChapter({ ...newChapter, timestamp: parseInt(e.target.value) || 0 })}
                      className="w-24"
                    />
                    <Input
                      type="text"
                      value={editingChapter
                        ? `${Math.floor(editingChapter.timestamp / 60)}:${String(editingChapter.timestamp % 60).padStart(2, "0")}`
                        : `${Math.floor(newChapter.timestamp / 60)}:${String(newChapter.timestamp % 60).padStart(2, "0")}`}
                      readOnly
                      className="w-20 text-center text-muted-foreground font-mono"
                      aria-label="Formatierte Zeit MM:SS"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Format: Sekunden (z.B. 125 = 2:05)</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chapter-description">Beschreibung (optional)</Label>
                  <Textarea
                    id="chapter-description"
                    placeholder="Kurze Beschreibung des Kapitels..."
                    value={editingChapter ? (editingChapter.description || "") : newChapter.description}
                    onChange={(e) => editingChapter
                      ? setEditingChapter({ ...editingChapter, description: e.target.value })
                      : setNewChapter({ ...newChapter, description: e.target.value })}
                    rows={3}
                    maxLength={1000}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => { setChapterDialogOpen(false); setEditingChapter(null); }}>
                  Abbrechen
                </Button>
                <Button onClick={editingChapter ? handleUpdateChapter : handleCreateChapter} disabled={savingChapter}>
                  {savingChapter ? "Speichert…" : (editingChapter ? "Speichern" : "Erstellen")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {review.category === "game" && (
        <div className="space-y-2 border-t pt-4">
            <Label htmlFor="specs">Systemanforderungen (JSON)</Label>
            <Textarea
              id="specs"
              className="min-h-[150px] resize-none font-mono text-xs"
              value={JSON.stringify(review.specs || {}, null, 2)}
              onChange={(e) => {
                try {
                  const val = JSON.parse(e.target.value);
                  handleChange("specs", val);
                } catch (err) {
                  // Silently fail while typing invalid JSON
                }
              }}
            />
            <p className="text-xs text-muted-foreground italic">Änderungen werden nur übernommen, wenn das JSON valide ist.</p>
        </div>
      )}
    </div>
  );
}
