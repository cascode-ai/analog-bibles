# Golden Solution - R152

## Reference answer

Take PMOS drain currents as positive magnitudes. For the matched pair, $I_{D1}=I_{D2}=I_{D3}/2$ and $V_{out1}=V_{out2}=R_DI_{D1}$. Use a constant threshold magnitude $V_T=|V_{THP}|$ and neglect channel-length modulation. Assume $V_{DD}-V_b>V_T$ so the tail device is on.

| Boundary | Common-mode voltage | Behavior |
| --- | --- | --- |
| Input cutoff | $V_{DD}-V_T$ | At and above this point, $I_{D1}=I_{D2}=0$, $V_P=V_{DD}$ and both outputs are zero. |
| Tail saturation | $V_{DD}-V_{ov3}-V_{SG1,\mathrm{sat}}$ | On lowering $V_{in,CM}$ between cutoff and this point, the currents and outputs rise while $V_P$ falls. Here $V_{ov3}=V_{DD}-V_b-V_T$ and $V_{SG1,\mathrm{sat}}$ is the input gate–source magnitude at $I_{SS}/2$ with the input devices saturated. |
| Input triode onset on the current plateau | $R_DI_{SS}/2-V_T$ | If this boundary occurs at a lower, nonnegative input, the currents and outputs stay flat below it while $V_P$ bends above the saturated-input line. |

When the tail and input pair are both saturated, the currents are $I_{SS}/2$, the outputs are $R_DI_{SS}/2$, and $V_P=V_{in,CM}+V_{SG1,\mathrm{sat}}$. These two saturation conditions must overlap for that segment. The plot uses representative Chapter 4 default values ($V_{DD}=3\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$, so cutoff is $2.20\ \mathrm{V}$) and bias/sizing parameters in that order.

![PMOS branch currents, source voltage, and output voltages versus common-mode input](/q/R152/solution-common-mode.svg)

## Grading notes

- +2 for all three plots with the correct polarity and break points. Show branch currents $I_{SS}/2$ and outputs $R_DI_{SS}/2$ on the tail-current plateau if reached, dropping to zero near $V_{DD}-|V_{THP}|$. Show $V_P$ tracking $V_{in,CM}+|V_{GS1}|$ with the pair saturated and reaching $V_{DD}$ at cutoff. Give the cutoff and tail saturation expressions. The lower common-mode limit is an additional correct observation.
- +1 for correct plots with one break-point expression missing or incorrect.
- 0 for only one or two of the three plots correct.
- −2 for copying the NMOS plots with current turning on as common-mode input rises through threshold, putting the PMOS outputs near $V_{DD}$ with grounded loads in the cutoff region, or placing $V_P$ below the input while the pair conducts.
