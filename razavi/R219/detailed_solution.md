# Detailed solution - R219

### Add body effect to the small-signal current

Use a matched NMOS pair with grounded bulks according to the textbook convention. At balance, each device carries $I_T/2$. Both sources connect to P, so the common $V_{SB}=V_P$ gives equal threshold voltages and equal small-signal parameters at this bias. Let $g_m$ and $g_{mb}$ be the drain-current derivatives with respect to $V_{GS}$ and $V_{BS}$.

The lemma sets $\lambda=0$, so $\Delta I_i=g_m\Delta V_{GS,i}+g_{mb}\Delta V_{BS,i}$. The two controlling voltages are $\Delta V_{GS,i}=\Delta V_{in,i}-\Delta V_P$ and $\Delta V_{BS,i}=-\Delta V_P$, hence
$$\Delta I_i=g_m\Delta V_{in,i}-(g_m+g_{mb})\Delta V_P,\qquad i=1,2.$$

<!-- diagram: diagram-01.cir -->

### Apply KCL at P

The ideal tail holds the total current fixed. Summing the branch increments gives
$$2(g_m+g_{mb})\Delta V_P=g_m(\Delta V_{in1}+\Delta V_{in2}).$$
The input increments are opposite and $g_m+g_{mb}$ is positive for a conducting pair. Thus $\Delta V_P=0$. Both $\Delta V_{BS,i}$ vanish, and the two branch current increments are $\pm g_m\Delta V_{in}$. In a Thévenin representation, both source ports have resistance $1/(g_m+g_{mb})$ and their driving voltages $g_m\Delta V_{in,i}/(g_m+g_{mb})$ cancel. In the same model a common-mode increment gives $\Delta V_P=g_m\Delta V_{CM}/(g_m+g_{mb})$.

The zero differential result also follows with finite output resistance and symmetric drain loading. Swapping the branches leaves P unchanged and reverses the differential excitation. By linearity, reversing the excitation also negates its response, so the voltage increment at P equals its own negative.

### Scope of the result

For two conducting, saturated square-law devices, set $k=\mu_n C_{ox}(W/L)$ and $u=V_0-V_P-V_{TH}(V_P)$. Both devices share the threshold $V_{TH}(V_P)$. The total current is
$$I_T=\tfrac{k}{2}(u+\Delta V_{in})^2+\tfrac{k}{2}(u-\Delta V_{in})^2=k(u^2+\Delta V_{in}^{\,2}).$$
The terms linear in $\Delta V_{in}$ cancel. The quadratic term can shift $V_P$ for finite differential input.
