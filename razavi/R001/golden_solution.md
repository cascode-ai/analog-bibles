# Golden Solution - R001

## Reference answer

For the 0–3 V rail example, $|V_{DS}|=3$ V places the NFET source at 0 V and the PFET source at 3 V. With the default bulk connections, both devices have zero body bias. If terminal voltages can extend outside the rails, $|V_{DS}|$ alone does not fix body bias. In saturation, the drain-current magnitude is

$$
|I_D|=\frac12\mu C_{ox}\frac WL
\left(|V_{GS}|-|V_{TH}|\right)^2\left(1+\lambda|V_{DS}|\right),
\qquad |V_{GS}|>|V_{TH}|.
$$

Use each device's mobility coefficient, threshold magnitude and CLM parameter; below threshold the square-law current is zero. Saturation requires $|V_{DS}|\ge |V_{GS}|-|V_{TH}|$ wherever conducting.

Substituting the given parameters gives

$$I_{D,n}=(6.70\ \mathrm{mA/V^2})(|V_{GS}|-0.7\ \mathrm V)^2(1.3),\quad |V_{GS}|>0.7\ \mathrm V,$$
$$|I_{D,p}|=(1.92\ \mathrm{mA/V^2})(|V_{GS}|-0.8\ \mathrm V)^2(1.6),\quad |V_{GS}|>0.8\ \mathrm V.$$

The maximum overdrives, 2.3 V and 2.2 V, are both below 3 V, so both devices remain saturated wherever conducting. Each curve starts at its threshold with zero slope and rises parabolically.

| At $|V_{GS}|=3$ V | NFET current (mA) | PFET current magnitude (mA) |
|---|---|---|
| With CLM (primary result) | $6.70(2.3)^2(1.3)=46.1$ | $1.92(2.2)^2(1.6)=14.9$ |
| Without CLM (comparison) | $6.70(2.3)^2=35.4$ | $1.92(2.2)^2=9.29$ |

The NFET/PFET endpoint magnitude ratio is 3.10 with CLM and 3.81 without it. The no-CLM curves omit the factors 1.3 and 1.6.

![Drain-current magnitudes with and without CLM; thresholds and endpoints](/q/R001/solution-curves.svg)

## Grading notes

+2: Plot both devices with a stated rail or body-bias convention and a clear current sign. For the zero-body-bias rail example the thresholds are 0.7 and 0.8 V, and the conducting branches stay saturated and rise quadratically in magnitude. At 3 V the magnitudes are 46.1 and 14.9 mA including CLM, or 35.4 and 9.29 mA for a stated no-CLM approximation (±5%). A signed negative PFET curve is valid. For another admissible body bias, grade the threshold, region check and curve against that bias.
 
+1: Correct regions and shapes with one numerical error or one missing plot detail.
 
0: One device only, or formulas without the requested curves.
 
−2: Incorrect current model or inconsistent region or sign.
