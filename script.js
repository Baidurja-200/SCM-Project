/**
 * ANNAPOORNA — Ultra-Modern SCM Strategy & Interactive FMCG Platform
 * Inspired by Aashirvaad (ITC) with Next-Gen Digital Architecture
 * Master Controller: Hero Slider, 4-Step Freshness, 5-Stage Pipeline, Product Packaging Showcase,
 * Animated Hybrid Map, KPI Simulator, 5x5 Risk Heatmap, Happy Tummy Wellness Calculator & Kitchen Recipes
 */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initMobileNav();
    initActiveScrollSpy();
    initHeroCarousel();
    initPipelineStepper();
    initPhotorealisticPackaging();
    initCheckoutModal();
    initAnimatedNetworkMap();
    initKpiSimulator();
    initRiskHeatmap();
    initDesignLab();
    initQrPassportModal();
    initFibreCalculator();
    initRecipeModal();
    initScrollReveal();
    initStrategyQaTabs();
});

/* ==========================================================================
   1. PRELOADER
   ========================================================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    const hide = () => preloader.classList.add('hidden');
    window.addEventListener('load', () => setTimeout(hide, 350));
    setTimeout(hide, 900); // Fail-safe timeout
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
            document.body.style.overflow = 'hidden';
        });

        const closeDrawer = () => {
            mobileDrawer.classList.remove('open');
            document.body.style.overflow = '';
        };

        if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
        
        mobileDrawer.addEventListener('click', (e) => {
            if (e.target === mobileDrawer) closeDrawer();
        });

        drawerLinks.forEach(link => {
            link.addEventListener('click', closeDrawer);
        });

        // Wire Order Fresh buttons to smooth scroll to products
        const orderBtns = [
            document.getElementById('btnNavOrderFresh'),
            document.getElementById('drawerOrderBtn')
        ];
        orderBtns.forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => {
                    closeDrawer();
                    const prodSection = document.getElementById('products');
                    if (prodSection) prodSection.scrollIntoView({ behavior: 'smooth' });
                });
            }
        });
    }
}

/* ==========================================================================
   3. ACTIVE SCROLL SPY
   ========================================================================== */
function initActiveScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.pageYOffset + 180;

        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                current = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   4. GRAND HERO CAROUSEL SLIDER (AASHIRVAAD LOOK)
   ========================================================================== */
function initHeroCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot-btn');
    if (!slides.length) return;

    let currentSlide = Math.max(0, [...slides].findIndex(slide => slide.classList.contains('active')));

    function goToSlide(index) {
        if (!Number.isInteger(index) || index < 0 || index >= slides.length) return;

        slides.forEach((s, i) => {
            s.classList.toggle('active', i === index);
            s.setAttribute('aria-hidden', String(i !== index));
        });
        dots.forEach((d, i) => {
            d.classList.toggle('active', i === index);
            d.setAttribute('aria-pressed', String(i === index));
        });
        currentSlide = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });

    // Keep the hero content steady while people read. Slides change only on
    // direct user input, avoiding timed layout and image changes.
    goToSlide(currentSlide);
}

/* ==========================================================================
   5. 5-STAGE INTERACTIVE FRESHNESS PIPELINE
   ========================================================================== */
const pipelineData = {
    1: {
        stepTag: "Stage 01 of 05 · Agricultural Procurement",
        sceneState: "LOT QUALITY VERIFIED",
        headline: "Mandi Sourcing & FPO Direct Procurement",
        subhead: "Direct contracts across audited Punjab & Haryana farmer federations with strict lot moisture gates.",
        desc: "Annapoorna contracts directly with Farmer Producer Organisations (FPOs) across Khanna and Karnal mandis. Every arriving truck undergoes 3-point laboratory grading for hectolitre weight (>78 kg/hL), foreign matter (<0.5%), and moisture (<11%). Accepted grain is stored safely as unground wheat in hermetic silos at Baddi, decoupling harvest seasonality from consumer pull.",
        kpi1Lbl: "Moisture Gate:",
        kpi1Val: "< 11.0% Certified",
        kpi2Lbl: "Gluten Protein:",
        kpi2Val: "12.2% Amber Sharbati",
        kpi3Lbl: "Silo Grain Buffer:",
        kpi3Val: "60–90 Days Cover",
        kpi4Lbl: "Decoupling Policy:",
        kpi4Val: "Store Grain, Not Flour",
    },
    2: {
        stepTag: "Stage 02 of 05 · Cold Stone Grinding",
        sceneState: "LOW-TEMP GRIND ACTIVE",
        headline: "Make-to-Order Cold Stone Chakki Milling",
        subhead: "Slow emery stone chakkis operate strictly below 38°C to safeguard heat-sensitive wheat germ oils and vital gluten proteins.",
        desc: "Unlike high-speed industrial steel roller mills that strip away the nutrient-rich germ and bran, Annapoorna uses authentic emery stone chakkis running at low RPM. Two daily shifts are scheduled strictly against confirmed mobile app subscriptions to prevent finished flour buildup, eliminating the 4–8 week warehouse aging typical of conventional FMCG supply chains.",
        kpi1Lbl: "Operating Temp:",
        kpi1Val: "< 38°C (Cold Grind)",
        kpi2Lbl: "Daily Milling Run:",
        kpi2Val: "18.5 Metric Tonnes",
        kpi3Lbl: "Moisture Tempering:",
        kpi3Val: "10.4% Moisture Gate",
        kpi4Lbl: "Finished Goods Buffer:",
        kpi4Val: "< 12 Hours Storage",
    },
    3: {
        stepTag: "Stage 03 of 05 · Hermetic Pouching",
        sceneState: "NITROGEN FLUSH SEALED",
        headline: "Hermetic EVOH Nitrogen Packaging & GS1 QR Printing",
        subhead: "Food-grade nitrogen flush displaces atmospheric oxygen, stamped with serialized digital farm passports.",
        desc: "Flour is packed directly from the chakki discharge chute within 120 minutes of grinding. Each pouch is flushed with food-grade nitrogen gas to displace ambient oxygen below 0.2%, heat-crimped, and stamped with a high-contrast thermal batch code and serialized GS1 QR code linking the pack to its harvest mandi lot.",
        kpi1Lbl: "Oxygen Level:",
        kpi1Val: "< 0.2% Nitrogen Flush",
        kpi2Lbl: "Moisture Barrier:",
        kpi2Val: "< 1.5 g/m² WVTR",
        kpi3Lbl: "Lot Traceability:",
        kpi3Val: "Serialized GS1 QR",
        kpi4Lbl: "Chemical Preservatives:",
        kpi4Val: "0% Absolute Pure",
    },
    4: {
        stepTag: "Stage 04 of 05 · Nightly Line-Haul",
        sceneState: "NH-44 TRACKING LIVE",
        headline: "Nightly Sealed Line-Haul Express (NH-44)",
        subhead: "Dedicated 14-tonne temperature-monitored trucks transit from Baddi to Delhi overnight in 5.5 hours.",
        desc: "Overnight transit avoids daytime urban commercial vehicle restrictions. Dedicated trucks depart Baddi at 23:00 and arrive at the Delhi NCR central hub (Narela/Bawana) at 04:30 AM for immediate morning cross-dock sorting without intermediate godown storage.",
        kpi1Lbl: "Truck Capacity:",
        kpi1Val: "14 Tonne FTL Truck",
        kpi2Lbl: "Fill Rate:",
        kpi2Val: "92% FTL Utilization",
        kpi3Lbl: "Transit Schedule:",
        kpi3Val: "5.5h (23:00 to 04:30)",
        kpi4Lbl: "GPS Telematics:",
        kpi4Val: "Live Cargo Sensors",
    },
    5: {
        stepTag: "Stage 05 of 05 · Kitchen Delivery",
        sceneState: "SOCIETY DROP VERIFIED",
        headline: "Morning Residential Slot & Society Drops",
        subhead: "Electric delivery vans deliver directly to gated societies within 48–72 hours total from chakki stone.",
        desc: "Delivery sprinters execute route-optimized neighborhood clusters. Gated societies in Gurugram, Noida, and Chandigarh Tri-City receive consolidated bulk drops (30–50 packs per visit), reducing last-mile carbon and delivery freight costs by 55% compared to individual parcel couriers.",
        kpi1Lbl: "Delivery Window:",
        kpi1Val: "06:30 – 10:00 AM Slot",
        kpi2Lbl: "Last-Mile Freight:",
        kpi2Val: "< ₹30 / Pack Consolid.",
        kpi3Lbl: "On-Time Delivery:",
        kpi3Val: "96.0% Verified SLA",
        kpi4Lbl: "Kitchen Freshness:",
        kpi4Val: "< 72h Mill to Doorstep",
    }
};

