# Golden Solution - A046

## Reference answer

Layout (e) is the best: three identical unit resistors with R (the bar connected to A) in the centre and 2R formed by the two outer bars in series, so the arrangement is unit-matched, common-centroid, all bars have the same orientation, and dummy bars at both ends give every active bar the same surroundings.

- (a): six units in series ($R$ = two inner vertical bars, $2R$ = two outer vertical bars plus top and bottom horizontal bars). Roughly common-centroid with 2:1 contacts (8 vs. 4), but $2R$ mixes horizontal and vertical bars while $R$ is vertical (not photolithographic invariant), inner and outer surroundings differ, no dummies, and unequal metal routing adds unratioed resistance.
- (b): three identical parallel bars in series with $R$ at one end (A) and $2R$ the other two: unit-matched and same orientation, but not common-centroid (linear gradient shifts $2R/R$) and no dummies.
- (c): has dummy bars and same orientation, but sequential order ($R$ on one side, $2R$ on the other) is not common-centroid, and narrow dog-bone bodies increase width-variation sensitivity.
- (d): same common-centroid, same-orientation connection as (e) ($R$ in the centre, $2R$ = two outer bars in series), but no dummies: with outer bars $r(1+\varepsilon)$ and interior bar $r$, (d) gives $2(1+\varepsilon)$ whereas (b) gives $(2+\varepsilon)/(1+\varepsilon) \approx 2-\varepsilon$, leaving systematic edge error.
- (f): single tapped strip: end contacts $R_c$ do not scale 2:1 ($R_{B\text{-}tap} = 2xR_\square/W + R_c$ vs. $xR_\square/W + R_c$), the tap contact perturbs current flow, and separate centroids make the ratio gradient-sensitive.

## Grading notes

+2: picks (e) and justifies it by unit matching, common centroid (R between the two halves of 2R), same orientation and dummies; gives a correct reason against each of (a), (b), (c), (d) and (f) (verdicts: (a) mixed orientation; (b) no common centroid, no dummies; (c) no common centroid, narrow bodies; (d) no dummies; (f) contact/end resistance not ratioed and gradient sensitivity). +1: (e) chosen with the right main reasons, with one or two of the other options dismissed for a wrong or missing reason. 0: (d) chosen with correct common-centroid reasoning (dummies overlooked), or (e) chosen with no valid explanation. −2 (asserted as fact): (a), (b), (c) or (f) chosen as the best, or misreadings of the connections such as R placed on an outer bar in (d)/(e). All six layouts are nominally 2:1 for ideal identical units; an answer that says so, notes that (f) is exactly 2:1 in the ideal uniform-strip model, and still names (e) as the best for a precise ratio with the reasons above is not docked for that qualification. Choosing (f) outright as the best (dismissing its unratioed end contacts and gradient sensitivity) remains −2. No ranking among (b), (c) and (d) is required; the first-order statement that the edge error of (d) is about twice that of (b) is correct.
