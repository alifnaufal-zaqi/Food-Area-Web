import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";

export function DialogDelete({
  title,
  open,
  loading,
  onSubmit,
  onOpenChange,
}: {
  title: string;
  open: boolean;
  loading: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={onSubmit} className="grid gap-6">
          <DialogHeader>
            <DialogTitle>Hapus {title}</DialogTitle>
            <DialogDescription>
              Apakah anda yakin ingin menghapus <span className="lowercase">{title}</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant={"outline"} />}>Batal</DialogClose>
            <Button type="submit">{loading ? <Loader2 className="animate-spin" /> : "Hapus"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