const pipelineSceneAssets = {
    1: {
        image: "assets/pipeline-freshness-01-sourcing.jpg",
        alt: "Wheat growers and a quality inspector check golden grain at a North Indian mandi",
        state: "AUDITED GRAIN LOT",
        caption: "DIRECT MANDI SOURCING",
        detail: "KHANNA · KARNAL"
    },
    2: {
        image: "assets/pipeline-freshness-02-milling.jpg",
        alt: "Golden wheat feeding into a traditional stone chakki mill",
        state: "COLD STONE ACTIVE",
        caption: "SLOW CHAKKI GRIND",
        detail: "BELOW 38°C"
    },
    3: {
        image: "assets/pipeline-freshness-03-pouching.jpg",
        alt: "Fresh atta pouches being sealed on a clean stainless steel packaging line",
        state: "NITROGEN SEALED",
        caption: "FRESHNESS LOCKED",
        detail: "O₂ BELOW 0.2%"
    },
    4: {
        image: "assets/pipeline-freshness-04-linehaul.jpg",
        alt: "A sealed Annapoorna-red line-haul truck moving through wheat country at dusk",
        state: "NIGHT ROUTE ACTIVE",
        caption: "OVERNIGHT LINE-HAUL",
        detail: "NH-44 · GPS LIVE"
    },
    5: {
        image: "assets/pipeline-freshness-05-doorstep.jpg",
        alt: "Annapoorna atta pouch beside freshly cooked rotis in a sunlit Indian kitchen",
        state: "FRESH DROP VERIFIED",
        caption: "MILL TO FAMILY TABLE",
        detail: "WITHIN 72 HOURS"
    }
};

function renderPipelineScene(step) {
    const scene = pipelineSceneAssets[step] || pipelineSceneAssets[1];
    return `<figure class="pipeline-photo-scene" data-step="${step}">
        <img class="pipeline-photo" src="${scene.image}" alt="${scene.alt}" decoding="async">
        <div class="pipeline-photo-vignette" aria-hidden="true"></div>
        <div class="pipeline-photo-grain" aria-hidden="true"></div>
        <div class="pipeline-photo-topline">
            <span class="pipeline-scene-live-dot" aria-hidden="true"></span>
            <span>${scene.state}</span>
            <span class="pipeline-scene-index">0${step} / 05</span>
        </div>
        <figcaption class="pipeline-photo-caption">
            <span>${scene.detail}</span>
            <strong>${scene.caption}</strong>
        </figcaption>
        ${step === 5 ? '<span class="pipeline-freshness-orbit" aria-hidden="true"></span>' : ''}
    </figure>`;
}

let currentPipelineStep = 2;
let pipelineAutoPlayInterval = null;
let pipelineRenderTimeout = null;

function initPipelineStepper() {
    const stepNodes = document.querySelectorAll('.p-step-node');
    const visualBox = document.getElementById('theaterVisualBox');
    const visualCanvas = document.getElementById('theaterSceneCanvas');
    const sceneCounter = document.getElementById('theaterSceneCounter');
    const sceneStatus = document.getElementById('theaterSceneStatus');
    const sceneProgress = document.getElementById('theaterSceneProgress');
    const btnPrev = document.getElementById('btnPrevStage');
    const btnNext = document.getElementById('btnNextStage');
    const btnAuto = document.getElementById('btnAutoPlayPipeline');
    const autoText = document.getElementById('autoPlayText');

    function renderStage(step) {
        currentPipelineStep = step;
        const data = pipelineData[step];
        if (!data) return;

        stepNodes.forEach(node => {
            const s = parseInt(node.getAttribute('data-step'), 10);
            node.classList.toggle('active', s === step);
            node.classList.toggle('complete', s < step);
            node.setAttribute('aria-pressed', String(s === step));
            if (s === step) node.setAttribute('aria-current', 'step');
            else node.removeAttribute('aria-current');
        });

        const flowTrack = document.getElementById('pipelineFlowTrack');
        if (flowTrack) flowTrack.style.setProperty('--pipeline-progress', `${((step - 1) / 4) * 100}%`);

        if (document.getElementById('theaterStepTag')) document.getElementById('theaterStepTag').textContent = data.stepTag;
        if (document.getElementById('theaterHeadline')) document.getElementById('theaterHeadline').textContent = data.headline;
        if (document.getElementById('theaterSubhead')) document.getElementById('theaterSubhead').textContent = data.subhead;
        if (document.getElementById('theaterDesc')) document.getElementById('theaterDesc').textContent = data.desc;

        if (document.getElementById('tkpi1')) document.getElementById('tkpi1').textContent = data.kpi1Val;
        if (document.getElementById('tkpi2')) document.getElementById('tkpi2').textContent = data.kpi2Val;
        if (document.getElementById('tkpi3')) document.getElementById('tkpi3').textContent = data.kpi3Val;
        if (document.getElementById('tkpi4')) document.getElementById('tkpi4').textContent = data.kpi4Val;

        if (visualBox && visualCanvas) {
            visualBox.dataset.step = String(step);
            if (sceneCounter) sceneCounter.textContent = `STAGE 0${step} / 05`;
            if (sceneStatus) sceneStatus.textContent = data.sceneState;
            if (sceneProgress) sceneProgress.style.width = `${step * 20}%`;
            visualCanvas.style.opacity = '0.2';
            visualCanvas.style.transform = 'translateY(6px) scale(0.98)';
            clearTimeout(pipelineRenderTimeout);
            pipelineRenderTimeout = setTimeout(() => {
                visualCanvas.innerHTML = renderPipelineScene(step);
                requestAnimationFrame(() => {
                    visualCanvas.style.opacity = '1';
                    visualCanvas.style.transform = 'translateY(0) scale(1)';
                });
            }, 100);
        }
    }

    stepNodes.forEach(node => {
        node.addEventListener('click', () => {
            stopAutoPlay();
            renderStage(parseInt(node.getAttribute('data-step'), 10));
        });
    });

    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            stopAutoPlay();
            let prev = currentPipelineStep - 1;
            if (prev < 1) prev = 5;
            renderStage(prev);
        });
    }

    if (btnNext) {
        btnNext.addEventListener('click', () => {
            stopAutoPlay();
            let next = currentPipelineStep + 1;
            if (next > 5) next = 1;
            renderStage(next);
        });
    }

    function stopAutoPlay() {
        if (pipelineAutoPlayInterval) {
            clearInterval(pipelineAutoPlayInterval);
            pipelineAutoPlayInterval = null;
            if (btnAuto) btnAuto.classList.remove('active');
            if (autoText) autoText.textContent = "Auto-Play Flow";
        }
    }

    if (btnAuto) {
        btnAuto.addEventListener('click', () => {
            if (pipelineAutoPlayInterval) {
                stopAutoPlay();
            } else {
                btnAuto.classList.add('active');
                if (autoText) autoText.textContent = "Playing...";
                pipelineAutoPlayInterval = setInterval(() => {
                    let next = currentPipelineStep + 1;
                    if (next > 5) next = 1;
                    renderStage(next);
                }, 4000);
            }
        });
    }

    renderStage(2);
}

/* ==========================================================================
   6. PHOTOREALISTIC PACKAGING SHOWCASE & VARIANT REGISTRY
   ========================================================================== */
