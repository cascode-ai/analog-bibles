# Golden Solution - R489

## Reference answer

Each output can swing from $\approx 0.39$ V to $\approx 2.34$ V, i.e., $\approx 1.95$ V peak-to-peak single-ended. The differential output ($V_{out1} - V_{out2}$) swings $\approx 3.9$ V (more precisely $\approx 3.91$ V) peak-to-peak.
- Lower limit: $M_7$ (and $M_8$) must stay saturated, $V_{out} \ge V_{GS7} - V_{TH7} = \sqrt{2(1\ \mathrm{mA})/[(134\ \mu\mathrm{A/V^2})(100)]} \approx 0.386$ V.
- Upper limit: $M_5$ (and $M_6$) must stay saturated, $V_{out} \le V_{DD} - |V_{GS5} - V_{TH5}| = 3 - \sqrt{2(1\ \mathrm{mA})/[(38.4\ \mu\mathrm{A/V^2})(120)]} \approx 3 - 0.659 = 2.341$ V (neglecting channel-length modulation $\lambda$, which is not given).
- Single-ended swing (from unrounded values): $2.3412 - 0.3863 = 1.9549\ \mathrm{V} \approx 1.95$ V p-p; differential swing: $2 \times 1.9549\ \mathrm{V} \approx 3.91\ \mathrm{V} \approx 3.9$ V p-p.

## Grading notes

+2: limits $0.39$ V and $2.34$ V ($\pm 0.02$ V), with single-ended swing $1.95$ V ($\pm 0.03$ V, e.g., $1.95$–$1.96$ V) and/or differential swing $3.91$ V ($\pm 0.06$ V, e.g., $3.9$ V), clearly labeled. +1: both limits within tolerance via the correct overdrive method, but the swing is omitted, slightly mis-subtracted, or reported ambiguously (e.g., differential vs. single-ended unclear). 0: correct overdrive physics with only one limit right (for example, an arithmetic slip or misreading $(W/L)_5 = 50/0.5$, which gives $|V_{ov5}| \approx 0.722$ V and $V_{out,\max} \approx 2.28$ V while $V_{out,\min} \approx 0.39$ V is right), or right method on both limits with larger arithmetic errors, and no fundamental physical error. -2 (asserted as fact): fundamental physical error on either limit, such as basing a limit on $V_{TH}$ or full $V_{GS}$ (e.g., $V_{out} \le V_{DD} - |V_{GS5}|$ or $V_{out} \ge V_{TH7}$), or claiming the output swing is limited by first-stage devices ($M_1$–$M_4$).
