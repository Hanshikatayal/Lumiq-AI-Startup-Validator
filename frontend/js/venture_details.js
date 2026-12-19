
const params = new URLSearchParams(window.location.search);
const ventureId = params.get("id");

const ventureName = document.getElementById("ventureName");
const ventureIdea = document.getElementById("ventureIdea");
const validationScore = document.getElementById("validationScore");
const totalVersions = document.getElementById("totalVersions");
const analysisHistory = document.getElementById("analysisHistory");


async function loadVentureDetails() {

    if (!ventureId) {
        ventureName.textContent = "Venture not found";
        ventureIdea.textContent = "No venture ID was provided.";
        return;
    }

    try {

        const response = await fetch(
            `http://127.0.0.1:8000/api/venture/${ventureId}`
        );

        if (!response.ok) {
            throw new Error("Unable to load venture details.");
        }

        const data = await response.json();

        const venture = data.venture;

        ventureName.textContent = venture.name;
        ventureIdea.textContent = venture.idea;

        totalVersions.textContent = venture.total_versions;

        if (venture.analyses.length > 0) {
            validationScore.textContent =
                venture.analyses[0].score ?? "--";
        } else {
            validationScore.textContent = "--";
        }

        displayAnalysisHistory(venture.analyses);

    } catch (error) {

        console.error(error);

        ventureName.textContent = "Unable to load venture";
        ventureIdea.textContent =
            "Please check whether the backend server is running.";

        analysisHistory.textContent =
            "Could not load analysis history.";

    }
}



function displayAnalysisHistory(analyses) {

    analysisHistory.innerHTML = "";

    if (!analyses || analyses.length === 0) {
        analysisHistory.textContent =
            "No analysis reports are available yet.";
        return;
    }

    analyses.forEach(function (analysis, index) {

        const card = document.createElement("details");
        card.className = "analysis-version-card";

        // Keep the latest version expanded
        if (index === 0) {
            card.open = true;
        }

        const heading = document.createElement("summary");

        heading.textContent =
            `Version ${analysis.version} — Validation Score: ${analysis.score ?? "N/A"}`;

        card.appendChild(heading);

        const reportContainer = document.createElement("div");
        reportContainer.className = "analysis-report-content";

        const report = analysis.report;

        if (!report || typeof report !== "object") {

            const message = document.createElement("p");
            message.textContent = "No structured report data available.";
            reportContainer.appendChild(message);

        } else {

            Object.entries(report).forEach(function ([key, value]) {

                const section = document.createElement("section");
                section.className = "analysis-report-section";

                const title = document.createElement("h3");
                title.textContent = formatReportTitle(key);

                section.appendChild(title);

                renderReportValue(value, section);

                reportContainer.appendChild(section);

            });

        }

        card.appendChild(reportContainer);
        analysisHistory.appendChild(card);

    });

}


// FORMAT SECTION TITLES

function formatReportTitle(text) {

    return text
        .replace(/_/g, " ")
        .replace(/\b\w/g, function (letter) {
            return letter.toUpperCase();
        });

}


// DISPLAY NESTED REPORT DATA

function renderReportValue(value, container) {

    if (value === null || value === undefined) {
        return;
    }

    if (typeof value === "string" || typeof value === "number" ||
        typeof value === "boolean") {

        const paragraph = document.createElement("p");
        paragraph.textContent = String(value);

        container.appendChild(paragraph);
        return;

    }


    if (Array.isArray(value)) {

        const list = document.createElement("ul");
        list.className = "report-data-list";

        value.forEach(function (item) {

            const listItem = document.createElement("li");

            renderReportValue(item, listItem);

            list.appendChild(listItem);

        });

        container.appendChild(list);
        return;

    }


    if (typeof value === "object") {

        Object.entries(value).forEach(function ([key, item]) {

            const field = document.createElement("div");
            field.className = "report-data-field";

            const label = document.createElement("h4");
            label.textContent = formatReportTitle(key);

            field.appendChild(label);

            renderReportValue(item, field);

            container.appendChild(field);

        });

    }

}

// =====================================================
// GENERATE MVP BLUEPRINT
// =====================================================

const generateMvpBtn = document.getElementById("generateMvpBtn");
const mvpResult = document.getElementById("mvpResult");

