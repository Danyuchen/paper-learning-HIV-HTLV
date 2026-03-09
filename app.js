const papers = [
    {
        id: 1,
        title: "Population-scale sequencing resolves determinants of persistent EBV DNA",
        journal: "Nature",
        date: "January 28, 2026",
        authors: "Sherry S. Nyeo, Caleb A. Lareau, et al. (Collaborating with MSKCC, AstraZeneca, Baylor)",
        tags: ["Virus", "EBV", "Genetics", "Autoimmune", "Somatic Mutation"],
        content: {
            keyPoints: [
                "Discovered 22 specific genetic variants strongly linked to higher active levels of Epstein-Barr virus (EBV) and increased risk of chronic diseases.",
                "Demonstrated that quantifiable persistent EBV DNA levels have reproducible associations with respiratory, autoimmune, neurological, and cardiovascular diseases.",
                "Identified that host genetic differences in immune-system genes, particularly involving variable antigen processing and MHC class II variation, modulate EBV persistence and clearance."
            ],
            hypothesisMethod: "The researchers hypothesized that human genetic variation influences the long-term persistence of EBV DNA post-infection, which could explain differing susceptibility to related chronic diseases. To test this hypothesis, they utilized existing whole genome sequencing (WGS) data from massive cohorts—specifically the UK Biobank (n = 490,560) and All of Us (n = 245,394). They deployed a novel computational methodology to extract and quantify persistent EBV DNA from the non-human genetic material within these populations that is typically discarded as sequencing 'noise'.",
            result: "The study successfully mapped the genetic architecture of viral DNA persistence at an unprecedented scale. They demonstrated that immune system gene programs, heavily enriched in B cells and antigen-presenting cells, control the viral reservoir size and its clearance. The analysis proves that re-analyzing large-scale population WGS data can extract meaningful viral meta-data to predict downstream disease susceptibility across multiple systemic illnesses.",
            whyPublished: "This paper achieved publication in <b>Nature (IF > 64)</b> due to its massive scale and innovative methodology. Sifting through genetic non-human 'noise' in nearly 750,000 whole genomes to extract virome data is computationally groundbreaking. Furthermore, it fundamentally links host genetic architecture directly to the long-term persistence of a ubiquitous virus like EBV. This unearths new paradigms for how viral latency is regulated and opens avenues for understanding how unresolved viral reservoirs could trigger profound downstream chronic illnesses like multiple sclerosis (MS) and lymphomas."
        }
    }
];

const grid = document.getElementById('papers-container');
const modalOverlay = document.getElementById('paper-modal');
const modalBody = document.getElementById('modal-body-content');
const closeModalBtn = document.getElementById('close-modal');

function renderPapers() {
    papers.forEach(paper => {
        const card = document.createElement('div');
        card.className = 'paper-card';

        let tagsHtml = paper.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        card.innerHTML = `
            <div class="card-meta">
                <span class="journal-badge">${paper.journal}</span>
                <span class="date">${paper.date}</span>
            </div>
            <h2>${paper.title}</h2>
            <div class="tags">
                ${tagsHtml}
            </div>
            <div class="read-more">
                View Analysis <span>→</span>
            </div>
        `;

        card.addEventListener('click', () => openModal(paper));
        grid.appendChild(card);
    });
}

function openModal(paper) {
    let keyPointsHtml = paper.content.keyPoints.map(p => `<li>${p}</li>`).join('');

    modalBody.innerHTML = `
        <div class="modal-header">
            <div class="card-meta">
                <span class="journal-badge" style="background: rgba(99,102,241,0.2); color: #8b5cf6;">${paper.journal}</span>
                <span class="date">${paper.date}</span>
            </div>
            <h2>${paper.title}</h2>
            <div class="author">${paper.authors}</div>
        </div>
        
        <div class="section">
            <h3>Key Points</h3>
            <ul>
                ${keyPointsHtml}
            </ul>
        </div>

        <div class="section">
            <h3>Hypothesis & Method</h3>
            <p>${paper.content.hypothesisMethod}</p>
        </div>

        <div class="section">
            <h3>Result</h3>
            <p>${paper.content.result}</p>
        </div>

        <div class="section">
            <h3>Why it Published in ${paper.journal}</h3>
            <div class="highlight-box">
                <p>${paper.content.whyPublished}</p>
            </div>
        </div>
    `;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Initialize rendering
renderPapers();
