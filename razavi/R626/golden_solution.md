# Golden Solution - R626

## Reference answer

The PMOS loads contribute to the input offset in proportion to $g_{mP}/g_{mN}$. Shrinking that contribution at a fixed tail current requires a small $g_{mP}$, i.e., a large PMOS overdrive $|V_{GS}-V_{TH}|_P$, and that overdrive is subtracted from the output voltage swing.

- Input-referred mean-square offset (uncorrelated random mismatches add in power): $V_{OS,in}^2 = \Delta V_{TH,N}^2 + \left(\dfrac{(V_{GS}-V_{TH})_N}{2}\right)^2\left[\dfrac{\Delta(W/L)}{W/L}\right]_N^2 + \left(\dfrac{g_{mP}}{g_{mN}}\right)^2\left\{\Delta V_{TH,P}^2 + \left(\dfrac{|V_{GS}-V_{TH}|_P}{2}\right)^2\left[\dfrac{\Delta(W/L)}{W/L}\right]_P^2\right\}$.
- With equal branch currents $I_D = I_{SS}/2$, $g_m = 2I_D/|V_{GS}-V_{TH}|$, so $g_{mP}/g_{mN} = (V_{GS}-V_{TH})_N/|V_{GS}-V_{TH}|_P$: the PMOS threshold-mismatch term becomes $\Delta V_{TH,P}(V_{GS}-V_{TH})_N/|V_{GS}-V_{TH}|_P$, which falls only if $|V_{GS}-V_{TH}|_P$ rises (smaller $(W/L)_P$ achieved by lengthening $L_P$ rather than narrowing $W_P$ so $\Delta V_{TH,P} \propto 1/\sqrt{W_PL_P}$ does not grow, with $V_b$ lowered accordingly). The PMOS size-mismatch term reduces to $[(V_{GS}-V_{TH})_N/2][\Delta(W/L)/(W/L)]_P$.
- Output swing: $M_3$ and $M_4$ stay saturated only while each single-ended output node satisfies $V_D \le V_{DD} - |V_{GS}-V_{TH}|_P$ (the minimum at each output node is set by the input pair, about $V_{in,CM} - V_{TH,N}$). A larger PMOS overdrive directly lowers the maximum level at each output node (and reduces the peak-to-peak differential swing $V_{out} = V_{D1} - V_{D2}$ by twice that amount). Since the tail current is fixed, current cannot be traded instead (at fixed $(W/L)_N$, reducing $I_{SS}$ would shrink $(V_{GS}-V_{TH})_N$ and $g_{mP}/g_{mN}$ at fixed $|V_{GS}-V_{TH}|_P$, or shrink $|V_{GS}-V_{TH}|_P$ at fixed $(W/L)_P$), so lower offset means less swing.
- (Lowering $(V_{GS}-V_{TH})_N$ with wider input devices also reduces the offset without costing swing, at the expense of larger input capacitance, area, and narrower linear input range.)

## Grading notes

+2: identifies that the load (PMOS) mismatch is referred to the input through $g_{mP}/g_{mN}$, that reducing it at fixed current requires a large PMOS overdrive (small $g_{mP}$), and that this overdrive is the headroom the loads need (each output node limited to $V_{D,max} = V_{DD} - |V_{GS}-V_{TH}|_P$, often written $V_{out,max} = V_{DD} - |V_{GS}-V_{TH}|_P$), so lower offset costs output swing.
+1: the trade-off stated correctly with the $g_{mP}/g_{mN}$ mechanism only implied.
0: correct offset expression or correct headroom statement, but the link between them missing.
-2 (asserted as fact): claims that a larger PMOS overdrive increases the offset or increases the swing, or that the PMOS loads do not affect the offset.
