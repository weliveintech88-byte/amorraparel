import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Upload, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products/$id")({
  component: ProductEditor,
});

type Form = {
  name: string;
  slug: string;
  description: string;
  price: string;
  compare_at_price: string;
  category_id: string | null;
  stock: string;
  active: boolean;
  featured: boolean;
  is_new: boolean;
  images: string[];
};

const empty: Form = {
  name: "", slug: "", description: "", price: "0", compare_at_price: "",
  category_id: null, stock: "0", active: true, featured: false, is_new: false, images: [],
};

function ProductEditor() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const isNew = id === "new";
  const [form, setForm] = useState<Form>(empty);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    supabase.from("categories").select("id,name").then(({ data }) => setCategories(data ?? []));
    if (!isNew) {
      supabase.from("products").select("*").eq("id", id).single().then(({ data, error }) => {
        if (error || !data) return;
        setForm({
          name: data.name, slug: data.slug, description: data.description ?? "",
          price: String(data.price), compare_at_price: data.compare_at_price ? String(data.compare_at_price) : "",
          category_id: data.category_id, stock: String(data.stock),
          active: data.active, featured: data.featured, is_new: data.is_new,
          images: data.images ?? [],
        });
      });
    }
  }, [id, isNew]);

  const upload = async (file: File) => {
    setUploading(true);
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file);
    if (error) { toast.error(error.message); setUploading(false); return; }
    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    setForm((f) => ({ ...f, images: [...f.images, data.publicUrl] }));
    setUploading(false);
  };

  const save = async () => {
    setSaving(true);
    const payload = {
      name: form.name,
      slug: form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: form.description,
      price: Number(form.price),
      compare_at_price: form.compare_at_price ? Number(form.compare_at_price) : null,
      category_id: form.category_id,
      stock: Number(form.stock),
      active: form.active, featured: form.featured, is_new: form.is_new,
      images: form.images,
    };
    const res = isNew
      ? await supabase.from("products").insert(payload)
      : await supabase.from("products").update(payload).eq("id", id);
    setSaving(false);
    if (res.error) return toast.error(res.error.message);
    toast.success("Saved");
    navigate({ to: "/admin/products" });
  };

  return (
    <div className="max-w-3xl">
      <Link to="/admin/products" className="inline-flex items-center text-sm text-muted-foreground mb-4 hover:text-foreground">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Link>
      <h1 className="font-display text-4xl mb-8">{isNew ? "New product" : "Edit product"}</h1>

      <div className="space-y-6 bg-card border border-border rounded-lg p-6">
        <div className="grid grid-cols-2 gap-4">
          <div><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><Label>Slug</Label><Input value={form.slug} placeholder="auto-from-name" onChange={(e) => setForm({ ...form, slug: e.target.value })} /></div>
        </div>
        <div><Label>Description</Label><Textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div className="grid grid-cols-3 gap-4">
          <div><Label>Price (R)</Label><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
          <div><Label>Compare-at price</Label><Input type="number" value={form.compare_at_price} onChange={(e) => setForm({ ...form, compare_at_price: e.target.value })} /></div>
          <div><Label>Stock</Label><Input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
        </div>
        <div>
          <Label>Category</Label>
          <Select value={form.category_id ?? ""} onValueChange={(v) => setForm({ ...form, category_id: v || null })}>
            <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
            <SelectContent>
              {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Images</Label>
          <div className="flex flex-wrap gap-3 mt-2">
            {form.images.map((url, i) => (
              <div key={i} className="relative w-24 h-24 rounded border border-border overflow-hidden">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setForm({ ...form, images: form.images.filter((_, j) => j !== i) })}
                  className="absolute top-1 right-1 bg-background/80 rounded-full p-0.5">
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            <label className="w-24 h-24 rounded border border-dashed border-border flex flex-col items-center justify-center cursor-pointer hover:bg-muted text-xs text-muted-foreground">
              <Upload className="h-4 w-4 mb-1" />
              {uploading ? "..." : "Upload"}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            </label>
          </div>
        </div>

        <div className="flex gap-6 pt-2">
          <label className="flex items-center gap-2"><Switch checked={form.active} onCheckedChange={(v) => setForm({ ...form, active: v })} />Active</label>
          <label className="flex items-center gap-2"><Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />Featured</label>
          <label className="flex items-center gap-2"><Switch checked={form.is_new} onCheckedChange={(v) => setForm({ ...form, is_new: v })} />New</label>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-border">
          <Button variant="outline" asChild><Link to="/admin/products">Cancel</Link></Button>
          <Button onClick={save} disabled={saving || !form.name}>{saving ? "Saving…" : "Save"}</Button>
        </div>
      </div>
    </div>
  );
}