const productModels = {
    classic: {
        title: "Annapoorna Classic Chakki Atta",
        category: "Whole Wheat Atta",
        tag: "Classic Chakki Atta · 5 kg Pack",
        desc: "Stone-ground from high-protein Sharbati and amber-hard wheat grains sourced from Khanna & Karnal. 100% whole grain with natural bran and germ intact.",
        imageFront: "assets/product-red-cutout.webp",
        pricePerKg: 69,
        energy: "365 kcal",
        protein: "12.1 g",
        fibre: "11.4 g",
        fat: "1.8 g"
    },
    multigrain: {
        title: "Annapoorna Sampoorna Multigrain",
        category: "Multigrain & High Fibre",
        tag: "Sampoorna Multigrain · 5 kg Pack",
        desc: "Wholesome 5-grain blend of Sharbati wheat, roasted chana, oats, bajra, and psyllium husk for enhanced gut health and prolonged satiety.",
        imageFront: "assets/product-green-cutout.webp",
        pricePerKg: 85,
        energy: "372 kcal",
        protein: "14.5 g",
        fibre: "14.2 g",
        fat: "2.4 g"
    },
    lowgi: {
        title: "Annapoorna Low-GI Care Atta",
        category: "Diabetic & Wellness Formula",
        tag: "Low-GI Care Atta · 5 kg Pack",
        desc: "Clinical low-glycemic index formulation with roasted Bengal gram, barley, methi seeds, and defatted soy to prevent post-meal sugar spikes.",
        imageFront: "assets/product-blue-cutout.webp",
        pricePerKg: 95,
        energy: "354 kcal",
        protein: "16.8 g",
        fibre: "15.8 g",
        fat: "2.1 g"
    },
    millet: {
        title: "Annapoorna Millet Mix Atta",
        category: "Ancient Grains & Gluten-Smart",
        tag: "Millet Mix Atta · 5 kg Pack",
        desc: "Nutrient-dense ancient grains blend featuring pearl millet (bajra), sorghum (jowar), and finger millet (ragi) stone-ground with amber wheat.",
        imageFront: "assets/product-brown-cutout.webp",
        pricePerKg: 89,
        energy: "360 kcal",
        protein: "13.2 g",
        fibre: "12.8 g",
        fat: "2.2 g"
    }
};

let activeVariant = 'classic';
let activePackSize = 5;

function initPhotorealisticPackaging() {
    const variantButtons = document.querySelectorAll('.v-pill-btn');
    const sizeButtons = document.querySelectorAll('.size-btn');
    const mainPackImg = document.getElementById('mainPackImg');
    const packFrame = document.getElementById('packFrame');
    const packPrintWeight = document.getElementById('packPrintWeight');
    const packWeightText = document.getElementById('packWeightText');
    const packDimText = document.getElementById('packDimText');
    const pspCategory = document.getElementById('pspCategory');
    const pspHeading = document.getElementById('pspHeading');
    const pspDesc = document.getElementById('pspDesc');
    const pspPrice = document.getElementById('pspPrice');
    const pspPriceUnit = document.getElementById('pspPriceUnit');
    const nutriEnergy = document.getElementById('nutriEnergy');
    const nutriProtein = document.getElementById('nutriProtein');
    const nutriFibre = document.getElementById('nutriFibre');
    const nutriFat = document.getElementById('nutriFat');

    function updateProductDisplay() {
        const prod = productModels[activeVariant];
        if (!prod) return;

        variantButtons.forEach(btn => {
            const selected = btn.getAttribute('data-variant') === activeVariant;
            btn.classList.toggle('active', selected);
            btn.setAttribute('aria-pressed', String(selected));
        });
        sizeButtons.forEach(btn => {
            const selected = parseInt(btn.getAttribute('data-size'), 10) === activePackSize;
            btn.classList.toggle('active', selected);
            btn.setAttribute('aria-pressed', String(selected));
        });

        if (mainPackImg) {
            mainPackImg.alt = `${prod.title} pouch, ${activePackSize} kg size preview`;
            if (mainPackImg.dataset.variant !== activeVariant) {
                const nextVariant = activeVariant;
                const nextImage = new Image();
                mainPackImg.style.opacity = '0.45';
                nextImage.onload = () => {
                    if (activeVariant !== nextVariant) return;
                    mainPackImg.src = prod.imageFront;
                    mainPackImg.dataset.variant = nextVariant;
                    mainPackImg.style.opacity = '1';
                };
                nextImage.onerror = () => {
                    if (activeVariant === nextVariant) mainPackImg.style.opacity = '1';
                };
                nextImage.src = prod.imageFront;
            }
        }

        if (packFrame) {
            packFrame.className = 'render-img-frame size-' + activePackSize + 'kg';
            packFrame.dataset.variant = activeVariant;
        }
        if (packPrintWeight) packPrintWeight.textContent = `${activePackSize} kg`;
        if (packWeightText) {
            if (activePackSize === 1) packWeightText.textContent = '1 kg Trial Pack · Sample Size';
            else if (activePackSize === 5) packWeightText.textContent = '5 kg Family Pack · Standard Bestseller';
            else if (activePackSize === 10) packWeightText.textContent = '10 kg Jumbo Monthly Pack · Best Value';
        }
        if (packDimText) {
            if (activePackSize === 1) packDimText.textContent = 'Approx 24 × 16 cm · Yields 9–10 Soft Rotis';
            else if (activePackSize === 5) packDimText.textContent = 'Approx 36 × 22 cm · Yields 45–50 Soft Rotis';
            else if (activePackSize === 10) packDimText.textContent = 'Approx 48 × 30 cm · Yields 95–100 Soft Rotis';
        }

        if (pspCategory) pspCategory.textContent = prod.category;
        if (pspHeading) pspHeading.textContent = prod.title;
        if (pspDesc) pspDesc.textContent = prod.desc;

        const totalCost = prod.pricePerKg * activePackSize;
        if (pspPrice) pspPrice.textContent = `₹ ${totalCost}`;
        if (pspPriceUnit) pspPriceUnit.textContent = `${activePackSize} kg pack (₹ ${prod.pricePerKg} / kg)`;

        if (nutriEnergy) nutriEnergy.textContent = prod.energy;
        if (nutriProtein) nutriProtein.textContent = prod.protein;
        if (nutriFibre) nutriFibre.textContent = prod.fibre;
        if (nutriFat) nutriFat.textContent = prod.fat;
    }

    variantButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activeVariant = btn.getAttribute('data-variant');
            updateProductDisplay();
        });
    });

    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activePackSize = parseInt(btn.getAttribute('data-size'), 10);
            updateProductDisplay();
        });
    });

    updateProductDisplay();
}

function initCheckoutModal() {
    const backdrop = document.getElementById('checkoutBackdrop');
    const form = document.getElementById('checkoutForm');
    const opener = document.getElementById('btnOrderVariant');
    const quantity = document.getElementById('checkoutQuantity');
    const close = () => { backdrop.classList.remove('open'); backdrop.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
    const update = () => {
        const product = productModels[activeVariant];
        const sum = product.pricePerKg * activePackSize * Number(quantity.value || 1);
        document.getElementById('checkoutProductName').textContent = product.title;
        document.getElementById('checkoutProductImage').src = product.imageFront;
        document.getElementById('checkoutPackInfo').textContent = `${activePackSize} kg pack · ${quantity.value} item(s)`;
        document.getElementById('checkoutTotal').textContent = `₹ ${sum}`;
        document.getElementById('checkoutSubmitTotal').textContent = `₹ ${sum}`;
    };
    const open = () => {
        form.reset(); quantity.value = '1';
        form.hidden = false; document.getElementById('checkoutSuccess').hidden = true;
        update(); backdrop.classList.add('open'); backdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; form.elements.name.focus();
    };
    opener.addEventListener('click', open);
    document.querySelectorAll('[data-checkout], .btn-buy-now, .btn-subscribe').forEach(button => button.addEventListener('click', open));
    quantity.addEventListener('change', update);
    document.getElementById('checkoutClose').addEventListener('click', close);
    document.getElementById('checkoutDone').addEventListener('click', close);
    backdrop.addEventListener('click', event => { if (event.target === backdrop) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && backdrop.classList.contains('open')) close(); });
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const paymentMethod = form.elements.payment?.value || 'payment choice pending';
        document.getElementById('checkoutSuccessText').textContent = `Order request received: ${quantity.value} × ${productModels[activeVariant].title}, ${activePackSize} kg. Payment choice: ${paymentMethod}. This prototype does not collect payment.`;
        form.hidden = true; document.getElementById('checkoutSuccess').hidden = false;
        document.getElementById('checkoutDone').focus();
    });
}

