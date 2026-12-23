# Golden Solution - A512

## Reference answer

$V_{REF} = 5\text{ V}$: 10100110. With $V_{REF} = 5.2\text{ V}$ the 8-bit word becomes 10100100: the first error occurs at the **7th bit** from the MSB (stage 7, bit $b_6$).

- 5 V (stage inputs in V): 1.5 → 1; 3 − 5 = −2 → 0; −4 + 5 = 1 → 1; 2 − 5 = −3 → 0; −6 + 5 = −1 → 0; −2 + 5 = 3 → 1; 6 − 5 = 1 → 1; 2 − 5 = −3 → 0.
- 5.2 V (stage inputs in V): 1.5 → 1; 3 − 5.2 = −2.2 → 0; −4.4 + 5.2 = 0.8 → 1; 1.6 − 5.2 = −3.6 → 0; −7.2 + 5.2 = −2.0 → 0; −4 + 5.2 = 1.2 → 1; 2.4 − 5.2 = −2.8 → 0 (was 1); −5.6 + 5.2 = −0.4 → 0.
- Why bit 7 flips: raising $V_{REF}$ by 4% shifts the normalized input $V_0/V_{REF}$ from $0.300$ to $1.5/5.2 \approx 0.2885$ ($\Delta(V_0/V_{REF}) = -3/260 \approx -0.01154$). While prior bits match, the normalized residue error doubles at every stage, growing by $2^6 = 64$ at stage 7 to $\Delta(V_6/V_{REF}) = -48/65 \approx -0.7385$ (equivalently, the unnormalized voltage difference accumulates to $\Delta_6 = -19\,\Delta V_{REF} = -3.8\text{ V}$), which overcomes the ideal $+1\text{ V}$ ($+0.200\,V_{REF}$) margin and flips the sign to $-2.8\text{ V}$.

## Grading notes

+2: 10100110 for 5 V and the 7th bit from the MSB (stage 7, $b_6$) as the first bit that changes with 5.2 V (8-bit word 10100100; stopping the 5.2-V recursion at stage 7 once the differing bit is found is also full credit), with the stage residues. +1: both results right with no residues shown, or one displayed residue slip that changes no bit. 0: 5-V word right with the 5.2-V sequence miscomputed (including an arithmetic slip in the 5.2-V recursion that misses the bit-7 flip), or the reverse. −2 (asserted as fact): a 5-V word from another algorithm (e.g., straight binary 01001100), or a conceptual claim that changing $V_{REF}$ causes no bit error.
