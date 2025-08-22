export function slugify(text = "") {
return text
.toString()
.toLowerCase()
.trim()
.replace(/\s+/g, "-")
.replace(/&/g, "-and-")
.replace(/[^\w-]+/g, "")
.replace(/--+/g, "-");
}


export function uniqueSlug(title, existingSlugs = new Set()) {
let base = slugify(title || "untitled");
let slug = base; let i = 1;
while (existingSlugs.has(slug)) { slug = `${base}-${i++}`; }
return slug;
}