const nodeDetails = {
    khanna: {
        badge: "Origin Mandi · Punjab",
        title: "Khanna APMC Mandi (Punjab)",
        live: "Active Inbound Procurement",
        role: "Primary Grain Mandi Origin",
        capacity: "3,500 MT Silo Buffer",
        leadTime: "1.8 Hours Transit to Baddi Mill",
        inventory: "Unground Grain in Farm Silos",
        desc: "Khanna is Asia's largest grain market. Annapoorna contracts directly with audited Farmer Producer Organisations (FPOs) for golden Sharbati and amber-hard wheat with >12% gluten protein."
    },
    karnal: {
        badge: "Origin Mandi · Haryana",
        title: "Karnal Mandi (Haryana)",
        live: "Active Inbound Procurement",
        role: "Secondary Grain Mandi Origin",
        capacity: "2,200 MT Silo Buffer",
        leadTime: "2.5 Hours Transit to Baddi Mill",
        inventory: "Unground Grain in Farm Silos",
        desc: "Provides supply risk diversification and high-yielding durum grains, ensuring continuous buffer stock even during regional monsoon anomalies."
    },
    baddi: {
        badge: "Operational Phase 1",
        title: "Baddi Chakki Mill (Himachal Pradesh)",
        live: "Active Dispatch Stream",
        role: "Central Make-to-Order Mill & Silo Buffer",
        capacity: "18.5 MT / Day (Cold Emery Grinding)",
        leadTime: "5.5 Hours Transit to Delhi Hub",
        inventory: "60-90 Days Grain / <12h Finished Flour",
        desc: "Cold emery stone milling batteries running strictly below 38°C to protect wheat germ nutrients and vital gluten structure. Production batches are scheduled strictly against confirmed consumer app subscriptions."
    },
    delhi: {
        badge: "Operational Phase 1",
        title: "Delhi Central Cross-Dock Hub (Narela/Bawana)",
        live: "Active Cross-Dock Stream",
        role: "Rapid Transit Hub (<12h Buffer)",
        capacity: "22.0 MT / Day Cross-Dock",
        leadTime: "Overnight Inbound / Morning Dispatch",
        inventory: "< 24 Hours Buffer Inventory",
        desc: "Nightly 14-tonne line-haul trucks arrive by 04:30 AM. Flour pouches are immediate cross-docked into last-mile delivery sprinters for morning doorstep drops across Delhi NCR."
    },
    tricity: {
        badge: "Operational Phase 1",
        title: "Chandigarh Tri-City Hub (Mohali / Panchkula)",
        live: "Active Direct Sprinter Corridor",
        role: "Direct-from-Mill Micro-Haul",
        capacity: "4.5 MT / Day Direct Delivery",
        leadTime: "45 Minutes Transit from Baddi",
        inventory: "< 6 Hours Staging Inventory",
        desc: "Given its close 42 km proximity to Baddi, the Tri-City market bypasses regional cross-docks entirely. Orders are dispatched directly from the mill in commercial electric vans."
    },
    gurugram: {
        badge: "Operational Phase 1",
        title: "Gurugram Gated Community Clusters",
        live: "Active Residential Drops",
        role: "High-Density Residential Cluster Drops",
        capacity: "8.5 MT / Day Final Delivery",
        leadTime: "Morning Slot (06:30 - 10:00 AM)",
        inventory: "0 Buffer (Direct to Kitchen)",
        desc: "Serving 28+ gated residential high-rises along Golf Course Road and Cyber City. Cluster drop consolidation reduces last-mile freight costs by 55% compared to individual couriers."
    },
    noida: {
        badge: "Operational Phase 1",
        title: "Noida Expressway Residential Hub",
        live: "Active Residential Drops",
        role: "High-Density Residential Cluster Drops",
        capacity: "6.2 MT / Day Final Delivery",
        leadTime: "Morning Slot (06:30 - 10:00 AM)",
        inventory: "0 Buffer (Direct to Kitchen)",
        desc: "Dedicated route delivery to high-density residential towers along Sector 128 to 150. Repeat subscription retention exceeds 88%."
    },
    jaipur: {
        badge: "Proposed Phase 2 Expansion",
        title: "Jaipur Regional Spoke Terminal",
        live: "Planned NH-48 Expansion",
        role: "Rajasthan Regional Spoke Hub",
        capacity: "5.0 MT / Day Projected",
        leadTime: "4.5 Hours Transit from Delhi Hub",
        inventory: "< 24 Hours Buffer Target",
        desc: "Phase 2 expansion corridor targeting high-density premium residential demand across Jaipur and Ajmer via NH-48."
    },
    lucknow: {
        badge: "Proposed Phase 3 Expansion",
        title: "Lucknow Regional Spoke Terminal",
        live: "Planned Purvanchal Expansion",
        role: "UP Central Regional Spoke Hub",
        capacity: "6.5 MT / Day Projected",
        leadTime: "6.0 Hours Transit from Delhi Hub",
        inventory: "< 24 Hours Buffer Target",
        desc: "Phase 3 expansion along the Yamuna & Agra-Lucknow Expressway to capture upper-middle-class urban kitchen demand in Central Uttar Pradesh."
    }
};

function initAnimatedNetworkMap() {
    const filterPills = document.querySelectorAll('.mf-pill');
    const geoNodes = document.querySelectorAll('.geo-node');
    const hudBadge = document.getElementById('hudBadge');
    const hudTitle = document.getElementById('hudTitle');
    const hudStatusLive = document.getElementById('hudStatusLive');
    const hudRole = document.getElementById('hudRole');
    const hudCapacity = document.getElementById('hudCapacity');
    const hudLeadTime = document.getElementById('hudLeadTime');
    const hudInventory = document.getElementById('hudInventory');
    const hudDesc = document.getElementById('hudDesc');

    function updateHud(id) {
        const d = nodeDetails[id];
        if (!d) return;
        if (hudBadge) hudBadge.textContent = d.badge;
        if (hudTitle) hudTitle.textContent = d.title;
        if (hudStatusLive) hudStatusLive.textContent = d.live;
        if (hudRole) hudRole.textContent = d.role;
        if (hudCapacity) hudCapacity.textContent = d.capacity;
        if (hudLeadTime) hudLeadTime.textContent = d.leadTime;
        if (hudInventory) hudInventory.textContent = d.inventory;
        if (hudDesc) hudDesc.textContent = d.desc;
    }

    geoNodes.forEach(node => {
        node.style.cursor = 'pointer';
        node.addEventListener('click', () => {
            const id = node.getAttribute('data-id');
            updateHud(id);
        });
    });

    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const f = pill.getAttribute('data-map-filter');

            document.querySelectorAll('.map-line').forEach(line => {
                if (f === 'all') line.style.opacity = '1';
                else if (f === 'verified') line.style.opacity = line.classList.contains('line-verified') ? '1' : '0.15';
                else if (f === 'proposed') line.style.opacity = line.classList.contains('line-proposed') ? '1' : '0.15';
                else if (f === 'sourcing') line.style.opacity = line.classList.contains('line-sourcing') ? '1' : '0.15';
            });
        });
    });
}

/* ==========================================================================
   9. KPI COCKPIT & SENSITIVITY SIMULATOR
   ========================================================================== */
function initKpiSimulator() {
    const sliderSub = document.getElementById('sliderSubMix');
    const sliderTruck = document.getElementById('sliderTruckUtil');
    const sliderSociety = document.getElementById('sliderSocietyShare');

    const valSub = document.getElementById('valSubMix');
    const valTruck = document.getElementById('valTruckUtil');
    const valSociety = document.getElementById('valSocietyShare');

    const outCost = document.getElementById('simLogisticsCost');
    const outDOS = document.getElementById('simDOS');
    const outPerKg = document.getElementById('simCostPerKg');
    const outWmape = document.getElementById('simWmape');

    function calculateSimulator() {
        if (!sliderSub || !sliderTruck || !sliderSociety) return;
        const sub = parseFloat(sliderSub.value);
        const truck = parseFloat(sliderTruck.value);
        const society = parseFloat(sliderSociety.value);

        if (valSub) valSub.textContent = `${sub}%`;
        if (valTruck) valTruck.textContent = `${truck}%`;
        if (valSociety) valSociety.textContent = `${society}%`;

        // Logistics Cost Percentage calculation
        const baseCost = 14.5;
        const subBenefit = (sub - 50) * 0.055;
        const truckBenefit = (truck - 70) * 0.045;
        const societyBenefit = (society - 30) * 0.05;
        const calcCost = Math.max(7.8, Math.min(16.5, baseCost - subBenefit - truckBenefit - societyBenefit));

        // Days of Supply
        const calcDos = Math.max(1.8, Math.min(5.2, 4.2 - (sub * 0.024)));

        // Freight per kg
        const freightKg = Math.max(5.1, Math.min(11.8, 11.2 - (truck * 0.038) - (society * 0.032)));

        // WMAPE Forecast Error
        const wmape = Math.max(6.5, Math.min(18.0, 19.5 - (sub * 0.14)));

        if (outCost) outCost.textContent = `${calcCost.toFixed(1)}%`;
        if (outDOS) outDOS.textContent = `${calcDos.toFixed(1)} Days`;
        if (outPerKg) outPerKg.textContent = `₹ ${freightKg.toFixed(2)} / kg`;
        if (outWmape) outWmape.textContent = `${wmape.toFixed(1)}%`;
    }

    [sliderSub, sliderTruck, sliderSociety].forEach(slider => {
        if (slider) slider.addEventListener('input', calculateSimulator);
    });

    calculateSimulator();
}

