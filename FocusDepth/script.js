const SCENES = {
  agilex: {
    prompt: 'Box: "the beverage"',
    split: 26,
    rgb: 'assets/slider/agilex_rgb.jpg',
    da3ft: 'assets/slider/agilex_da3ft.jpg',
    ours: 'assets/slider/agilex_focusdepth.jpg',
    desc: 'Dual-arm AgileX manipulation (RoboTwin): DA3-ft suffers severe foreground depth drift on the grasped beverage bottle, whereas FocusDepth suppresses error across both the bottle surface and gripper-object boundary.'
  },
  rlbench: {
    prompt: 'Box: "container"',
    split: 29,
    rgb: 'assets/slider/rlbench_rgb.jpg',
    da3ft: 'assets/slider/rlbench_da3ft.jpg',
    ours: 'assets/slider/rlbench_focusdepth.jpg',
    desc: 'RLBench tabletop manipulation: FocusDepth eliminates the large high-error blob on the prompted tabletop container while preserving the robot arm and workspace geometry.'
  },
  robotwin: {
    prompt: 'Box: "scale"',
    split: 21,
    rgb: 'assets/slider/robotwin_rgb.jpg',
    da3ft: 'assets/slider/robotwin_da3ft.jpg',
    ours: 'assets/slider/robotwin_focusdepth.jpg',
    desc: 'RoboTwin object-centric scene: FocusDepth sharply reduces foreground and boundary depth error on the prompted scale in the lower-left workspace.'
  },
  ycb: {
    prompt: 'Box: "mustard bottle"',
    split: 46,
    rgb: 'assets/slider/ycb_rgb.jpg',
    da3ft: 'assets/slider/ycb_da3ft.jpg',
    ours: 'assets/slider/ycb_focusdepth.jpg',
    desc: 'YCB-Video cluttered tabletop: FocusDepth sharpens depth transitions around the tall yellow mustard bottle against adjacent occluding objects.'
  },
  tum: {
    prompt: 'Box: "monitor"',
    split: 52,
    rgb: 'assets/slider/tum_rgb.jpg',
    da3ft: 'assets/slider/tum_da3ft.jpg',
    ours: 'assets/slider/tum_focusdepth.jpg',
    desc: 'TUM RGB-D real-world office scene: FocusDepth refines the CRT monitor bezel and screen boundary discontinuities.'
  },
  nyuv2: {
    prompt: 'Box: "lamp"',
    split: 49,
    rgb: 'assets/slider/nyuv2_rgb.jpg',
    da3ft: 'assets/slider/nyuv2_da3ft.jpg',
    ours: 'assets/slider/nyuv2_focusdepth.jpg',
    desc: 'NYU v2 indoor bedroom scene: FocusDepth resolves depth bleeding around the distant bedside lampshade against the wall.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('ba-slider');
  const beforeWrap = document.getElementById('ba-before-wrap');
  const handle = document.getElementById('ba-handle');
  let dragging = false;

  function setSplitPct(pct) {
    pct = Math.max(4, Math.min(96, pct));
    if (beforeWrap) beforeWrap.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    if (handle) handle.style.left = `${pct}%`;
  }

  function setSplitFromPointer(clientX) {
    if (!slider) return;
    const rect = slider.getBoundingClientRect();
    setSplitPct(((clientX - rect.left) / rect.width) * 100);
  }

  if (slider) {
    slider.addEventListener('pointerdown', (e) => {
      dragging = true;
      slider.setPointerCapture(e.pointerId);
      setSplitFromPointer(e.clientX);
    });
    slider.addEventListener('pointermove', (e) => {
      if (dragging) setSplitFromPointer(e.clientX);
    });
    slider.addEventListener('pointerup', () => {
      dragging = false;
    });
    slider.addEventListener('pointercancel', () => {
      dragging = false;
    });
  }

  // Scene Tabs
  const sceneBtns = document.querySelectorAll('[data-scene]');
  const imgRgb = document.getElementById('demo-rgb');
  const imgDa3 = document.getElementById('demo-da3ft');
  const imgOurs = document.getElementById('demo-ours');
  const promptTag = document.getElementById('demo-prompt-tag');
  const sceneDesc = document.getElementById('demo-scene-desc');

  sceneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-scene');
      const data = SCENES[key];
      if (!data) return;
      sceneBtns.forEach((b) => b.classList.toggle('active', b === btn));
      imgRgb.src = data.rgb;
      imgDa3.src = data.da3ft;
      imgOurs.src = data.ours;
      promptTag.textContent = data.prompt;
      sceneDesc.textContent = data.desc;
      setSplitPct(data.split);
    });
  });

  // Quantitative Result Tabs
  const tabBtns = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab-target');
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.hidden = panel.getAttribute('data-tab-panel') !== target;
      });
    });
  });

  // Copy BibTeX
  const copyBtn = document.getElementById('copy-bibtex');
  const bibCode = document.getElementById('bibtex-code');
  if (copyBtn && bibCode) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bibCode.textContent.trim());
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      } catch (_) {
        copyBtn.textContent = 'Select & Copy';
      }
    });
  }
});
