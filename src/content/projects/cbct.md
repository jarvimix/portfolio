---
title: Dental CBCT Image Registration
period: November 2026 – January 2027
role: 'INSA Lyon, team of 3. My part: the bone-focused mask and the ablation study around it'
featured: true
order: 3
tools: ['Python', 'SimpleITK', 'NumPy', 'image registration']
figure: cbct
problem: "To compare jaws across patients, their 3D CBCT scans must be aligned so the bones overlap, but a standard pipeline also aligns soft tissue and air, which is slow and can bend the result in physically impossible ways."
builtLabel: What I did
built:
  - "Designed a bone-focused mask with intensity thresholding and morphological operations, so the registration follows bone instead of surrounding tissue."
  - "Ran an ablation study: 8 preprocessing setups × 10 validation pairs = 80 registrations, judged by overlap (Dice), boundary error (HD95) and folding."
  - "Built on the team's pipeline, which prepares 61 scans from a 29\u00a0GB public data set (ToothFairy3) with fixed train, validation and test splits."
results:
  - { value: "0.71 → 0.77", label: "Dice overlap" }
  - { value: "5.1 → 3.6\u00a0mm", label: "boundary error (HD95)" }
  - { value: "0.94% → 0.15%", label: "folded voxels" }
  - { value: "66 → 17\u00a0s", label: "per scan pair, 3.5× faster" }
resultsNote: "Validation set, 10 scan pairs. Final test-set numbers are next."
---