/* ==========================================================================
   10. 5X5 SUPPLY CHAIN RISK SEVERITY MATRIX
   ========================================================================== */
const riskProfiles = {
    R1: {
        score: "Score 12/25 · High Severity",
        severityClass: "pin-high",
        title: "R1: NH-44 Fog Season & Highway Blockades",
        desc: "Dense winter fog (December–January) across Haryana/Punjab highways reducing truck speeds by 40%, alongside periodic agricultural protest blockades.",
        mitigation: "Deploy GPS-guided dual transit routes (Western Peripheral Expressway / Kundli-Manesar-Palwal bypass). Advance departure schedule to 21:00 during dense fog advisories.",
        contingency: "Maintain a dynamic 36-hour buffer stock of packaged atta at the Delhi Central hub during red weather alerts."
    },
    R2: {
        score: "Score 20/25 · Critical Severity",
        severityClass: "pin-crit",
        title: "R2: Raw Wheat Price Volatility & MSP Shock",
        desc: "Government shifts in wheat Minimum Support Price (MSP), terminal heat stress events during harvest, or export restrictions causing mandi prices to spike 25–40%.",
        mitigation: "Procure 60–90 days of high-protein wheat grain during the peak post-harvest arrival window (April–June) when wholesale prices are lowest. Maintain forward contracts with audited Punjab/Haryana FPOs.",
        contingency: "Activate pre-qualified secondary sourcing pipeline in Madhya Pradesh (Sehore/Vidisha Sharbati mandis) via direct container rail freight."
    },
    R3: {
        score: "Score 12/25 · High Severity",
        severityClass: "pin-high",
        title: "R3: Last-Mile Delivery Density Collapse",
        desc: "Low customer adoption in scattered residential sectors causing delivery vans to travel excessive distances for single drops, escalating freight costs above ₹65/pack.",
        mitigation: "Enforce society cluster delivery schedules (e.g. DLF Phase 5 every Tuesday and Friday). Offer ₹50 society group referral credits.",
        contingency: "Implement dynamic delivery surcharges for orders below ₹499 in low-density pin codes, or partner with local premium organic kirana drop points."
    },
    R4: {
        score: "Score 16/25 · Critical Severity",
        severityClass: "pin-crit",
        title: "R4: Monsoon Grain Humidity & Weevil Infestation",
        desc: "High atmospheric humidity (>80% RH) in July–August causing wheat moisture to breach 12%, promoting mold or grain borer insect infestation in storage silos.",
        mitigation: "Store grain in airtight, temperature-controlled silos with continuous CO₂ purging and hermetic liners. Digital moisture sensors test every inbound lot.",
        contingency: "Automated optical grain sorters reject compromised lots before entering the milling hopper."
    },
    R5: {
        score: "Score 15/25 · Critical Severity",
        severityClass: "pin-crit",
        title: "R5: Chakki Emery Stone Breakdown or Overheating",
        desc: "Emery stone fracture or thermal sensor failure leading to stone temperatures exceeding 42°C, destroying wheat germ proteins and halting daily production.",
        mitigation: "Operate modular chakki batteries (12 independent 200 kg/hr stones) with N+2 redundancy. Dual infrared pyrometers automatically cut off feed if temperature exceeds 38°C.",
        contingency: "Scheduled preventative stone redressing every 250 operating hours with standby emergency grinding capacity."
    },
    R6: {
        score: "Score 6/25 · Medium Severity",
        severityClass: "pin-med",
        title: "R6: Packaging Pouch Crimp Integrity Failure",
        desc: "Defective EVOH film seals or nitrogen flush machine pressure drops causing oxygen ingress, shortening shelf life from 90 days to 20 days.",
        mitigation: "Inline vacuum bubble leak testing for 1 out of every 50 pouches. Oxygen headspace analyzers verify O₂ levels strictly below 0.2% before boxing.",
        contingency: "Defective sealing batches are flagged via serialized QR batch codes and quarantined before loading onto line-haul trucks."
    },
    R7: {
        score: "Score 8/25 · Medium Severity",
        severityClass: "pin-med",
        title: "R7: Subscription Churn & Demand Forecast Volatility",
        desc: "Sudden consumer pauses or unannounced vacation cancellations creating finished flour surplus or stockouts at the local hub.",
        mitigation: "Mobile app requires 18 hours advance notice for delivery pauses. Machine learning models anticipate weekend and holiday consumption dips.",
        contingency: "Unallocated fresh bags are redirected within 6 hours to direct walk-in Baddi mill outlet stores or commercial cloud kitchen partners."
    },
    R8: {
        score: "Score 9/25 · Medium Severity",
        severityClass: "pin-med",
        title: "R8: Regulatory Food Labeling & FSSAI Non-Compliance",
        desc: "Updates to FSSAI nutritional display rules, whole grain definition standards, or packaging plastic thickness mandates.",
        mitigation: "Maintain active legal advisory and audit protocols. 100% compliant with FSSAI Food Safety and Standards Regulations for whole wheat atta.",
        contingency: "Digital GS1 QR code allows instantaneous real-time updates to digital batch certificates without discarding pre-printed outer packaging inventory."
    }
};

function initRiskHeatmap() {
    const riskPins = document.querySelectorAll('.risk-pin');
    const racSeverity = document.getElementById('racSeverity');
    const racTitle = document.getElementById('racTitle');
    const racDesc = document.getElementById('racDesc');
    const racMitigation = document.getElementById('racMitigation');
    const racContingency = document.getElementById('racContingency');

    function updateRiskCard(riskKey) {
        const r = riskProfiles[riskKey];
        if (!r) return;

        riskPins.forEach(p => p.classList.toggle('active', p.getAttribute('data-risk') === riskKey));

        if (racSeverity) {
            racSeverity.textContent = r.score;
            if (riskKey === 'R2' || riskKey === 'R4' || riskKey === 'R5') {
                racSeverity.style.background = '#FEE2E2';
                racSeverity.style.color = '#991B1B';
            } else if (riskKey === 'R1' || riskKey === 'R3') {
                racSeverity.style.background = '#FFEDD5';
                racSeverity.style.color = '#C2410C';
            } else {
                racSeverity.style.background = '#FEF9C3';
                racSeverity.style.color = '#854D0E';
            }
        }

        if (racTitle) racTitle.textContent = r.title;
        if (racDesc) racDesc.textContent = r.desc;
        if (racMitigation) racMitigation.textContent = r.mitigation;
        if (racContingency) racContingency.textContent = r.contingency;
    }

    riskPins.forEach(pin => {
        pin.addEventListener('click', () => {
            const k = pin.getAttribute('data-risk');
            updateRiskCard(k);
        });
    });

    updateRiskCard('R2');
}

/* ==========================================================================
   11. GS1 QR CODE PASSPORT MODAL
   ========================================================================== */
function initQrPassportModal() {
    const openBtn = document.getElementById('btnOpenQrPassport');
    const heroQrBtn = document.getElementById('btnHeroQrPassport');
    const modalBackdrop = document.getElementById('qrModalBackdrop');
    const closeBtn = document.getElementById('qrModalClose');

    if (!modalBackdrop) return;

    const openModal = () => {
        modalBackdrop.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modalBackdrop.style.display = 'none';
        document.body.style.overflow = '';
    };

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (heroQrBtn) heroQrBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeModal();
    });
}

/* ==========================================================================
   12. "HAPPY TUMMY" WELLNESS & FIBRE CALCULATOR (AASHIRVAAD LOOK)
   ========================================================================== */
