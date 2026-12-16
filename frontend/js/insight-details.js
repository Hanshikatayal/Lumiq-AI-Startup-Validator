
const insights = {

    opportunity: {
        category: "OPPORTUNITY",
        title: "Find Your Niche",
        subtitle: "Build a stronger startup by solving a specific audience's problem.",
        tag: "GROWTH",

        description:
            "A startup does not always need to target everyone. In fact, focusing on a specific underserved audience can create a stronger foundation. A niche market allows founders to understand customer problems more deeply and develop solutions that address those needs precisely.",

        importance:
            "When a startup targets everyone, its product can become too generic. Focusing on a well-defined audience helps improve product relevance, customer acquisition, brand positioning, and customer loyalty. It can also help a young startup compete against larger companies.",

        actions: [
            "Identify a specific group of people who experience the problem your startup aims to solve.",
            "Interview potential customers to understand their difficulties, expectations, and existing alternatives.",
            "Study competitors and identify customer needs that are not being addressed properly.",
            "Develop a focused MVP that solves one important problem for your target audience.",
            "Collect feedback and refine your product before expanding to a larger market."
        ],

        takeaway:
            "A focused startup that solves one meaningful problem exceptionally well can build a stronger competitive position than a broad product trying to serve everyone."
    },


    strategy: {
        category: "STRATEGY",
        title: "Validate Before Scaling",
        subtitle: "Use real customer feedback and market evidence before making major investments.",
        tag: "STRATEGIC",

        description:
            "An exciting startup idea does not automatically mean that customers will pay for it. Validation helps founders test whether a real problem exists, whether people want the proposed solution, and whether the business model has potential.",

        importance:
            "Scaling too early can lead to unnecessary spending, weak customer adoption, and wasted development effort. Early validation reduces uncertainty and helps founders make decisions using evidence rather than assumptions.",

        actions: [
            "Define the main problem your product is expected to solve.",
            "Speak with potential customers and understand how they currently handle that problem.",
            "Create a minimum viable product (MVP) with only the essential features.",
            "Test the MVP with a small group of real users and observe their feedback.",
            "Measure important signals such as user interest, retention, willingness to pay, and repeat usage.",
            "Improve the product based on evidence before investing in large-scale expansion."
        ],

        takeaway:
            "Validate demand first, improve the solution through feedback, and scale only when you have evidence that customers genuinely need your product."
    },


    risk: {
        category: "RISK SIGNAL",
        title: "Watch the Competition",
        subtitle: "Understand existing players and identify where your startup can stand apart.",
        tag: "ATTENTION",

        description:
            "A promising market may already contain established companies, emerging startups, or alternative solutions. Understanding this competitive environment helps founders identify market gaps and avoid building a product that offers little additional value.",

        importance:
            "Ignoring competitors can lead to unrealistic pricing, weak differentiation, and poor positioning. Existing companies may already have customer trust, strong distribution, and greater resources. A new startup needs a clear reason for customers to choose it.",

        actions: [
            "Identify direct competitors offering similar products or solutions.",
            "Study indirect competitors and alternative ways customers currently solve the problem.",
            "Compare product features, pricing, target audiences, and customer experience.",
            "Read customer reviews to discover common complaints and unmet needs.",
            "Define a clear unique value proposition explaining why customers should choose your product.",
            "Monitor changes in competitor products and market trends regularly."
        ],

        takeaway:
            "Competition is not always a reason to abandon an idea. It is an opportunity to understand the market, discover unmet needs, and build a product with meaningful differentiation."
    }

};


// GET INSIGHT TYPE FROM URL

const params = new URLSearchParams(window.location.search);
const type = params.get("type");

const insight = insights[type];


// DISPLAY INSIGHT

if (insight) {

    document.getElementById("insightCategory").textContent =
        insight.category;

    document.getElementById("insightTitle").textContent =
        insight.title;

    document.getElementById("insightSubtitle").textContent =
        insight.subtitle;

    document.getElementById("insightTag").textContent =
        insight.tag;

    document.getElementById("insightDescription").textContent =
        insight.description;

    document.getElementById("insightImportance").textContent =
        insight.importance;

    document.getElementById("insightTakeaway").textContent =
        insight.takeaway;


    // DISPLAY RECOMMENDED ACTIONS

    const actionsContainer =
        document.getElementById("insightActions");

    actionsContainer.innerHTML = "";

    insight.actions.forEach(function (action, index) {

        const actionItem = document.createElement("div");
        actionItem.className = "insight-action-item";

        const number = document.createElement("div");
        number.className = "insight-action-number";
        number.textContent = index + 1;

        const text = document.createElement("p");
        text.textContent = action;

        actionItem.appendChild(number);
        actionItem.appendChild(text);

        actionsContainer.appendChild(actionItem);

    });

} else {

    document.getElementById("insightCategory").textContent =
        "INSIGHT NOT FOUND";

    document.getElementById("insightTitle").textContent =
        "Insight Unavailable";

    document.getElementById("insightSubtitle").textContent =
        "Please return to the Insights page and select a valid insight.";

    document.getElementById("insightDescription").textContent =
        "The requested insight could not be found.";

    document.getElementById("insightImportance").textContent =
        "Please select one of the available insights.";

    document.getElementById("insightActions").innerHTML = "";

    document.getElementById("insightTakeaway").textContent =
        "Return to the Insights page to explore available insights.";

    document.getElementById("insightTag").textContent =
        "UNAVAILABLE";

}
