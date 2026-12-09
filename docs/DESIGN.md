# Lunika UI direction

Source: the user's shared brief: minimalist, playful, warm, modern, mobile-first commerce.

Reading this as: a small 3D-print product store for Indonesian shoppers, with warm workshop character; ENERGY 2 / RHYTHM 2 / MOTION 1.

- Warm ivory surfaces evoke a physical studio and keep product colors prominent. A fixed light theme matches this product-viewing context; do not distort product previews with a theme treatment.
- Dark brown ink gives readable contrast on ivory. Terracotta is reserved for the main buying or recovery action.
- Use a system rounded sans stack for friendly, readable small-screen forms without remote font requests. Header branding uses the logo approved on 2026-12-09: cube mark on the left, with bold lowercase lunika above larger bold studio, both text lines aligned left. Use the transparent PNGs at the existing /brand/ URLs, with brown artwork and no added background. The old vertical logo is removed; retain the existing icon and favicons.
- Store width is 700px, centered. The initial screen is catalog-first, with a compact brand header, product search, and useful empty/error states. No marketing hero, invented collection, testimonial, or fake product shot.
- Use generous space between the store introduction and inventory; tighter spacing connects fields and labels. Product grids are regular because equal products require comparison.
- Soft asymmetric corners on the intro and empty-state panels echo the softened edges of printed desk objects. Inputs use smaller corners to remain visibly editable.
- Motion is limited to hover/press feedback. No auto-rotation or continuous decorative animation.
- Admin uses the same ink and accent with denser content and explicit labels. The shell follows the bbb-web-dashboard pattern: a 208px sidebar on `lg` and up (logo, grouped menu, profile footer with sign-out), and below `lg` a sticky top bar with a menu button that opens the same menu in a left drawer. Each page opens with a sticky page header (title, description, optional actions) above a full-width content area. The sidebar and top bar use the logo's cream (`--sidebar`) so the logo canvas blends. Only routes that exist appear in the menu.
- Public pages (login, forgot password, set password) keep the single-column studio layout without the sidebar.
- Reserve media dimensions, visible focus states, 44px touch targets, and loading/error/empty states. Keep customer pages free of implementation details.
- Implement with Tailwind CSS 4 and shadcn/ui source components local to this repo. The small shadow on shadcn inputs distinguishes editable fields; controls keep the terracotta primary action and studio palette.
