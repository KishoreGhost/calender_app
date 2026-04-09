📅 Calendar Flip Wireframe (Terminal Style)
+--------------------------------------------------+
|                [ Month: April 2026 ]              |
|--------------------------------------------------|
|  Sun   Mon   Tue   Wed   Thu   Fri   Sat          |
|--------------------------------------------------|
|        1     2     3     4     5     6            |
|  7     8     9    10    11    12    13            |
| 14    15    16    17    18    19    20            |
| 21    22    23    24    25    26    27            |
| 28    29    30                                 → |
+--------------------------------------------------+

              [ < Prev ]   [ Next > ]
🔄 Flip Animation Concept (Frame-by-frame)
👉 Frame 1 (Current Month)
   ┌──────────────────────────────┐
   │        April 2026            │
   │         (Visible)            │
   └──────────────────────────────┘
👉 Frame 2 (Mid Flip)
   ┌───────────────┐┌───────────────┐
   │ April 2026    ││ May 2026      │
   │ (rotating ↘)  ││ (rotating ↗)  │
   └───────────────┘└───────────────┘
👉 Frame 3 (Next Month Visible)
   ┌──────────────────────────────┐
   │         May 2026             │
   │         (Visible)            │
   └──────────────────────────────┘
🧠 Interaction Logic (Wireframe Behavior)
User clicks "Next >"
        ↓
Trigger flip animation
        ↓
Rotate current month out (Y-axis)
        ↓
Bring next month in
        ↓
Update state → Month = May