function initFibreCalculator() {
    const familySlider = document.getElementById('familySizeSlider');
    const rotiSlider = document.getElementById('rotisPerDaySlider');
    const familyVal = document.getElementById('familySizeVal');
    const rotiVal = document.getElementById('rotisPerDayVal');
    const radioTiles = document.querySelectorAll('.radio-tile');

    const totalFibreOut = document.getElementById('totalFibreOutput');
    const rdaPercentOut = document.getElementById('rdaPercentOutput');
    const gutHealthStatus = document.getElementById('gutHealthStatus');
    const proteinOutput = document.getElementById('proteinOutput');
    const digestionScore = document.getElementById('digestionScore');

    let currentFibrePer100g = 11.4; // Default: Classic Whole Wheat
    let currentProteinPer100g = 12.1;

    function calculateWellness() {
        if (!familySlider || !rotiSlider) return;
        const family = parseInt(familySlider.value, 10);
        const rotis = parseInt(rotiSlider.value, 10);

        if (familyVal) familyVal.textContent = `${family} Member${family > 1 ? 's' : ''}`;
        if (rotiVal) rotiVal.textContent = `${rotis} Roti${rotis > 1 ? 's' : ''} / person`;

        // 1 standard roti = ~35g of atta
        const totalFlourGramsPerPerson = rotis * 35;
        const fibrePerPerson = (totalFlourGramsPerPerson / 100) * currentFibrePer100g;
        const totalFamilyFibre = fibrePerPerson * family;
        const proteinPerPerson = (totalFlourGramsPerPerson / 100) * currentProteinPer100g;

        // ICMR-NIN RDA for dietary fibre is 30g per adult per day
        const rdaPercentage = Math.round((fibrePerPerson / 30) * 100);

        if (totalFibreOut) totalFibreOut.textContent = `${fibrePerPerson.toFixed(1)}g`;
        if (rdaPercentOut) rdaPercentOut.textContent = `${rdaPercentage}%`;
        if (proteinOutput) proteinOutput.textContent = `${proteinPerPerson.toFixed(1)}g`;

        if (gutHealthStatus) {
            if (rdaPercentage >= 80) {
                gutHealthStatus.textContent = '★ Excellent Gut Balance (100% Whole Wheat)';
                gutHealthStatus.style.background = 'rgba(16, 185, 129, 0.2)';
                gutHealthStatus.style.color = '#6EE7B7';
            } else if (rdaPercentage >= 50) {
                gutHealthStatus.textContent = '✔ Good Fibre Intake (Near Optimal)';
                gutHealthStatus.style.background = 'rgba(212, 168, 67, 0.25)';
                gutHealthStatus.style.color = '#FDE68A';
            } else {
                gutHealthStatus.textContent = '⚠ Deficient Fibre (High Maida / Refined Risk)';
                gutHealthStatus.style.background = 'rgba(239, 68, 68, 0.2)';
                gutHealthStatus.style.color = '#FCA5A5';
            }
        }

        if (digestionScore) {
            if (currentFibrePer100g >= 14) digestionScore.textContent = 'Superb (Slow Transit & Prebiotic)';
            else if (currentFibrePer100g >= 11) digestionScore.textContent = 'Optimal (Natural Wheat Bran)';
            else if (currentFibrePer100g >= 6) digestionScore.textContent = 'Moderate (Partially Refined)';
            else digestionScore.textContent = 'Sluggish (Refined Endosperm)';
        }
    }

    if (familySlider) familySlider.addEventListener('input', calculateWellness);
    if (rotiSlider) rotiSlider.addEventListener('input', calculateWellness);

    radioTiles.forEach(tile => {
        tile.addEventListener('click', () => {
            radioTiles.forEach(t => t.classList.remove('active'));
            tile.classList.add('active');
            currentFibrePer100g = parseFloat(tile.getAttribute('data-fibre'));
            currentProteinPer100g = parseFloat(tile.getAttribute('data-protein'));
            calculateWellness();
        });
    });

    calculateWellness();
}

/* ==========================================================================
   ========================================================================== */
/* ==========================================================================
   13. ANNAPOORNA KITCHEN RECIPES MODAL (AASHIRVAAD LOOK)
   ========================================================================== */
const recipesData = {
    phulka: {
        title: "Traditional Phulka (Puffed Roti)",
        time: "15 Mins Prep & Cook",
        serves: "4 Persons (8 Rotis)",
        fibre: "11.4g Fibre / 100g",
        flour: "Annapoorna Classic Chakki Atta",
        image: "assets/recipe-phulka.jpg",
        desc: "Paper-thin, golden-speckled, ball-like puffed rotis that stay tender and aromatic for hours.",
        ingredients: [
            "2 cups Annapoorna Classic Chakki Atta (100% Whole Wheat)",
            "1.2 cups lukewarm water (approx. 72% hydration)",
            "1/2 tsp salt (optional)",
            "1 tsp pure desi ghee for brushing"
        ],
        steps: [
            "In a large parat, mix Annapoorna Chakki Atta with a pinch of salt.",
            "Gradually pour lukewarm water and knead vigorously for 4-5 minutes until the dough becomes soft, pliable, and smooth.",
            "Cover with a damp cotton cloth and rest for 15 minutes to allow the natural gluten network to relax.",
            "Divide into smooth golf-ball sized pedas. Lightly dust with dry flour and roll gently into uniform 6-inch circles.",
            "Place on a hot tawa. When tiny bubbles appear on the top (around 20 seconds), flip. Cook the second side for 30 seconds.",
            "Using tongs, lift and place directly on the open gas flame. Watch the roti balloon into a majestic sphere with trapped steam.",
            "Brush lightly with desi ghee and serve piping hot."
        ],
        proTip: "Annapoorna's cold emery stone milling avoids overheating starch granules, which enables the dough to absorb 35% more water than conventional supermarket flours. That extra hydration is what keeps the roti soft until dinner!"
    },
    laccha: {
        title: "Dhaba-Style Multi-Layered Laccha Paratha",
        time: "25 Mins Prep & Cook",
        serves: "3 Persons (6 Parathas)",
        fibre: "11.4g Fibre / 100g",
        flour: "Annapoorna Classic Chakki Atta",
        image: "assets/recipe-laccha.jpg",
        desc: "Crispy, multi-folded concentric flaky paratha rings roasted in fragrant desi ghee.",
        ingredients: [
            "2.5 cups Annapoorna Classic Chakki Atta",
            "3 tbsp pure desi ghee (for layering & frying)",
            "1/2 tsp ajwain (carom seeds)",
            "1/2 tsp roasted cumin powder",
            "1 cup warm water or warm milk for kneading"
        ],
        steps: [
            "Knead a semi-soft dough with flour, salt, and warm water. Rest for 15 minutes.",
            "Roll a generous peda into a thin large disc. Brush the entire surface with desi ghee and dust lightly with dry atta.",
            "Sprinkle crushed ajwain and a pinch of roasted cumin.",
            "Pleat the dough accordion-style like a paper fan from one side to the other.",
            "Roll the pleated strip into a tight spiral coil and tuck the tail underneath.",
            "Dust with flour and roll out gently, taking care not to crush the delicate inner pleats.",
            "Roast on a medium-hot tawa, drizzling ghee on both sides until golden brown and crisp.",
            "Clap the cooked paratha between both palms to gently release the dozens of flaky circular layers."
        ],
        proTip: "Never use maida for laccha parathas! 100% whole wheat chakki flour has higher bran resilience which creates distinct, aromatic layers without turning greasy."
    },
    missi: {
        title: "Multigrain Missi Roti (Punjabi Dhaba Special)",
        time: "20 Mins Prep & Cook",
        serves: "4 Persons",
        fibre: "14.2g Fibre / 100g",
        flour: "Annapoorna Sampoorna Multigrain Atta",
        image: "assets/recipe-missi.jpg",
        desc: "Hearty, rustic spiced flatbread infused with roasted chana, oats, kasuri methi, and fresh coriander.",
        ingredients: [
            "2 cups Annapoorna Sampoorna Multigrain Atta",
            "1 medium onion, finely chopped",
            "2 green chillies, minced",
            "2 tbsp kasuri methi (crushed)",
            "1/2 tsp turmeric powder & 1/2 tsp ajwain",
            "1 tbsp fresh coriander leaves"
        ],
        steps: [
            "In a mixing bowl, combine Annapoorna Multigrain Atta with finely diced onions, green chillies, kasuri methi, turmeric, and ajwain.",
            "Add water gradually to knead a firm, smooth dough.",
            "Divide into equal portions and roll out into rustic 5-inch rounds.",
            "Cook on a seasoned cast-iron tawa on medium flame until golden brown spots appear on both sides.",
            "Smear with white makhan (unsalted butter) and serve alongside sarson ka saag or spiced dal makhani."
        ],
        proTip: "The natural chickpea (chana) and oat fibre in Annapoorna Multigrain delivers 14.2g of dietary fibre per 100g, providing a low glycemic, sustained energy release."
    },
    lowgi: {
        title: "Low-GI Diabetic Care Methi Thepla",
        time: "20 Mins Prep & Cook",
        serves: "4 Persons (10 Theplas)",
        fibre: "15.8g High Fibre",
        flour: "Annapoorna Low-GI Care Atta",
        image: "assets/recipe-thepla.jpg",
        desc: "Wholesome, digestion-friendly theplas formulated with barley, roasted chana, and fresh fenugreek.",
        ingredients: [
            "2 cups Annapoorna Low-GI Care Atta",
            "1.5 cups fresh fenugreek (methi) leaves, washed & chopped",
            "2 tbsp fresh curd (yogurt)",
            "1/2 tsp turmeric & 1/2 tsp red chilli powder",
            "1 tbsp white sesame seeds (til)",
            "1 tbsp cold-pressed mustard oil"
        ],
        steps: [
            "Rub the chopped methi leaves with a pinch of salt to draw out natural moisture.",
            "Add Annapoorna Low-GI Care Atta, curd, sesame seeds, turmeric, and mustard oil.",
            "Knead gently into a soft dough without adding excess water.",
            "Roll into paper-thin discs and roast on low flame with minimal drops of mustard oil.",
            "Cool and store. Stays fresh and soft for travel up to 3 days without refrigeration."
        ],
        proTip: "The combination of roasted barley, defatted soy, and methi lowers glucose absorption rates, making this the ideal daily flatbread for diabetic families."
    },
    millet: {
        title: "Ancient Millet Jowar-Bajra Bhakri",
        time: "25 Mins Prep & Cook",
        serves: "3 Persons",
        fibre: "12.8g Fibre / 100g",
        flour: "Annapoorna Millet Mix Atta",
        image: "assets/recipe-bhakri.jpg",
        desc: "Traditional rustic village-style bhakri packed with iron-rich bajra, jowar, and ragi ancient grains.",
        ingredients: [
            "2 cups Annapoorna Millet Mix Atta",
            "1.5 cups warm water",
            "1/2 tsp rock salt (sendha namak)",
            "White sesame seeds (til) for pressing onto the surface"
        ],
        steps: [
            "Place Millet Mix Atta in a wide parat with rock salt.",
            "Pour warm water gradually and knead vigorously with the base of your palm for 5 minutes until sticky and cohesive.",
            "Form a smooth ball and flatten between palms or pat by hand on a flat board dusted with dry millet flour.",
            "Sprinkle white sesame seeds and gently press.",
            "Transfer carefully to a hot clay or cast-iron tawa with the water-brushed side facing up.",
            "Cook until the base releases, flip and roast until puffed and fragrant."
        ],
        proTip: "Because millets contain zero gluten, always knead with hot water to gelatinize the starch and create a pliable dough that holds together without cracking."
    },
    halwa: {
        title: "Sharbati Atta Halwa (Kada Prashad Style)",
        time: "20 Mins Traditional Prep",
        serves: "4 Persons",
        fibre: "100% Pure Whole Wheat",
        flour: "Annapoorna Classic Chakki Atta",
        image: "assets/recipe-halwa.jpg",
        desc: "Velvety, rich golden kada-prashad style halwa made from coarse-stone ground Sharbati wheat.",
        ingredients: [
            "1 cup Annapoorna Classic Chakki Atta",
            "1 cup pure desi cow ghee",
            "1 cup raw cane sugar / jaggery powder",
            "3 cups boiling hot water",
            "1/4 tsp green cardamom powder"
        ],
        steps: [
            "In a heavy-bottomed kadai, melt desi ghee on medium flame.",
            "Add Annapoorna Classic Chakki Atta and roast on low flame, stirring continuously.",
            "After 10–12 minutes, the atta will turn a rich nutty mahogany-golden colour with an intoxicating aroma.",
            "Slowly and carefully pour in the boiling hot water with dissolved sugar, stirring vigorously to prevent lumps.",
            "Cook for 3–4 minutes until the halwa thickens, glosses up, and cleanly releases ghee along the edges of the pan.",
            "Sprinkle cardamom powder and serve warm in traditional katori bowls."
        ],
        proTip: "The coarse emery stone grind of Annapoorna Atta gives this halwa its distinct velvety texture, avoiding the gummy paste texture that happens with roller-mill flour."
    }
};

