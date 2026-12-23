# Detailed solution - A270

The reference current is set by the two diode-connected transistors M9 and M8 connected in series across the supplies; the same dc current flows in both, so the ratio of their overdrives is fixed by their transconductance parameters and aspect ratios, while the sum of their overdrives equals the total supply voltage minus the two threshold magnitudes. M5 and M7 then mirror $I_8$ in proportion to their aspect ratios. All devices operate in saturation under the square-law model $i_D = \frac{K'}{2}S\,V_{ov}^2$ (where $S = W/L$ is the aspect ratio and $V_{ov} = |V_{GS}| - |V_T|$ is the overdrive voltage), neglecting channel-length modulation and the body effect.

### Step 1 — Equal currents in the two diodes

Because $V_{DD} - V_{SS} = 1.5\ \mathrm{V} - (-1.5\ \mathrm{V}) = 3\ \mathrm{V} > V_{TN} + |V_{TP}| = 1.4\ \mathrm{V}$, both diode-connected enhancement devices conduct. With gate tied to drain, M8 has $V_{DS8} = V_{GS8} > V_{GS8} - V_{TN}$ and M9 has $V_{SD9} = V_{SG9} > V_{SG9} - |V_{TP}|$, so both are guaranteed to be in saturation. With $S_8 = S_9 = 1$, $V_{ov8} = V_{GS8} - V_{TN}$, and $V_{ov9} = V_{SG9} - |V_{TP}|$, equating their drain currents yields

$$
I_8 = \frac{K'_P}{2}S_9 V_{ov9}^2 = \frac{K'_N}{2}S_8 V_{ov8}^2
\;\Rightarrow\;
V_{ov9} = \sqrt{\frac{K'_N S_8}{K'_P S_9}}\,V_{ov8} = \sqrt{\frac{110}{50}}\,V_{ov8} \approx 1.4832\,V_{ov8}.
$$

### Step 2 — KVL around the bias branch

The two gate-source voltages share the total supply voltage:

$$
V_{SG9} + V_{GS8} = V_{DD} - V_{SS} = 3\ \mathrm{V}
\;\Rightarrow\;
V_{ov9} + V_{ov8} = 3\ \mathrm{V} - 0.7\ \mathrm{V} - 0.7\ \mathrm{V} = 1.6\ \mathrm{V}.
$$

Substituting the ratio from Step 1 into the KVL sum gives

$$
V_{ov8} = \frac{1.6\ \mathrm{V}}{1 + \sqrt{110/50}} \approx 0.6443\ \mathrm{V} \quad (V_{GS8} = V_{TN} + V_{ov8} \approx 1.344\ \mathrm{V}),
$$

$$
V_{ov9} = 1.6\ \mathrm{V} - 0.6443\ \mathrm{V} \approx 0.9557\ \mathrm{V} \quad (V_{SG9} = |V_{TP}| + V_{ov9} \approx 1.656\ \mathrm{V}).
$$

### Step 3 — Bias and mirror currents

Using the unrounded overdrive $V_{ov8} \approx 0.64432\ \mathrm{V}$ in M8 (and checking with M9: $\frac{50\ \mu\mathrm{A/V^2}}{2}(1)(0.95568\ \mathrm{V})^2 = 22.83\ \mu\mathrm{A}$),

$$
I_8 = \frac{K'_N}{2}S_8 V_{ov8}^2 = (55\ \mu\mathrm{A/V^2})(1)(0.64432\ \mathrm{V})^2 \approx 22.83\ \mu\mathrm{A} \approx 22.8\ \mu\mathrm{A}.
$$

Because M5 ($S_5 = 2$) and M7 ($S_7 = 10$) share the same gate-source voltage $V_{GS8}$ as M8 and are assumed saturated with channel-length modulation neglected, their currents scale directly with aspect ratio $S$:

$$
I_5 = \frac{S_5}{S_8}I_8 = 2(22.83\ \mu\mathrm{A}) \approx 45.7\ \mu\mathrm{A},
\qquad
I_7 = \frac{S_7}{S_8}I_8 = 10(22.83\ \mu\mathrm{A}) \approx 228\ \mu\mathrm{A}.
$$

### Step 4 — Consistency check with the rest of the op amp

At balanced differential input ($I_3 = I_4 = I_5/2 = I_8$), the sizing satisfies $S_6/S_4 = 100/10 = 10 = 2S_7/S_5$, so M6 carries $I_6 = (S_6/S_4)I_4 = 10(I_5/2) = I_7$ at $V_{SG6} = V_{SG4} = V_{SG3}$, matching the zero-systematic-offset condition that keeps both M6 and M7 in saturation.
