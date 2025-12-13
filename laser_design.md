# Laser Pricing Section Design

### 1. Visual Style & Colors
*   **Background**: Dark Purple (`#2D1B28`)
*   **Ambient Lighting**:
    *   Top-left: Pink blur (`#E83C91/20`)
    *   Bottom-right: Soft Pink blur (`#FF8FB7/20`)
    *   Overlay: Grainy noise SVG with `opacity-20` and `mix-blend-overlay`
*   **Text Gradients**:
    *   "Permanent Laser": Gradient `from-[#FFB3D1] via-white to-[#E83C91]` (Light Pink -> White -> Dark Pink)
*   **Service Card Styling**:
    *   Background: `bg-white/5` (glassmorphism)
    *   Border: `border-white/10`
    *   Hover: Transitions to `bg-white/10`, `border-[#E83C91]/50`, adds shadow.
*   **Feature Card Styling**:
    *   Small cards with `bg-white/5` and `backdrop-blur-sm`.

### 2. Text Content
*   **Heading**: "Permanent Laser Hair Removal"
*   **Description**: "Experience the future of smooth skin. Our medical-grade Sapphire laser technology offers painless, effective, and permanent hair reduction suitable for all skin types."
*   **Key Features**:
    1.  Painless Treatment
    2.  No Side Effects
    3.  Qualified Pros
    4.  100% Hygienic

### 3. Services & Pricing (Sapphire Laser)
| Service Area | Price (₹) |
| :--- | :--- |
| Upper Lips | 500 |
| Under Arms | 2,500 |
| Side Locks | 1,000 |
| Chin Round | 1,000 |
| Chin Extended | 2,000 |
| Full Face (Lower) | 3,500 |
| Full Face | 4,500 |
| Bikini | 2,500 |
| Full Arms | 6,000 |
| Lower Legs | 6,000 |
| Upper Legs | 7,000 |
| Full Legs | 10,000 |
| Full Body | 20,000 |

### 4. Layout Structure
*   **Top Section**:
    *   **Left**: Title, Description, and 4-feature grid (2x2).
    *   **Right**: Large image (Sapphire Laser machine typically) in a rounded container (`rounded-3xl`) with a gradient overlay.
*   **Bottom Section**:
    *   A responsive grid (`md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`) of service cards.
    *   Each card contains: Title (left), Price (right), and an "Add" button/toggle.
