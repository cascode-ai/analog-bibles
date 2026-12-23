# Detailed solution - A163

Treat the common-mode feedback (CMFB) as ideal first, so that it holds $v_3=v_4=V_{CM}$ regardless of the input common mode, and find the input levels at which a device of the signal path M1–M5 leaves saturation. The lower limit comes from the tail M5, and the upper limit from M1 (its drain no longer follows a diode load but sits at $V_{CM}$). Then set $V_{SS}=0$ and shrink $V_{DD}$ until the range inside $0\ldots V_{DD}$ closes. Finally, check the additional constraints if the CMFB devices in the figure are also required to stay in saturation. Neglect the body effect and channel-length modulation.

### Step 1 — Minimum input common-mode voltage

With $v_1=v_2=V_{IC}$, the common source of M1 and M2 sits at $V_S=V_{IC}-V_{GS1}$, which is the drain of M5. M5 remains saturated while $V_{DS5}\ge V_{DS5}(\mathrm{sat})$, i.e. $V_S\ge V_{SS}+V_{DS5}(\mathrm{sat})$. In saturation M1 carries half of the tail current with $V_{GS1}=V_{T1}+V_{DS1}(\mathrm{sat})$, so

$$
V_{IC}(\min)=V_{SS}+V_{DS5}(\mathrm{sat})+V_{GS1}=V_{SS}+V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat}).
$$

With $V_{SS}=0$, this reduces to $V_{IC}(\min)=V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})$. As $V_{IC}$ approaches this lower limit, $V_S$ drops while $v_3=v_4=V_{CM}$ stays fixed, so $V_{DS1}$ increases and M1–M4 remain in saturation.

### Step 2 — Maximum input common-mode voltage

M1 stays saturated while $V_{DS1}\ge V_{GS1}-V_{T1}$, i.e. $V_{G1}\le V_{D1}+V_{T1}$. The drain of M1 is the output $v_3$, which the CMFB holds at $V_{CM}$ independently of $V_{IC}$:

$$
V_{IC}(\max)=v_3+V_{T1}=V_{CM}+V_{T1}.
$$

The loads M3, M4 are saturated only if $V_{CM}\le V_{DD}-V_{SD3}(\mathrm{sat})$, so the largest possible value is $V_{DD}-V_{SD3}(\mathrm{sat})+V_{T1}$. Since normally $V_{T1}>V_{SD3}(\mathrm{sat})$, this exceeds $V_{DD}$; restricted to the supply,

$$
V_{IC}(\max)=\min(V_{DD},\,V_{CM}+V_{T1}),
$$

which equals $V_{DD}$ whenever $V_{CM}\ge V_{DD}-V_{T1}$. Unlike a diode- or mirror-load stage, the upper limit is not reduced by a load $V_{SG}$.

### Step 3 — Minimum supply for zero range

Setting $V_{SS}=0$, the input common-mode range within $0\ldots V_{DD}$ is $[V_{IC}(\min),\ V_{IC}(\max)]$. Its width falls to zero when the lower limit meets the highest attainable upper limit, $\min[V_{DD},\ V_{DD}-V_{SD3}(\mathrm{sat})+V_{T1}]$:

$$
V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})=V_{DD}-\max[0,\ V_{SD3}(\mathrm{sat})-V_{T1}],
$$

$$
V_{DD}(\min)=V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})+\max[V_{T1},\ V_{SD3}(\mathrm{sat})].
$$

For the normal case $V_{T1}\ge V_{SD3}(\mathrm{sat})$,

$$
V_{DD}(\min)=V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})\approx V_T+2V_{DS}(\mathrm{sat}).
$$

At this point $V_{IC}=V_{DD}$, and $V_{CM}$ must lie in the window $V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat})\le V_{CM}\le V_{DD}-V_{SD3}(\mathrm{sat})$ (M1 saturated at the lowest input, M3 saturated). The window is non-empty exactly when $V_{T1}\ge V_{SD3}(\mathrm{sat})$, which is why the general form contains the max.

### Step 4 — Effect of the CMFB devices

The result above takes "all transistors" as M1–M5 with an ideal CMFB. If the CMFB transistors in the figure are also required to stay saturated (with $V_{SS}=0$), note that the diode-connected devices MB, MC3, and MC4 are automatically saturated whenever conducting ($V_{DS}=V_{GS}$ or $V_{SD}=V_{SG}$). In balanced DC equilibrium, zero DC current flows in $R_{CM1}, R_{CM2}$, so the gates of MC1 and MC2 both sit at $V_{CM}$:

- **Tail MC5**: the common source of MC1 and MC2 sits at $V_{CM}-V_{GSC1}=V_{CM}-V_{TC1}-V_{DSC1}(\mathrm{sat})$, which must stay at or above $V_{DSC5}(\mathrm{sat})$, giving
  $$
  V_{CM}\ge V_{TC1}+V_{DSC1}(\mathrm{sat})+V_{DSC5}(\mathrm{sat}).
  $$
- **Differential pair MC1 (and symmetrically MC2)**: diode-connected MC3 sets $V_{D,MC1}=V_{DD}-V_{SG,MC3}=V_{DD}-|V_{TP}|-V_{SDC3}(\mathrm{sat})$ (with $V_{SDC3}(\mathrm{sat})=V_{SD3}(\mathrm{sat})$ when M3 and MC3 share the same $|V_{TP}|$). Saturation of MC1 ($V_{G,MC1}\le V_{D,MC1}+V_{TC1}$) requires
  $$
  V_{CM}\le V_{DD}-|V_{TP}|-V_{SDC3}(\mathrm{sat})+V_{TC1}.
  $$

Combining the $V_{CM}$ bounds from M1, M3, MC5, and MC1 with the in-rail condition $V_{IC}(\min)\le V_{DD}$ yields the smallest supply with any in-rail operating point:

$$
V_{DD}(\min)=\max\Big\{V_{T1}+V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat}),\ \max\big[V_{DS1}(\mathrm{sat})+V_{DS5}(\mathrm{sat}),\,V_{TC1}+V_{DSC1}(\mathrm{sat})+V_{DSC5}(\mathrm{sat})\big]+\max\big[V_{SD3}(\mathrm{sat}),\,|V_{TP}|+V_{SDC3}(\mathrm{sat})-V_{TC1}\big]\Big\}.
$$

With matched thresholds ($V_{T1}=V_{TC1}=|V_{TP}|=V_T\ge V_{DS}(\mathrm{sat})$) and equal saturation voltages, this reduces to $V_{DD}(\min)=V_T+3V_{DS}(\mathrm{sat})$, pinning $V_{CM}=V_T+2V_{DS}(\mathrm{sat})$. At that supply, $V_{IC}(\min)=V_T+2V_{DS}(\mathrm{sat})$ while $V_{IC}(\max)=\min(V_{DD},\,V_{CM}+V_T)=V_{DD}=V_T+3V_{DS}(\mathrm{sat})$, so the in-rail input range is already $V_{SD3}(\mathrm{sat})$ wide rather than zero (and below this supply no $V_{CM}$ keeps the CMFB devices saturated). The signal path alone therefore sets the zero-range supply $V_T+2V_{DS}(\mathrm{sat})$ found in Step 3.