function initRecipeModal() {
    const modalBackdrop = document.getElementById('recipeModalBackdrop');
    const closeBtn = document.getElementById('recipeModalClose');
    const recipeButtons = document.querySelectorAll('.btn-view-recipe');

    const modalTitle = document.getElementById('rmTitle');
    const modalTime = document.getElementById('rmTime');
    const modalServes = document.getElementById('rmServes');
    const modalFibre = document.getElementById('rmFibre');
    const modalFlour = document.getElementById('rmFlour');
    const modalDesc = document.getElementById('rmDesc');
    const modalIngredientsList = document.getElementById('rmIngredientsList');
    const modalStepsList = document.getElementById('rmStepsList');
    const modalProTip = document.getElementById('rmProTip');

    if (!modalBackdrop) return;

    function openRecipe(key) {
        const r = recipesData[key];
        if (!r) return;

        if (modalTitle) modalTitle.textContent = r.title;
        if (modalTime) modalTime.textContent = r.time;
        if (modalServes) modalServes.textContent = r.serves;
        if (modalFibre) modalFibre.textContent = r.fibre;
        if (modalFlour) modalFlour.textContent = r.flour;
        if (modalDesc) modalDesc.textContent = r.desc;

        if (modalIngredientsList) {
            modalIngredientsList.innerHTML = r.ingredients.map(item => `<li>✔ ${item}</li>`).join('');
        }

        if (modalStepsList) {
            modalStepsList.innerHTML = r.steps.map((step, idx) => `<li><strong>Step ${idx + 1}:</strong> ${step}</li>`).join('');
        }

        if (modalProTip) modalProTip.textContent = r.proTip;

        modalBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    const closeRecipe = () => {
        modalBackdrop.classList.remove('open');
        document.body.style.overflow = '';
    };

    recipeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const k = btn.getAttribute('data-recipe');
            openRecipe(k);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeRecipe);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeRecipe();
    });
}

/* ==========================================================================
   15. SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('is-revealed'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
}

/* ==========================================================================
   16. STRATEGY & CORE SCM ACADEMIC Q&A TABS
   ========================================================================== */
function initStrategyQaTabs() {
    const tabButtons = document.querySelectorAll('.sqa-tab-btn');
    const tabPanes = document.querySelectorAll('.sqa-tab-pane');
    if (!tabButtons.length || !tabPanes.length) return;

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            if (!targetId) return;

            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            tabPanes.forEach(pane => {
                const isTarget = pane.id === targetId;
                pane.classList.toggle('active', isTarget);
                pane.setAttribute('aria-hidden', String(!isTarget));
            });
        });
    });
}

/* ========================================================================== 
   17. PROJECT DESIGN LAB: SUPPLIER SCORING, DEMAND & UNIT ECONOMICS
   ========================================================================== */
const supplierShortlists = {
    wheat: [
        { name: "KG Enterprises", location: "Rajpura, Punjab", material: "Food grains; wheat grade and availability to confirm", contact: "+91 79861 60745 · kgenterprises1013@gmail.com", url: "https://kgenterprises.co.in/", source: "Company site", scores: [8, 7, 8, 8, 10] },
        { name: "FreshWay", location: "Sonipat, Haryana", material: "Farmer-sourced grains and pulses; wheat lot to confirm", contact: "+91 120 313 2708 · info@fresh-way.in", url: "https://fresh-way.in/", source: "Company site", scores: [8, 7, 8, 7, 9] },
        { name: "Allana Group", location: "India-wide", material: "Wheat and food grains; bulk offer to confirm", contact: "+91 98337 90031 · website enquiry", url: "https://allana.com/wheat-grains/", source: "Company site", scores: [6, 9, 7, 10, 5] }
    ],
    multigrain: [
        { name: "Gee Gee Agro Tech", location: "Moga, Punjab", material: "APEDA catalogue grain / millet supplier lead; raw lots to confirm", contact: "+91 98141 86032 · geegeeagro@hotmail.com", url: "https://apeda.gov.in/milletportal/files/Punjab_Millet_Value_Added_Products_Catalogue.pdf", source: "APEDA catalogue", scores: [8, 8, 8, 7, 9] },
        { name: "Royal Star Agrotech Pvt. Ltd.", location: "Karnal, Haryana", material: "APEDA catalogue grain / millet supplier lead; raw lots to confirm", contact: "+91 94670 76067 · ssomsharma255@gmail.com", url: "https://apeda.gov.in/milletportal/files/Punjab_Millet_Value_Added_Products_Catalogue.pdf", source: "APEDA catalogue", scores: [7, 8, 7, 8, 9] },
        { name: "Gurusharanam Foods", location: "Taraori, Karnal", material: "APEDA catalogue grain / millet supplier lead; raw lots to confirm", contact: "+91 93554 00001 · APEDA directory contact", url: "https://apeda.gov.in/milletportal/files/Punjab_Millet_Value_Added_Products_Catalogue.pdf", source: "APEDA catalogue", scores: [7, 7, 8, 7, 9] }
    ],
    packaging: [
        { name: "Trend Plastpouchpack (Trend Pack)", location: "Ahmedabad / Gandhinagar, Gujarat", material: "Printed pouches and roll stock; EVOH film offered", contact: "+91 81418 91897 · info@trendpack.in", url: "https://trendpack.in/", source: "Company site", scores: [8, 8, 8, 8, 4] },
        { name: "PalsPack", location: "Vadodara, Gujarat", material: "Printed food-grade stand-up and flexible pouches", contact: "+91 93281 83508 · design@palspack.com", url: "https://palspack.co.in/", source: "Company site", scores: [7, 8, 7, 8, 5] },
        { name: "Purity Flexpack Ltd.", location: "Halol, Gujarat", material: "Nylon / EVOH barrier pouch capability", contact: "purity@purityflexpack.com", url: "https://www.purityflexpack.com/vacuum-pouches.php", source: "Company site", scores: [6, 9, 7, 9, 4] }
    ]
};

