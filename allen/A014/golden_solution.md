# Golden Solution - A014

## Reference answer

Photoresist is a temporary UV-sensitive stencil used in photolithography to transfer mask patterns onto a wafer:

- Positive resist: UV-exposed regions become soluble in developer and are removed, so resist remains under the opaque mask features (copies the opaque mask pattern; generally higher resolution).
- Negative resist: UV-exposed regions cross-link (harden) and become insoluble, so developer removes unexposed regions and resist remains under the transparent mask windows (inverts the opaque mask pattern; swells in developer).
- Photolithography sequence (repeated for each mask layer): spin-coat resist and soft-bake → align photomask and expose to UV (contact, proximity, or projection/stepper printing) → develop soluble regions and hard-bake → etch exposed film or ion-implant using remaining resist as a protective mask → strip resist via solvent or plasma ashing.

## Grading notes

+2: positive = exposed areas removed (pattern same as the opaque mask areas), negative = exposed areas remain (inverse pattern), plus a correct description of the coat–expose–develop–etch/implant–strip sequence. +1: polarities right but the usage described only vaguely. 0: usage correct but the polarity distinction stated only as "they give opposite patterns" without saying which part remains. −2 (asserted as fact): polarities swapped (positive resist remaining where exposed), or photoresist described as a permanent layer of the device.
