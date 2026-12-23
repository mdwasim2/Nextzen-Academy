import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Container from "../../container/Container";
import { galleryImages } from "../../data/galleryImages";

const categories = ["All", "Practical", "Classes"];

// Photos shown at double size in the "All" view, so seven photos fill the grid evenly
const largeIds = [1, 6, 7];

export default function NextGenGallery() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  // The native dialog handles Escape and keyboard focus
  useEffect(() => {
    if (selected) dialogRef.current.showModal();
  }, [selected]);

  const filtered = active === "All" ? galleryImages : galleryImages.filter((i) => i.category === active);

  return (
    <section className="py-12 lg:py-16">
      <Container>
        <div className="flex gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={`h-11 rounded-lg px-4 font-medium transition-colors duration-150 ${
                active === category ? "bg-ink text-white" : "text-body hover:bg-ink/5 hover:text-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Open photo: ${item.title}`}
              onClick={() => setSelected(item)}
              className={`group relative aspect-4/3 overflow-hidden rounded-xl ${
                active !== "All" || largeIds.includes(item.id) ? "col-span-2 row-span-2" : ""
              }`}
            >
              <img src={item.img} alt="" className="size-full object-cover transition-opacity duration-150 group-hover:opacity-90" />
            </button>
          ))}
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(1000px,calc(100vw-32px))] overflow-hidden rounded-2xl bg-white backdrop:bg-ink/85"
      >
        {selected && (
          <>
            <img src={selected.img} alt={selected.title} className="max-h-[75svh] w-full bg-ink object-contain" />
            <div className="flex items-center justify-between py-3 pr-3 pl-6">
              <p className="font-medium text-ink">{selected.title}</p>
              <button
                type="button"
                aria-label="Close photo"
                onClick={() => dialogRef.current.close()}
                className="grid size-11 place-items-center rounded-lg text-ink transition-colors duration-150 hover:bg-ink/5"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
