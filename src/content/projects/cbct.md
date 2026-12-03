---
title: Dental CBCT Image Registration
summary: Lining up 3D dental scans from different patients, more accurately and faster, with a bone-focused mask.
cardLine: A bone-focused mask that lines up jawbones from different patients more accurately and faster.
listLine: lining up 3D dental scans from different patients.
listMeta: Python, SimpleITK · INSA Lyon, team of 3 · 2026–2027
metrics: ['Dice 0.71 → 0.77', '3.5× faster']
tags: ['Python', 'SimpleITK', 'NumPy']
tools: ['Python', 'SimpleITK', 'NumPy', 'PyTorch', 'image registration']
period: November 2026 – January 2027
role: 'INSA Lyon, team of 3. My part: the bone-focused mask and the ablation study around it'
status: in-progress
group: data-image
featured: true
order: 3
figure: cbct
problem: "To compare jaws across patients, their 3D CBCT scans must be aligned so the bones overlap, but a standard pipeline also aligns soft tissue and air, which is slow and can bend the result in physically impossible ways."
builtLabel: What I did
built:
  - "Designed a bone-focused mask with intensity thresholding and morphological operations, so the registration follows bone instead of surrounding tissue."
  - "Ran an ablation study: 8 preprocessing setups × 10 validation pairs = 80 registrations, judged by overlap (Dice), boundary error (HD95) and folding."
  - "Built on the team's pipeline, which prepares 61 scans from a 29 GB public data set (ToothFairy3) with fixed train, validation and test splits."
results:
  - { value: "0.71 → 0.77", label: "Dice overlap" }
  - { value: "5.1 → 3.6 mm", label: "boundary error (HD95)" }
  - { value: "0.94% → 0.15%", label: "folded voxels" }
  - { value: "66 → 17 s", label: "per scan pair, 3.5× faster" }
resultsNote: "Validation set, 10 scan pairs. Final test-set numbers are next."
---

## The problem

To compare jaws across patients, their 3D cone-beam CT scans must first be aligned so that the bones overlap. A standard pipeline (affine, then B-spline) also tries to align soft tissue and air, which slows it down and can bend the result in physically impossible ways.

## What I did

- **Designed a bone-focused mask** with intensity thresholding and morphological operations, so the registration follows bone instead of surrounding tissue.
- **Ran an ablation study:** 8 preprocessing setups × 10 validation pairs = 80 registrations, judged by three metrics: overlap (Dice), boundary error (HD95) and folding, where the deformation becomes physically impossible.
- The team's pipeline prepares 61 scans from a 29 GB public data set (ToothFairy3) with fixed train, validation and test splits.

## Results (validation set)

<dl class="metrics">
  <div><dt>Dice (overlap)</dt><dd>0.71 → 0.77</dd></div>
  <div><dt>Boundary error (HD95)</dt><dd>5.1 → 3.6&nbsp;mm</dd></div>
  <div><dt>Folding, share of voxels</dt><dd>0.94% → 0.15%</dd></div>
  <div><dt>Time per pair</dt><dd>66 → 17&nbsp;s</dd></div>
</dl>

## What I learned

- One good number can hide a broken result, so I judge with several metrics.
- A method works only when its assumptions hold: phase correlation did worse than simpler alignment, because two patients' jaws are not just shifted copies of each other.

## What's next

Final test-set numbers, and a learned registration network (VoxelMorph-style 3D U-Net in PyTorch).
