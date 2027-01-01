# Cloud Club · Mint edition

Open [/learner/cloud-club](/learner/cloud-club) on a running Study Buddy server for the in-memory preview in English, Simplified Chinese or Traditional Chinese. This route does not read a family session or save responses. Reload to clear everything. For the paired sample, sign in at /learner, choose Cloud Club and use Classic view to return to account controls. The theme is opt-in for any paired learner. Pass decoration and bonus practice last only in the open experience. Family mode retains the existing sample activity, review and withdrawal behaviour. Day 5 is a simulated time jump. Use fictional work only, as described in [family access](../../engineering/family-access.md).

## First playthrough

1. On the home screen, use the rotate button when WebGL is available. Start the show, pick a charm and save the crew pass.
2. Open Merch desk. Draw or type a method, try a hint, submit and retry. The total of 42 is seven equal shares, each worth six. Five blue shares make 30.
3. Preview rehearsal. The 32 minutes cover eight shares. Three warm-up shares make 12 minutes. The check starts without the earlier hint.
4. Open the collection and look for the chosen charm on the show poster. Try the optional encore. Lightsticks, photocards and the three-part curtain call have answers of 20, 32 and 15. Passes and artwork do not depend on correctness.

## Content

The [lesson catalogue](../../../src/content/ratios/index.ts) defines the two sample questions and provisional NSW mapping. [Ratio arithmetic](../../../src/learning/ratio.ts) derives their keys. [Pilot transitions](../../../src/learning/pilot.ts) preserve evidence against the revision attempted. [Shared screens](../../../src/components/learner/Session.tsx) own feedback and sharing across presentations. The optional [encore pack](../../../src/content/cloud-club.ts) practises the same ratio skill without adding any parent evidence. To prepare new bonus questions, update the pack ID, prompts, units, ordered parts, total and zero-based target together. Independently verify the answers and update [the checks](../../../src/content/cloud-club.test.ts). Revisit the [weekly plan](../../../plans/learner-worlds.md) before introducing saved weekly assignments. Avoid overwriting a previously attempted family task.

## Character source

[Mint.blend](Mint.blend) is editable in Blender 4.3. It contains the original curves, modifiers, studio lighting and camera. [build.py](build.py) regenerates the scene, [front](front.png) and [rear](back.png) views, [web mesh](../../../public/cloud-club/mint.glb) and [fallback render](../../../public/cloud-club/mint.png). Run it in an isolated Python 3.11 environment with bpy 4.3.0 and numpy below 2. Rebuilding overwrites those generated files, so preserve manual edits separately.

The [turnaround](mint-turnaround.png) sets proportions. The [angles](mint-angles.png) inform depth. Scale and back-of-head volume are estimates. The figure is approximately ten Blender units from sole to crown, origin at floor centre, facing negative Y with Z up. The left temple carries two stars and the right hip carries the charm. Hands and folds are simplified. The GLB uses Y up. Head, Wave and Rest are rigid pivots. The [Three.js viewer](../../../src/worlds/cloud-club/Mint.tsx) animates the greeting and head motion, respects reduced motion and uses the PNG when WebGL 2 is unavailable. The [expression concepts](mint-expressions.png) are reference art for future face controls.

The GLB inventory showed 14 nodes, 10 meshes, 11 materials and no external assets. A desktop Chromium check displayed the model from the front and after two quarter turns. The development preview also supports keyboard use. Phone Chromium and tablet WebKit are emulated layouts. Physical device performance and live Supabase sessions still need verification.