generateMvpBtn.addEventListener("click", async function () {

    generateMvpBtn.disabled = true;
    generateMvpBtn.textContent = "Generating MVP Blueprint...";

    mvpResult.textContent = "Lumiq is preparing your MVP roadmap...";

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/venture/mvp",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: ventureName.textContent,
                    idea: ventureIdea.textContent
                })
            }
        );

        if (!response.ok) {
            throw new Error("MVP generation failed.");
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || "Unable to generate MVP.");
        }

        displayMvpBlueprint(data.mvp);

    } catch (error) {

        console.error(error);

        mvpResult.textContent =
            "Unable to generate MVP. Please try again.";

    } finally {

        generateMvpBtn.disabled = false;
        generateMvpBtn.textContent = "Generate MVP Blueprint";

    }

});


// =====================================================
// DISPLAY MVP BLUEPRINT
// =====================================================

function displayMvpBlueprint(mvp) {

    mvpResult.innerHTML = "";

    // Helper to create elements safely
    function createElement(tag, className, content) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (content !== undefined) {
            element.textContent = content;
        }

        return element;
    }

    // MVP GOAL
    const goalSection = createElement("div", "mvp-result-section");

    goalSection.appendChild(
        createElement("h3", "", "MVP Goal")
    );

    goalSection.appendChild(
        createElement("p", "", mvp.mvp_goal)
    );

    mvpResult.appendChild(goalSection);


    // TARGET USERS
    const usersSection = createElement("div", "mvp-result-section");

    usersSection.appendChild(
        createElement("h3", "", "Target Users")
    );

    const usersList = createElement("ul", "mvp-list");

    mvp.target_users.forEach(function(user) {
        usersList.appendChild(
            createElement("li", "", user)
        );
    });

    usersSection.appendChild(usersList);
    mvpResult.appendChild(usersSection);


    // CORE FEATURES
    const featuresSection = createElement("div", "mvp-result-section");

    featuresSection.appendChild(
        createElement("h3", "", "Core Features")
    );

    mvp.core_features.forEach(function(feature) {

        const card = createElement("div", "mvp-feature-card");

        card.appendChild(
            createElement("h4", "", feature.title)
        );

        card.appendChild(
            createElement("p", "", feature.description)
        );

        card.appendChild(
            createElement("span", "mvp-priority", feature.priority)
        );

        featuresSection.appendChild(card);

    });

    mvpResult.appendChild(featuresSection);


    // DEVELOPMENT PHASES
    const phasesSection = createElement("div", "mvp-result-section");

    phasesSection.appendChild(
        createElement("h3", "", "Development Roadmap")
    );

    mvp.development_phases.forEach(function(phase) {

        const card = createElement("div", "mvp-phase-card");

        card.appendChild(
            createElement("span", "mvp-phase-label", phase.phase)
        );

        card.appendChild(
            createElement("h4", "", phase.title)
        );

        const tasks = createElement("ul", "mvp-list");

        phase.tasks.forEach(function(task) {
            tasks.appendChild(
                createElement("li", "", task)
            );
        });

        card.appendChild(tasks);
        phasesSection.appendChild(card);

    });

    mvpResult.appendChild(phasesSection);


    // HELPER FOR REMAINING LIST SECTIONS
    function addListSection(title, items) {

        const section = createElement("div", "mvp-result-section");

        section.appendChild(
            createElement("h3", "", title)
        );

        const list = createElement("ul", "mvp-list");

        items.forEach(function(item) {
            list.appendChild(
                createElement("li", "", item)
            );
        });

        section.appendChild(list);
        mvpResult.appendChild(section);
    }


    
const technologySection = createElement(
    "div",
    "mvp-result-section"
);

technologySection.appendChild(
    createElement("h3", "", "Technology Suggestions")
);

mvp.technology_suggestions.forEach(function(item) {

    const card = createElement("div", "mvp-feature-card");

    card.appendChild(
        createElement("h4", "", item.technology)
    );

    card.appendChild(
        createElement("p", "", item.purpose)
    );

    card.appendChild(
        createElement("p", "", item.reason)
    );

    technologySection.appendChild(card);

});

mvpResult.appendChild(technologySection);


    addListSection(
        "Validation Plan",
        mvp.validation_plan
    );

    addListSection(
        "Success Metrics",
        mvp.success_metrics
    );


    // COMPLEXITY
    const complexitySection = createElement("div", "mvp-result-section");

    complexitySection.appendChild(
        createElement("h3", "", "Estimated Complexity")
    );

    complexitySection.appendChild(
        createElement("p", "", mvp.estimated_complexity)
    );

    mvpResult.appendChild(complexitySection);


    // FINAL RECOMMENDATION
    const recommendation = createElement(
        "div",
        "mvp-recommendation"
    );

    recommendation.appendChild(
        createElement("h3", "", "Lumiq's Recommendation")
    );

    recommendation.appendChild(
        createElement("p", "", mvp.recommendation)
    );

    mvpResult.appendChild(recommendation);

}


loadVentureDetails();
