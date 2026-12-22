# Detailed solution - A095

The current gain of a 1:2 mirror is accurate when M2 is exactly twice M1 in every respect that affects the current: effective $W/L$, process gradients, orientation and parasitic resistances. Check each layout for unit matching, common centroid, identical orientation and whether it can be wired at all.

### Step 1 — What limits the ratio

The ideal gain is $(W/L)_2/(W/L)_1=2$. In practice:

- edge effects (lithographic and etch bias $\Delta W$, lateral diffusion $\Delta L$) do not scale with width, so two devices of different widths have $(W_2-\Delta W)/(W_1-\Delta W)\ne W_2/W_1$; contact and source/drain resistances also differ unless the devices are copies;
- linear gradients of $K'$, $V_T$ or oxide thickness across the layout shift devices placed at different positions;
- orientation-dependent effects (different lithographic bias in x and y, angled-implant shadowing, stress-dependent mobility) affect a rotated device differently.

A ratio built from identical unit devices, in the same orientation and arranged with a common centroid, cancels all three.

### Step 2 — Comparing the layouts

| Layout | Construction | Unit matched | Same orientation | Common centroid | Verdict |
|---|---|---|---|---|---|
| 1 | one 5/1 and one 10/1 device | no: ratio $(10-\Delta W)/(5-\Delta W)\ne2$ | yes | no | edge effects and gradients enter |
| 2 | two 5/1 units for M2; M1 rotated 90° | yes | no | yes | orientation effects differ between M1 and M2 |
| 3 | three fingers on one shared diffusion | yes (identical drawn fingers) | yes | only as labeled (unwireable); no if relabeled M1–M2A–M2B | cannot be wired with M1 in the center; end-finger M1–M2A–M2B works electrically but loses common centroid and symmetric surroundings/source resistance |
| 4 | three separate, identical 5/1 units, M2A–M1–M2B | yes | yes | yes | most accurate |

Look more closely at Layout 3, whose three gates cross one continuous diffusion to form four regions $R_1 \mid \text{M2A} \mid R_2 \mid \text{M1} \mid R_3 \mid \text{M2B} \mid R_4$:

- **As labeled (center finger as M1)**: $R_2$ is shared by M2A ($\{\mathrm{OUT}, \mathrm{GRD}\}$) and M1 ($\{\mathrm{IN}, \mathrm{GRD}\}$), and $R_3$ is shared by M1 and M2B ($\{\mathrm{OUT}, \mathrm{GRD}\}$). Both $R_2$ and $R_3$ are therefore forced to GRD, leaving M1 with no drain; the labeled common-centroid arrangement cannot be wired as a 1:2 mirror.
- **Relabeled with an end finger as M1 (e.g., M1–M2A–M2B)**: setting $R_1 = \mathrm{IN}$, $R_2 = \mathrm{GRD}$, $R_3 = \mathrm{OUT}$, $R_4 = \mathrm{GRD}$ with all gates tied to IN (or the mirror-image order M2A–M2B–M1; see A094) does produce an electrically valid 1:2 mirror. However, it swaps the labeled roles and is still less accurate than Layout 4 for three physical reasons: (1) M1 is at one end while the M2 centroid is shifted by $1.5$ finger pitches ($6\ \mu\mathrm{m}$), so linear gradients no longer cancel to first order; (2) the three fingers no longer share identical diffusion surroundings (the center finger M2A sits between two interior shared diffusions with no field-oxide edge, whereas the outer fingers M1 and M2B border field oxide on opposite terminals); and (3) the shared ground diffusion $R_2$ carries $I_{M1} + I_{M2A} \approx 2I$ through two contacts while $R_4$ carries only $I_{M2B} \approx I$ through two contacts; with diffusion/contact resistance $R_s$ per two-contact region and unit transconductance $g_{m1}$, $V_{S,M1} = V_{S,M2A} \approx 2IR_s$ whereas $V_{S,M2B} \approx IR_s$, raising $V_{GS,M2B}$ above $V_{GS,M1}$ and shifting the current ratio to $I_{\mathrm{out}}/I_{\mathrm{in}} \approx (2 + 3g_{m1} R_s)/(1 + g_{m1} R_s) \approx 2 + g_{m1} R_s > 2$.

### Step 3 — Why layout 4 is the most accurate

In layout 4, M2A, M1 and M2B are identical 5/1 transistors with the same shape, contacts, orientation and surroundings, so every edge effect, contact resistance and parasitic scales exactly with the number of units and the ratio is exactly 2. The placement M2A–M1–M2B is symmetric about M1, so the centroid of M2 coincides with that of M1, and a linear gradient along the row cancels to first order: if a parameter varies as $p_0+gx$ with M1 at $x=0$ and the M2 halves at $\pm d$, then the M2 average is $p_0=p_{M1}$. Layout 4 therefore has the most accurate current gain.