const supplierWeights = [0.30, 0.25, 0.20, 0.15, 0.10];

function weightedSupplierScore(scores) {
    return scores.reduce((total, score, i) => total + score * supplierWeights[i], 0);
}

function initDesignLab() {
    const supplierTabs = [...document.querySelectorAll('.supplier-tab')];
    const supplierBody = document.getElementById('supplierTableBody');
    const traffic = document.getElementById('planTraffic');
    const conversion = document.getElementById('planConversion');
    const freight = document.getElementById('planFreight');
    const sourcing = document.getElementById('planSourcing');
    const inventoryLead = document.getElementById('inventoryLead');
    const inventoryVariability = document.getElementById('inventoryVariability');

    const formatNumber = value => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
    const formatRupees = value => `₹${formatNumber(value)}`;
    const renderSuppliers = key => {
        if (!supplierBody || !supplierShortlists[key]) return;
        const ranked = supplierShortlists[key]
            .map(supplier => ({ ...supplier, weighted: weightedSupplierScore(supplier.scores) }))
            .sort((a, b) => b.weighted - a.weighted);
        const primary = ranked[0].name;
        supplierBody.innerHTML = ranked.map(supplier => {
            const role = supplier.name === primary ? 'Primary' : 'Backup';
            return `<tr>
                <td><strong>${supplier.name}</strong><small>${supplier.location}</small></td>
                <td>${supplier.material}<small>${supplier.source}</small></td>
                <td><a href="${supplier.url}" target="_blank" rel="noopener">${supplier.contact}<small>Open source / enquiry ↗</small></a></td>
                ${supplier.scores.map(score => `<td>${score}</td>`).join('')}
                <td class="supplier-score-cell"><strong>${supplier.weighted.toFixed(2)}</strong><small>/ 10</small></td>
                <td><span class="supplier-role ${role === 'Primary' ? 'primary' : 'backup'}">${role}</span></td>
            </tr>`;
        }).join('');
    };

    supplierTabs.forEach(tab => tab.addEventListener('click', () => {
        supplierTabs.forEach(item => {
            const selected = item === tab;
            item.classList.toggle('active', selected);
            item.setAttribute('aria-selected', String(selected));
        });
        renderSuppliers(tab.dataset.supplierInput);
    }));
    renderSuppliers('wheat');

    const refreshDemand = () => {
        if (!traffic || !conversion) return;
        const visits = Number(traffic.value);
        const rate = Number(conversion.value);
        const orders = Math.round(visits * rate / 100);
        const annualKg = orders * 5 * 12;
        const annualRevenue = orders * 345 * 12;
        const monthlyMarketValue = 60000 * 345;
        const outputs = {
            planTrafficValue: formatNumber(visits),
            planConversionValue: `${rate.toFixed(1)}%`,
            planOrders: formatNumber(orders),
            planAnnualVolume: `${(annualKg / 1000).toFixed(1)} t`,
            planAnnualRevenue: annualRevenue >= 100000 ? `₹${(annualRevenue / 100000).toFixed(1)}L` : formatRupees(annualRevenue),
            planMarketSize: `₹${(monthlyMarketValue / 10000000).toFixed(2)}Cr`
        };
        Object.entries(outputs).forEach(([id, value]) => {
            const node = document.getElementById(id);
            if (node) node.textContent = value;
        });
        refreshUnitEconomics(orders);
        refreshInventory(orders);
    };

    function refreshInventory(orders = Math.round(Number(traffic?.value || 18000) * Number(conversion?.value || 3.5) / 100)) {
        const lead = Number(inventoryLead?.value || 7);
        const deviation = Number(inventoryVariability?.value || 5);
        const dailyDemand = orders / 30;
        const safetyPacks = Math.ceil(1.65 * deviation * Math.sqrt(lead));
        const reorderPacks = Math.ceil(dailyDemand * lead + safetyPacks);
        const launchPacks = Math.ceil(dailyDemand * 60 + safetyPacks);
        const values = {
            inventoryLeadValue: `${lead} days`,
            inventoryVariabilityValue: `${deviation} packs`,
            inventorySafetyStock: `${formatNumber(safetyPacks)} packs`,
            inventoryReorderPoint: `${formatNumber(reorderPacks)} packs`,
            inventoryLaunchStock: `${formatNumber(launchPacks * 5)} kg`
        };
        Object.entries(values).forEach(([id, value]) => {
            const node = document.getElementById(id);
            if (node) node.textContent = value;
        });
    }

    function refreshUnitEconomics(orders = Math.round(Number(traffic?.value || 18000) * Number(conversion?.value || 3.5) / 100)) {
        const price = 345;
        const sourceCost = Number(sourcing?.value || 150);
        const freightCost = Number(freight?.value || 35);
        const costs = {
            procurement: sourceCost,
            manufacturing: 35,
            warehouse: 8,
            distribution: 15 + freightCost + 10,
            technology: 5 + 6
        };
        const total = Object.values(costs).reduce((sum, value) => sum + value, 0);
        const contribution = price - total;
        const totalNode = document.getElementById('costTotal');
        if (totalNode) totalNode.textContent = formatRupees(total);
        const contributionNode = document.getElementById('contributionValue');
        if (contributionNode) contributionNode.textContent = `${formatRupees(contribution)} · ${(contribution / price * 100).toFixed(1)}%`;
        const monthlyNode = document.getElementById('monthlyContribution');
        if (monthlyNode) monthlyNode.textContent = formatRupees(orders * contribution);
        const freightNode = document.getElementById('planFreightValue');
        const sourceNode = document.getElementById('planSourcingValue');
        if (freightNode) freightNode.textContent = formatRupees(freightCost);
        if (sourceNode) sourceNode.textContent = formatRupees(sourceCost);
        const costRows = document.querySelectorAll('.cost-row');
        costRows.forEach(row => {
            const value = costs[row.dataset.cost];
            if (value === undefined) return;
            const valueNode = row.querySelector('b');
            const bar = row.querySelector('em');
            const share = row.querySelector(':scope > small');
            if (valueNode) valueNode.textContent = formatRupees(value);
            if (share) share.textContent = `${Math.round(value / total * 100)}%`;
            if (bar) bar.style.width = `${Math.max(2, value / total * 100)}%`;
            const monthlyValue = document.getElementById(`costMonthly-${row.dataset.cost}`);
            if (monthlyValue) monthlyValue.textContent = `${formatRupees(value * orders)} / mo`;
        });
        const unitValues = {
            econRevenue: formatRupees(price),
            econProduct: `(${formatRupees(sourceCost + 35)})`,
            econDelivery: `(${formatRupees(15 + freightCost)})`,
            econContribution: formatRupees(contribution)
        };
        Object.entries(unitValues).forEach(([id, value]) => {
            const node = document.getElementById(id);
            if (node) node.textContent = value;
        });
    }

    [traffic, conversion].filter(Boolean).forEach(input => input.addEventListener('input', refreshDemand));
    [freight, sourcing].filter(Boolean).forEach(input => input.addEventListener('input', () => refreshUnitEconomics()));
    [inventoryLead, inventoryVariability].filter(Boolean).forEach(input => input.addEventListener('input', () => refreshInventory()));
    refreshDemand();
}
