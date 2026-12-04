# Every animation

| Where | Tool | Purpose | Duration | Reduced / Off |
|---|---|---|---|---|
| Journey, style A | GSAP ScrollTrigger (pin + scrub 0.5) | Explanation: the figure regains movement | Follows scroll (≈450% viewport) | Falls back to chapters |
| Journey, style B | CSS `animation-timeline: view()` | Same story, no JS | Follows scroll | Falls back to chapters (also when unsupported) |
| Journey, style C | IntersectionObserver + CSS fade | Same story, step by step | 320 ms × tempo, opacity only | Off: instant |
| Chapter text | CSS keyframe fade | Prevent a jarring swap; text never moves | 320 ms × tempo | Off: none |
| Home hero | CSS stroke draw + GSAP pose tween | Delight / explanation, once per visit | 0.8 s draw + 0.7 s step, × tempo | Final pose shown, no draw |
| Exercise demos | GSAP timeline loop, Pause/Play | Explanation of the movement | 0.9 s per move + 0.35 s hold | Reduced: starts paused; Off: two still frames |
| Floor plan | CSS transform transition | Spatial consistency | 480 ms × tempo, strong ease-in-out | Instant |
| Design panel | CSS transition + `@starting-style` | Feedback, grows from trigger | 180 ms × tempo | Reduced: fade; Off: none |
| Buttons | CSS `scale(0.96)` on press | Feedback | 160 ms | None |
| Theme change | CSS colour transition on `html` | Prevent a jarring change | 240 ms | Off: none |
