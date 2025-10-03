# How to Add Your Logo Images

## Step 1: Add Your Logo Files

Place your logo images in the `public` folder:

```
public/
├── sh-technologies-logo.png
└── avishkar-tech-logo.png
```

**Supported formats:** PNG, JPG, SVG, WEBP  
**Recommended size:** 40x40px to 80x80px (or use SVG for scalability)

---

## Step 2: Update the Code

Once you've added your logo files to the `public` folder, open `app/page.tsx` and make these changes:

### Add the Image import at the top:

```tsx
import Image from "next/image";
```

### Replace the header logos:

**Find this code (around line 150-168):**

```tsx
<header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
  <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
      <Grid2X2 size={18} />
    </div>
    <div>
      <h1 className="text-lg font-semibold text-slate-900">SH Technologies</h1>
      <p className="text-xs text-slate-500">Academic Projects • Research • Software</p>
    </div>
  </div>
  <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 text-white">
      <Grid2X2 size={18} />
    </div>
    <div>
      <h1 className="text-lg font-semibold text-slate-900">Avishkar Tech Solutions</h1>
      <p className="text-xs text-slate-500">Innovation • Development • Excellence</p>
    </div>
  </div>
</header>
```

**Replace with:**

```tsx
<header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
  <div className="flex items-center gap-3">
    <Image 
      src="/sh-technologies-logo.png" 
      alt="SH Technologies Logo" 
      width={40} 
      height={40}
      className="rounded-xl"
    />
    <div>
      <h1 className="text-lg font-semibold text-slate-900">SH Technologies</h1>
      <p className="text-xs text-slate-500">Academic Projects • Research • Software</p>
    </div>
  </div>
  <div className="flex items-center gap-3">
    <Image 
      src="/avishkar-tech-logo.png" 
      alt="Avishkar Tech Solutions Logo" 
      width={40} 
      height={40}
      className="rounded-xl"
    />
    <div>
      <h1 className="text-lg font-semibold text-slate-900">Avishkar Tech Solutions</h1>
      <p className="text-xs text-slate-500">Innovation • Development • Excellence</p>
    </div>
  </div>
</header>
```

---

## Step 3: Test

Save the file and check your browser - you should see your logo images!

---

## Tips

- **SVG logos:** Change file extension to `.svg` in the code
- **Different sizes:** Adjust the `width={40}` and `height={40}` values
- **No rounded corners:** Remove `className="rounded-xl"`
- **Add shadow:** Add `className="rounded-xl shadow-md"`

## Troubleshooting

❌ **Logo not showing?**
- Check the file name matches exactly (case-sensitive)
- Make sure the file is in the `public` folder (not `public/images`)
- Refresh your browser (Ctrl+F5)

✅ **It works!** Your logos are now live!

