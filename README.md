# Harbor Homes Rugs UI 🏺 (Next.js + Tailwind CSS)

Inspired by **[Jaipur Rugs](https://www.jaipurrugs.com/in/)**, **Harbor Homes Rugs** is a luxury handmade carpet & home decor platform designed for high performance, storytelling, and seamless **ASP.NET Core Web API** backend connectivity.

---

## 🌟 Key Features

1. **Editorial Luxury Architecture:**
   - Warm cream & earth aesthetic (`#faf8f5`, `#24211e`, `#996535`) with Playfair Display serif typography.
   - Announcement bar with White-Glove delivery and Experience Store locations.
2. **Signature Collections & Stories:**
   - **The Manchaha Edit:** 1-of-1 artisan-designed rugs directly from rural looms with artisan profiles (Shanti Devi, Ustad Ghulam Rasool).
   - **Royal Heritage Silk:** Pure Mulberry & Bamboo silk hand-knotted gallery.
   - **Architectural Minimalist:** Undyed organic wool and textured loop piles.
   - **Indus Dhurries:** Reversible flatweaves and kilims.
3. **Granular Jaipur-Style Filter System:**
   - By Weave Technique (Hand-Knotted, Hand-Tufted, Flatweave).
   - By Space (Living Room, Bedroom, Dining, Hallway Runners, Luxury Silk).
   - By Style (Modern, Traditional, Minimalist, Contemporary).
   - Real-time live search and availability filter (*Ready to Ship* vs *Made to Order*).
4. **Interactive Product Quick-View Modal:**
   - Multi-angle zoom gallery, size selector with dynamic INR price calculation, knot density specifications, and WhatsApp concierge integration.
5. **.NET Backend Ready (`src/services/api.ts`):**
   - Automatically queries `https://localhost:7001/api/rugs` when configured.
   - Gracefully falls back to high-fidelity curated data when .NET backend is offline during frontend development.

---

## 🚀 Getting Started

### 1. Run Development Server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production:
```bash
npm run build
npm start
```

---

## 🔗 Connecting with ASP.NET Core Web API (.NET 8/9)

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set your .NET API URL:
   ```env
   NEXT_PUBLIC_API_URL=https://localhost:7001/api
   ```
3. Enable CORS in your .NET backend `Program.cs`:
   ```csharp
   builder.Services.AddCors(options => {
       options.AddPolicy("AllowNextJs", policy => {
           policy.WithOrigins("http://localhost:3000")
                 .AllowAnyHeader()
                 .AllowAnyMethod();
       });
   });

   // Inside middleware pipeline:
   app.UseCors("AllowNextJs");
   ```

