export function getProjectImages(project) {
  const images = project.images?.length ? project.images : (project.image ? [project.image] : []);
  const cover = project.featuredCaseStudy?.image;

  return cover ? [cover, ...images.filter((image) => image !== cover)] : images;
}

export const portfolioData = {
  profile: {
    name: "Faaris Khairrudin",
    role: "Data, AI & Automation",
    location: "Bandung / Bekasi, Indonesia",
    email: "faariskhairrudin@gmail.com",
    github: "https://github.com/FaarisKhairrudin",
    linkedin: "https://www.linkedin.com/in/faaris-khairrudin-a10209310",
    instagram: "https://www.instagram.com/faaris_khairrudin",
    cv: "/cv_FaarisKhairrudin.pdf",
    image: "/formal_image.jpeg",
    headline:
      "I’m a Data Science student at Telkom University. I build AI systems and data pipelines, train machine learning and deep learning models, and automate workflows.",
    summary:
      "Turning research ideas and competition problems into working AI systems, dashboards, and decision pipelines. 3.93 GPA at Telkom University, focused on multimodal AI, computer vision, forecasting, and big data.",
  },
  metrics: {
    gpa: { value: "3.93", scale: "4.00", institution: "Telkom University" },
    competitions: [
      { event: "Satria Data 2025", organizer: "Kemdiktisaintek RI", rank: "4th", qualifier: "nationally" },
      { event: "Satria Data 2026", organizer: "Kemdiktisaintek RI", rank: "Top 12", qualifier: "national finalist" },
      { event: "Datathon 2025", organizer: "Universitas Indonesia", rank: "Top 7", qualifier: "national finalist" },
    ],
  },
  focusAreas: [
    "Machine Learning & AI",
    "Data Analytics",
    "Data Engineering",
    "Big Data Analytics",
    "Computer Vision",
    "Time-Series Forecasting",
    "Deep Reinforcement Learning",
    "Geospatial ML",
  ],
  profileImages: [
    "/assets/profile/profile-1.webp",
    "/assets/profile/profile-2.webp",
    "/assets/profile/profile-3.webp",
    "/assets/profile/profile-4.webp",
    "/assets/profile/satriadata-competition.webp",
  ],
  projects: [
    {
      title: "E-Waste Clustering & Triage",
      resultHighlight: "3,961 images · 17 clusters",
      resultSource: {
        label: "Clustering results",
        href: "https://github.com/FaarisKhairrudin/satriadata-2026-semifinal/blob/9d2b763b139be2befdc81bc97075e26ababce6f0/docs/RESULTS_SUMMARY.md#L17-L36",
      },
      badge: "Top 12 National Finalist · Satria Data 2026",
      showBadgeInGallery: true,
      featuredCaseStudy: {
        order: 2,
        image: "/assets/project/e-waste-clustering/umap-and-clusters.png",
        width: 1547,
        height: 771,
        alt: "3D UMAP visualization and distribution of 17 e-waste image clusters",
        caption: "3D UMAP and cluster distribution",
        summary: "Grouped 3,961 unlabeled e-waste images into 17 clusters to assess material value, hazards, and physical condition.",
        result: "Top 12 national finalist · Satria Data 2026",
        contribution: "Our team combined image and text features, verified cluster labels visually, and used them to map recovery priorities.",
      },
      imageFit: "contain",
      image: "/assets/project/e-waste-clustering/risk-value-and-condition.png",
      images: [
        "/assets/project/e-waste-clustering/risk-value-and-condition.png",
        "/assets/project/e-waste-clustering/methodology-flow.png",
        "/assets/project/e-waste-clustering/umap-and-clusters.png",
      ],
      imageAlts: {
        "/assets/project/e-waste-clustering/risk-value-and-condition.png":
          "Risk–value quadrants and a chart of physical condition by e-waste cluster",
        "/assets/project/e-waste-clustering/methodology-flow.png":
          "Methodology diagram showing image features, clustering, hazard and material value scoring, and condition assessment",
        "/assets/project/e-waste-clustering/umap-and-clusters.png":
          "Distribution of 3,961 e-waste images across 17 clusters and a 3D UMAP view with sample images",
      },
      summary:
        "Grouped 3,961 unlabeled e-waste images into 17 clusters to assess material value, potential hazards, and physical condition.",
      stack: ["SigLIP 2", "OpenCLIP", "DINOv3", "UMAP", "K-Means", "InternVL 3.5"],
      link: "https://github.com/FaarisKhairrudin/satriadata-2026-semifinal",
      type: "Computer Vision & Clustering",
      categories: ["AI & Deep Learning"],
      star: {
        situation:
          "The Satria Data 2026 Data Mining track began with waste image classification. The semifinal took the electronic waste subset and asked teams to identify patterns in unlabeled images.",
        task:
          "Classify recyclable, electronic, and organic waste in the preliminary round. Then group e-waste by visual similarity and assess each cluster for recovery value, hazard, and physical condition.",
        action: [
          "In the preliminary round, combined SigLIP 2, OpenCLIP, and DINOv3 in an ensemble. Used stratified five-fold cross-validation and tuned the ensemble for Macro-F1.",
          "In the semifinal, combined DINOv3 image features with text-derived features, then applied UMAP and K-Means with a search over cluster counts.",
          "Checked cluster labels against UNU-KEY categories and verified them visually. Mapped estimated material value and hazard into four risk–value quadrants, then assessed physical condition for human-reviewed triage recommendations.",
        ],
        result:
          "The semifinal grouped 3,961 unlabeled images into 17 clusters, with a silhouette score of 0.6828 in the fused UMAP space. The project advanced to the national final as one of 12 teams. The earlier waste classification model placed 6th out of 544 on the preliminary leaderboard.",
      },
    },
    {
      title: "Social Video Intelligence",
      resultHighlight: "1,000 social videos analyzed",
      resultSource: {
        label: "Project manuscript",
        href: "https://github.com/FaarisKhairrudin/social-video-multimodal-analysis/blob/cc5aa78553fff0a0d037553c4ff6b2e822083aea/Papper_Satria_Data_JIKI.pdf",
      },
      badge: "4th Place - Satria Data 2025",
      featuredCaseStudy: {
        order: 0,
        image: "/assets/project/Social Video Insight/4.png",
        width: 1795,
        height: 1016,
        alt: "Dashboard overview showing video counts, top topics, and a word cloud",
        caption: "Dashboard overview",
        summary: "Turns social media videos into transcripts, topics, named entities, and sentiment in one dashboard.",
        result: "4th nationally · Satria Data 2025",
        contribution: "I worked with my team to analyze audio, text, and video frames in one pipeline and make the results explorable in a Next.js dashboard.",
      },
      image: "/assets/project/Social Video Insight/1.png",
      images: [
        "/assets/project/Social Video Insight/1.png",
        "/assets/project/Social Video Insight/2.png",
        "/assets/project/Social Video Insight/3.png",
        "/assets/project/Social Video Insight/4.png",
        "/assets/project/Social Video Insight/5.png",
        "/assets/project/Social Video Insight/6.png",
        "/assets/project/Social Video Insight/7.png",
        "/assets/project/Social Video Insight/8.png",
        "/assets/project/Social Video Insight/9.png",
      ],
      summary:
        "Automatically turns social media videos into structured insight: transcripts, topics, key entities, and sentiment, so analysts get answers without watching hours of footage.",
      stack: ["Whisper", "BLIP-2", "BERTopic", "GLiNER", "Qwen", "HuggingFace", "Next.js"],
      link: "https://github.com/FaarisKhairrudin/social-video-multimodal-analysis",
      demo: "https://faariskhairrudin.github.io/social-video-insights-dashboard/",
      type: "Multimodal AI",
      categories: ["AI & Deep Learning"],
      star: {
        situation:
          "Satria Data 2025 (Data Mining category) challenged teams to extract meaningful insight from social media video content across audio, text, and visual modalities.",
        task: "Build a system that turns raw videos into structured, queryable insight instead of relying on manual viewing and note-taking.",
        action: [
          "Transcribed audio with Whisper speech-to-text.",
          "Extracted visual information from frames with BLIP-2 image captioning.",
          "Ran BERTopic topic modeling to surface the main themes in each video.",
          "Used GLiNER named entity recognition to detect people, places, and organizations.",
          "Generated emotion and sentiment signals plus an LLM summary with Qwen.",
          "Served everything through an interactive Next.js dashboard.",
        ],
        result:
          "The multimodal dashboard analyzed 1,000 videos, with 670 from Instagram and 330 supplied through Google Drive. The team finished 4th nationally at Satria Data 2025. The earlier emotion classification model placed in the top 9 of 387 teams in the preliminary round.",
      },
    },
    {
      title: "ARIA Property Matchmaker",
      resultHighlight: "Property viewings booked through WhatsApp",
      badge: "AI Sales Agent & WhatsApp Automation",
      featuredCaseStudy: {
        order: 1,
        image: "/assets/project/ARIA/survey-booking.webp",
        width: 876,
        height: 493,
        alt: "WhatsApp conversation confirming a property viewing alongside the calendar booking",
        caption: "WhatsApp conversation and survey calendar",
        summary: "A WhatsApp assistant that answers property questions, estimates mortgage payments, and books viewings.",
        result: "Property viewings booked through WhatsApp",
        contribution: "The workflow answers from official brochures, checks availability in Google Calendar, and routes leads to a human when needed.",
      },
      image: "/assets/project/ARIA/1.jpg",
      images: [
        "/assets/project/ARIA/1.jpg",
        "/assets/project/ARIA/2.jpg",
        "/assets/project/ARIA/3.jpg",
        "/assets/project/ARIA/4.jpg",
        "/assets/project/ARIA/5.jpg",
        "/assets/project/ARIA/6.jpg",
        "/assets/project/ARIA/7.jpg",
      ],
      summary:
        "A WhatsApp AI sales agent that answers property questions from official brochures, sends unit photos, books site surveys, simulates KPR installments with PDF, and follows up leads automatically.",
      stack: ["n8n", "OpenAI", "pgvector", "PostgreSQL", "GOWA", "Google Calendar"],
      link: "",
      type: "AI Automation",
      categories: ["AI & Deep Learning", "AI Automation"],
      star: {
        situation:
          "Property prospects chat on WhatsApp at all hours asking about specs, prices, installments, photos, and survey slots, while human CS cannot reply instantly every time and manual follow-up lets warm leads go cold.",
        task: "Build ARIA, a WhatsApp AI sales agent that responds instantly like a human salesperson: answering from official brochures, sending the right unit photos, booking surveys, simulating KPR, scoring every lead, and handing over to human CS when needed.",
        action: [
          "Built the main agent flow on n8n with instant webhook reply, duplicate-message guard, AI/human mode switch, and emotion classification that routes buyers who ask for a human straight to CS.",
          "Built retrieval over brochure PDFs in pgvector to ground answers about specs, prices, and installments in the source documents.",
          "Equipped the agent with tools: keyword-matched unit photo sender, survey booking via Google Calendar recorded to the CRM sheet, KPR annuity simulation delivered as PDF over WhatsApp, and automatic lead scoring (hot/warm/cold, 0-100) with per-number chat memory.",
          "Automated the full lead lifecycle: H+1/H+2 follow-ups, survey reminders 2 hours before, a daily report for the manager, and a centralized error handler with retries on external calls.",
        ],
        result:
          "The demo shows a viewing booked in WhatsApp and recorded in Google Calendar. The answer system indexes 98 passages from property brochures, and the workflow can hand the conversation to staff.",
      },
    },
    {
      title: "Lenta AI Operations System",
      resultHighlight: "4 n8n workflows for WhatsApp ordering",
      resultSource: {
        label: "Workflow and demo",
        href: "https://github.com/FaarisKhairrudin/lenta-ai-operations-system/blob/1c69de3b77daa1669929665d3560a304dfb6e329/README.md#L19-L45",
      },
      badge: "AI Agent & Business Automation",
      image: "/assets/project/Lenta AI/1.png",
      images: [
        "/assets/project/Lenta AI/1.png",
        "/assets/project/Lenta AI/2.png",
        "/assets/project/Lenta AI/3.png",
        "/assets/project/Lenta AI/4.png",
        "/assets/project/Lenta AI/5.png",
      ],
      summary:
        "A WhatsApp AI assistant that runs customer service and stock management for a water and gas delivery business, plus a dashboard for the owner.",
      stack: ["n8n", "Supabase", "OpenRouter", "AI Agent", "Tool Calling", "Next.js"],
      link: "https://github.com/FaarisKhairrudin/lenta-ai-operations-system",
      type: "AI Automation",
      categories: ["AI Automation"],
      star: {
        situation:
          "A busy depot's operations were drowning: customers messaged for orders and prices at all hours, while stock and order records were tracked by hand.",
        task: "Build a WhatsApp AI assistant that serves customers automatically and helps the owner manage stock and order summaries.",
        action: [
          "Built integrated n8n workflows for WhatsApp customer service, owner-side stock management, and operational updates.",
          "Designed a multi-message buffer (15 second delay) so the AI waits for the short, rapid messages Indonesian customers send in bursts before executing tools.",
          "Engineered the agent persona to reply in natural, human-like WhatsApp style instead of robotic language.",
          "Used tool calling heavily: the AI extracts order details, calculates delivery fees, and writes transactions to the database.",
          "Designed a relational Supabase schema (customers, products, orders, order_items, inventory, buffer_message).",
        ],
        result:
          "Four integrated n8n workflows handle WhatsApp ordering and stock management. The demo shows a returning customer's order going from stock checks to an owner notification and dashboard update.",
      },
    },
    {
      title: "IDX Smart Rebalance",
      resultHighlight: "+4.75% total return · 60-day simulation",
      resultSource: {
        label: "Simulation results",
        href: "https://github.com/FaarisKhairrudin/idx-smart-rebalance/blob/24f7ecd789d9c7468a9b23f2becf30dc77dde8c6/README.md#L98-L110",
      },
      badge: "Top 7 National Finalist - Datathon UI 2025",
      featuredCaseStudy: {
        order: 3,
        image: "/assets/project/idx-smart-rebalance.webp",
        width: 1352,
        height: 767,
        alt: "Portfolio interface with volatility forecasts, sector allocation, and trade recommendations",
        caption: "Volatility forecasts and portfolio allocation",
        summary: "Combines market forecasts and reinforcement learning to recommend how to rebalance Indonesian stock portfolios.",
        result: "Top 7 nationally · Datathon UI 2025",
        contribution: "Our team combined stock data and geopolitical news with forecasting models to make concrete allocation recommendations through a FastAPI interface.",
      },
      image: "/assets/project/idx-smart-rebalance.webp",
      summary:
        "An AI advisor for Indonesian stock portfolios that forecasts market moves, reads geopolitical news, and recommends when and how to rebalance.",
      stack: ["Python", "FastAPI", "Stable-Baselines3", "NeuralForecast", "DRL"],
      link: "https://github.com/FaarisKhairrudin/idx-smart-rebalance",
      type: "Financial AI",
      categories: ["AI & Deep Learning"],
      star: {
        situation:
          "Investors struggle to time portfolio rebalancing; decisions are driven by gut feeling or static rules that ignore market and news signals.",
        task: "Design a system that recommends adaptive stock allocation for the Indonesia Stock Exchange by combining forecasts, external signals, and reinforcement learning.",
        action: [
          "Built forecasting models with NeuralForecast to read short-term market dynamics.",
          "Integrated geopolitical and sentiment news signals as external features.",
          "Trained a Deep Reinforcement Learning agent with Stable-Baselines3 to learn the rebalancing strategy.",
          "Exposed the system through a FastAPI backend with a simple web interface.",
        ],
        result:
          "In a 60-day rebalancing simulation, total return was −9.34% before optimization and +4.75% after. Maximum drawdown changed from −24.7% to −14.4%. The team was a top-seven national finalist at Datathon 2025.",
      },
    },
    {
      title: "PETI Detection Research",
      resultHighlight: "92.93% mean F1 · 5-fold spatial CV",
      badge: "Research Assistant - Telkom University",
      image: "/assets/project/peti-detection-research.webp",
      summary:
        "Satellite imagery and machine learning used to detect illegal gold mining (PETI) across Jambi and Central Kalimantan, where on-the-ground monitoring is impractical.",
      stack: ["Python", "Google Earth Engine", "Satellite Imagery", "Geospatial ML"],
      link: "",
      type: "Research",
      categories: ["Forecasting & Machine Learning"],
      star: {
        situation:
          "Illegal gold mining (PETI) causes deforestation and environmental damage across Jambi and Central Kalimantan, but monitoring vast remote areas on foot is impractical.",
        task: "Build a multi-year satellite ML pipeline that maps PETI expansion from 2022 to 2025 and delivers clean spatial data for an interactive monitoring map.",
        action: [
          "Fused optical and SAR radar satellite imagery at province scale in Google Earth Engine and trained a Random Forest classifier for mine detection.",
          "Engineered hybrid spatial filters (water bodies, roads, seasonal farmland, settlements) that removed tens of thousands of hectares of false positive noise.",
          "Ran year by year trend analysis (2022-2025) to map expansion, fragmentation, and shifting mining areas in both provinces.",
          "Exported the final spatial dataset as Shapefiles for integration into the PETI Map web monitoring platform.",
        ],
        result:
          "In the Telkom University research draft, the tuned Random Forest averaged 92.93% F1 for the mining class across five polygon-based folds in Central Kalimantan. The 2022 single-split F1 scores for the final model were 97.93% in Central Kalimantan and 90.88% in Jambi.",
      },
    },
    {
      title: "Crowd Detection & Counting",
      resultHighlight: "24.42 people/image · validation MAE",
      resultSource: {
        label: "Validation notebook",
        href: "https://github.com/Frenwin/Hology-8.0-Crowd-Detection/blob/fa927710d502f13328fe3dfc5a4b2d3d35acd3af/Notebook/HOLOGY_Solid.ipynb?plain=1#L1684-L1688",
      },
      badge: "Hology 8.0 - Data Mining Track",
      image: "/assets/project/crowd-detection-counting.webp",
      summary:
        "Density-based crowd counter for packed venues and public spaces. Estimates headcount where standard detectors fail on occlusion.",
      stack: ["PyTorch", "CSRNet", "VGG-16", "Albumentations"],
      link: "https://github.com/Frenwin/Hology-8.0-Crowd-Detection",
      type: "Computer Vision",
      categories: ["AI & Deep Learning"],
      star: {
        situation:
          "Counting people in highly congested scenes (rallies, stadiums, transit hubs) fails with standard object detection because bodies occlude each other.",
        task: "Build a crowd counting model robust to occlusion and extreme density.",
        action: [
          "Implemented CSRNet with a VGG-16 backbone for density map regression.",
          "Built adaptive k-NN Gaussian density maps to supervise training.",
          "Applied Albumentations augmentation to improve generalization.",
        ],
        result:
          "CSRNet's best recorded mean absolute error was 24.42 people per image on 190 validation images at epoch 21. The Hology 8.0 training dataset contained 1,900 annotated images before splitting.",
      },
    },
    {
      title: "Smart Face Anti-Spoofing",
      resultHighlight: "0.97907 macro F1 · final leaderboard",
      resultSource: {
        label: "Competition leaderboard results",
        href: "https://github.com/FaarisKhairrudin/Smart-Face-AntiSpoofing/blob/4c3eefa8ea873a391edb2378a4e8840557857dd0/README.md#L173-L179",
      },
      badge: "Find IT UGM 2026",
      image: "/assets/project/smart-face-anti-spoofing.webp",
      summary:
        "Face liveness check for biometric systems. Blocks photo, video, and mask spoofing before it reaches authentication.",
      stack: ["PyTorch", "Transformers", "DINOv3", "Focal Loss"],
      link: "https://github.com/FaarisKhairrudin/Smart-Face-AntiSpoofing",
      type: "AI Security",
      categories: ["AI & Deep Learning"],
      star: {
        situation:
          "Face recognition systems are easily fooled by printed photos, replayed videos, or masks, which is a real security risk for biometric access.",
        task: "Build a classifier that distinguishes real faces from multiple spoofing attack types.",
        action: [
          "Used a DINOv3 transformer backbone as the visual encoder.",
          "Applied image augmentation to harden the model against varied capture conditions.",
          "Used focal loss to handle hard examples and class imbalance.",
          "Added multi-scale test-time inference for better generalization.",
        ],
        result:
          "The six-class liveness classifier scored 0.97907 macro F1 on the private competition leaderboard at Find IT! UGM 2026, placing in the top 13. Its public leaderboard score was 0.95765.",
      },
    },
    {
      title: "SQL Data Warehouse Project",
      resultHighlight: "60,398 source sales rows",
      resultSource: {
        label: "Source sales CSV",
        href: "https://github.com/FaarisKhairrudin/SQL-Data-Warehouse-Project/blob/e3a795aa91c4ecf449d323202b8f0bf468f51786/datasets/source_crm/sales_details.csv",
      },
      badge: "Data Engineering Project",
      image: "/assets/project/sql-data-warehouse-project.webp",
      summary:
        "A production-style SQL Server data warehouse that turns raw ERP and CRM CSV files into clean, analytics-ready tables.",
      stack: ["SQL Server", "ETL", "Data Modeling", "Medallion Architecture"],
      link: "https://github.com/FaarisKhairrudin/SQL-Data-Warehouse-Project",
      type: "Data Engineering",
      categories: ["Data Engineering & Analytics"],
      star: {
        situation:
          "Raw sales data from ERP and CRM systems is inconsistent: duplicated rows, mixed formats, and mismatched IDs make analysis unreliable.",
        task: "Design a data warehouse that cleans and transforms this data into analytics-ready dimensions and facts.",
        action: [
          "Built a Bronze, Silver, Gold medallion pipeline using SQL Server stored procedures with TRY/CATCH error handling and load-time logging.",
          "Ingested 6 ERP and CRM CSV files with BULK INSERT using truncate-then-load for idempotency.",
          "Cleaned data in Silver: deduplication with ROW_NUMBER(), standardized categories, normalized IDs, fixed sales inconsistencies, and validated dates.",
          "Modeled a star schema in Gold: dim_customers, dim_products, and fact_sales with surrogate keys and a CRM-primary, ERP-fallback hierarchy.",
          "Wrote data quality checks for duplicates, NULLs, sales = quantity x price, and referential integrity.",
        ],
        result:
          "The warehouse brings together six ERP and CRM CSV files, including 60,398 rows in the raw sales file. The Gold layer makes that data available through customer, product, and sales views with documented quality checks.",
      },
    },
    {
      title: "DATAVIDIA ISPU Prediction",
      resultHighlight: "5 Jakarta monitoring stations",
      resultSource: {
        label: "Threshold tuning results",
        href: "https://github.com/FaarisKhairrudin/neuralforecast-air-quality-jakarta/blob/b8b446e6fd248616f8e0f64e5b0a434cd39eeefb/README.md#L53-L73",
      },
      badge: "DATAVIDIA 2026 Preliminary",
      image: "/assets/project/DATAVIDIA-ISPU-Prediction.png",
      summary:
        "Daily air quality early warning for Jakarta. Forecasts the ISPU category days ahead so residents and agencies act before the bad air day, not after.",
      stack: ["Python", "NeuralForecast", "TFT", "Pandas", "Scikit-learn"],
      link: "https://github.com/FaarisKhairrudin/neuralforecast-air-quality-jakarta",
      type: "Forecasting",
      categories: ["Forecasting & Machine Learning"],
      star: {
        situation:
          "Jakarta's air quality fluctuates sharply, and residents only know it is bad after the fact.",
        task: "Build a pipeline that forecasts the daily air quality category in advance.",
        action: [
          "Built a multivariate time-series forecasting pipeline with NeuralForecast.",
          "Used Temporal Fusion Transformer for the forecasting stage.",
          "Applied a regression-then-classification approach: predict the numeric index, then convert it to an ISPU category.",
          "Optimized classification thresholds to improve F1-Macro.",
        ],
        result:
          "The pipeline forecasts daily ISPU categories for five Jakarta monitoring stations. The Temporal Fusion Transformer recorded macro F1 of 0.2420 before and 0.4625 after a threshold grid search during tuning.",
      },
    },
    {
      title: "Bank Customer Deposit Prediction",
      resultHighlight: "22,916 customer records · 4-model ensemble",
      resultSource: {
        label: "Dataset and modeling notebook",
        href: "https://github.com/FaarisKhairrudin/bank-customer-deposit-prediction/blob/3e797fcf56a3515beedaf77a28623dca7d7f1c59/Modeling_Notebook_All.ipynb?plain=1#L39-L44",
      },
      badge: "Data Quest 2025 · Data Science Indonesia",
      image: "/assets/project/bank-customer-deposit-prediction.webp",
      summary:
        "Deposit propensity scorer for bank marketing teams. Ranks who is most likely to subscribe so outreach budget goes to the right customers.",
      stack: ["Python", "XGBoost", "LightGBM", "CatBoost", "Ensemble"],
      link: "https://github.com/FaarisKhairrudin/bank-customer-deposit-prediction",
      type: "Tabular ML",
      categories: ["Forecasting & Machine Learning"],
      star: {
        situation:
          "Banks run costly marketing campaigns, but most customers who are contacted never subscribe to term deposits.",
        task: "Predict subscription likelihood from customer profile and contact data so effort goes to the right people.",
        action: [
          "Performed feature engineering on customer and campaign attributes.",
          "Handled class imbalance so the minority subscribed class was not ignored.",
          "Compared boosting models including XGBoost, LightGBM, and CatBoost and combined models through soft voting.",
        ],
        result:
          "For Data Quest 2025, the team trained on 22,916 labeled customer records and submitted an equal-weight soft-voting ensemble of four models.",
      },
    },
    {
      title: "Narapangan",
      resultHighlight: "6.33% MAPE · 4-week chili price forecast",
      resultSource: {
        label: "Forecast training report",
        href: "https://github.com/FaarisKhairrudin/Prescriptive-food-price-intelligence/blob/036791df34e6bf5fb57873cabf07e398a0d31d17/notebooks/LAPORAN_TRAINING_MODELLING.md#L269-L315",
      },
      badge: "Capstone Project, Telkom University",
      image: "/assets/project/Narapangan.png",
      summary:
        "An end-to-end AI system predicting commodity food prices 4 weeks ahead in Bandung and turning forecasts into prescriptive procurement advice for F&B MSMEs via Gemini 2.5 Flash.",
      stack: [
        "Python",
        "NeuralForecast",
        "N-BEATSx",
        "Gemini 2.5 Flash",
        "Playwright",
        "React",
        "Recharts",
        "SQLite",
      ],
      link: "https://github.com/FaarisKhairrudin/Prescriptive-food-price-intelligence",
      type: "Forecasting & GenAI",
      categories: ["Forecasting & Machine Learning", "AI & Deep Learning"],
      star: {
        situation:
          "F&B MSMEs in Bandung struggle with volatile commodity prices (chili, shallots, garlic, eggs), where procurement guesswork directly cuts profit margins.",
        task: "Build an end-to-end system that automates daily market & weather ingestion, forecasts prices 4 weeks ahead, and provides actionable procurement advice using LLMs.",
        action: [
          "Built automated daily pipelines using Playwright (PIHPS market prices) and NASA POWER API (Garut weather), plus Hijri holiday calendar features.",
          "Engineered exogenous climate lags: found 8-week temperature and 13-week humidity lags strongly correlate with Bandung price dynamics.",
          "Benchmarked NBEATSx, NHITS, SARIMAX, LSTM, and Prophet with time-series cross-validation.",
          "Integrated Gemini 2.5 Flash to generate plain-language price fluctuation drivers and personalized procurement schedules based on MSME capacity.",
          "Engineered an interactive AI Consultation Chat with domain guardrails and fallback chains, served through a Python REST API and React 19 dashboard.",
        ],
        result:
          "On a four-week chili price forecast for Bandung, NBEATSx achieved 6.33% mean absolute percentage error and a mean absolute error of Rp 3,030.09 per kilogram across four time-series validation folds.",
      },
    },
    {
      title: "COPPA Violation Detection",
      resultHighlight: "0.892 ROC AUC · LightGBM validation",
      resultSource: {
        label: "LightGBM validation notebook",
        href: "https://github.com/FaarisKhairrudin/coppa-violation-detection/blob/1fbb98a9bde022aacb11fb4f5bb6e2217292151c/code/Modeling_coppaRISK.ipynb?plain=1#L1705-L1756",
      },
      badge: "FindIT UGM - Data Science Track",
      image: "/assets/project/COPPA-Violation-Detection.png",
      summary:
        "Flags apps with elevated predicted COPPA risk using app metadata.",
      stack: ["Python", "Scikit-learn", "LightGBM", "XGBoost", "Feature Engineering", "EDA"],
      link: "https://github.com/FaarisKhairrudin/coppa-violation-detection",
      type: "Classification",
      categories: ["Forecasting & Machine Learning"],
      star: {
        situation:
          "Thousands of apps target children, and regulators struggle to identify which ones collect data in ways that violate COPPA.",
        task: "Build a classification model that predicts whether an app carries COPPA risk from its metadata.",
        action: [
          "Explored the app metadata dataset with EDA.",
          "Engineered features such as genre, developer country, download counts, privacy policy presence, target audience, and rating.",
          "Compared four models for the coppaRisk target and submitted the LightGBM model.",
        ],
        result:
          "The submitted LightGBM model reached 0.8919 ROC AUC on an internal stratified validation split of 1,400 labeled app records. The model uses app metadata to flag elevated predicted privacy risk.",
      },
    },
    {
      title: "Financial Document Extraction & Reconciliation",
      resultHighlight: "Invoice extraction with review for flagged cases",
      badge: "Invoice Processing & Review",
      image: "/assets/project/financial-doc-extraction.webp",
      summary:
        "Extracts invoice details from email attachments and routes them to Google Sheets or to manual review.",
      stack: ["n8n", "Gemini 2.5 Flash", "Gmail", "Google Drive", "Google Sheets", "Telegram"],
      link: "",
      type: "AI Automation",
      categories: ["AI Automation"],
      star: {
        situation:
          "Businesses receive many invoices or financial notes via email that must be extracted, classified, and rekap-ed manually into spreadsheets.",
        task: "Automate the end-to-end pipeline from incoming email to data reconciliation, cutting data entry time and typo risk.",
        action: [
          "Built an n8n workflow that monitors incoming email, filters attachments (PDF and images), and archives them to Google Drive as an audit trail.",
          "Used Gemini 2.5 Flash vision and document LLMs to classify documents (invoice vs non-invoice) and extract structured data with a strict JSON schema.",
          "Applied business logic routing: auto-approve invoices with reasonable amounts and complete fields, manual review via Telegram alert for large or anomalous invoices.",
        ],
        result:
          "The workflow extracts invoice and line-item data from PDFs and images into Google Sheets. Invoices that meet the approval rules are filed automatically, and flagged cases go to Telegram for manual review.",
      },
    },
    {
      title: "AI-Powered Personal Finance & Money Management",
      resultHighlight: "3 bank receipt formats parsed",
      badge: "Self-Updating Money Tracker",
      image: "/assets/project/personal-finance-ai.webp",
      summary:
        "Reads bank transaction emails, categorizes spending, and lets users confirm or correct categories through Telegram.",
      stack: ["n8n", "DeepSeek LLM", "Gmail", "Telegram", "Google Sheets"],
      link: "",
      type: "AI Automation",
      categories: ["AI Automation"],
      star: {
        situation:
          "Recording daily spending from digital bank receipts (QRIS, BI Fast, Mandiri transfers) is time-consuming and often skipped.",
        task: "Build an autonomous money management system that records every transaction instantly and classifies spending categories without manual work for recurring transactions.",
        action: [
          "Built a regex HTML parser in n8n to extract amount, time, and recipient from bank notification emails.",
          "Integrated DeepSeek LLM (via OpenRouter) to guess spending categories for new merchants and store merchant rules, so similar future transactions are recognized automatically.",
          "Built a human-in-the-loop confirmation UI via Telegram inline keyboard to correct AI guesses or set categories for transfers.",
        ],
        result:
          "The workflow parses QRIS, BI Fast, and Mandiri transfer receipts. Users can correct spending categories in Telegram, and saved merchant rules are reused for future transactions.",
      },
    },
    {
      title: "Automated Invoice & Debt Collector",
      resultHighlight: "2 reminder channels · 3-day cooldown",
      badge: "Auto Debt Collection Bot",
      image: "/assets/project/invoice-debt-collector.webp",
      summary:
        "Sends scheduled reminders for unpaid invoices through WhatsApp and email.",
      stack: ["n8n", "Gmail", "GOWA", "Google Sheets"],
      link: "",
      type: "AI Automation",
      categories: ["AI Automation"],
      star: {
        situation:
          "Client follow-up for overdue invoices often gets neglected because checking is manual, while aggressive automated collection risks burning relationships with spam-like messages.",
        task: "Build a consistent, on-time, polite debt collection bot with anti-spam mechanics.",
        action: [
          "Designed a daily scheduled n8n workflow that reads the invoice master database (Google Sheets).",
          "Implemented anti-spam filtering: reminders only trigger after the due date with a buffer, at most one reminder cycle every three days.",
          "Sent reminders simultaneously via professional HTML email and WhatsApp chat, with invoice details and a ready-to-pay payment link.",
        ],
        result:
          "Overdue invoice reminders go out by WhatsApp and email. The workflow checks the last reminder timestamp in Google Sheets and waits at least three days before sending another.",
      },
    },
    {
      title: "Hyper-Targeted B2B Lead Generator",
      resultHighlight: "2-stage pipeline with approval before sending",
      badge: "Hyper-Personalized Outreach Engine",
      image: "/assets/project/b2b-lead-generator.webp",
      summary:
        "Finds high-quality B2B prospects from a single keyword, researches each one with AI, and drafts personalized cold outreach ready to send.",
      stack: ["n8n", "Apify", "DeepSeek LLM", "Telegram", "GOWA", "Google Sheets"],
      link: "",
      type: "AI Automation",
      categories: ["AI Automation"],
      star: {
        situation:
          "B2B marketing teams waste hours finding leads manually, and generic cold outreach converts poorly.",
        task: "Automate the full lead generation cycle: one keyword input yields high-reputation leads plus highly personalized outreach messages.",
        action: [
          "Packaged the pipeline into 2 n8n workflows. Stage 1: keyword injection from Telegram, Apify (Google Maps Scraper) calls, eligibility filtering (minimum 3.5 rating), and website content mining for each prospect.",
          "Routed website content to DeepSeek LLM to extract key client parameters (business summary, pain points) and turn them into commercial message drafts.",
          "Stage 2: once drafts are reviewed and approved (manual override in Google Sheets), the status trigger executes automated WhatsApp sending.",
        ],
        result:
          "The first workflow researches prospects and drafts outreach. The second sends the approved drafts through WhatsApp after a human reviews them in Google Sheets.",
      },
    },
  ],
  experience: [
    {
      title: "Vice Coordinator, Big Data Lab",
      org: "Telkom University",
      period: "2026 - Present",
      details:
        "Joined Big Data Lab in 2024 through study group, continued as a senior member, and now coordinates operational programs, member development, and research activities.",
    },
    {
      title: "Teaching Assistant",
      org: "Telkom University",
      period: "Mar 2026 - Jun 2026",
      details:
        "Assists the Intelligent Systems course by mentoring students in artificial intelligence fundamentals, algorithm implementation, and technical assignment review.",
    },
    {
      title: "Research Assistant, Illegal Gold Mining Detection",
      org: "Telkom University",
      period: "Jan 2026 - Apr 2026",
      details:
        "Built classification approaches for illegal gold mining detection using large-scale satellite data and Google Earth Engine.",
    },
  ],
  skills: {
    "AI & ML": [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "HuggingFace",
      "Transformers",
      "Stable-Baselines3",
      "NeuralForecast",
    ],
    "Data & Analytics": [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "SQL Server",
      "Power BI",
      "Google Earth Engine",
    ],
    "Engineering": ["FastAPI", "Docker", "Git", "GitHub Actions", "n8n", "Go", "C++"],
  },
  techLogos: [
    {
      title: "Python",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    },
    {
      title: "PyTorch",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg",
    },
    {
      title: "TensorFlow",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg",
    },
    {
      title: "Scikit-learn",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg",
    },
    {
      title: "Pandas",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg",
    },
    {
      title: "NumPy",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg",
    },
    {
      title: "FastAPI",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
    },
    {
      title: "Docker",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    },
    {
      title: "Git",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    },
    {
      title: "GitHub Actions",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
    },
    {
      title: "SQL Server",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
    },
    {
      title: "n8n",
      src: "https://cdn.simpleicons.org/n8n/EA4B71",
    },
    {
      title: "Hugging Face",
      src: "https://cdn.simpleicons.org/huggingface/FFD21E",
    },
    {
      title: "Power BI",
      src: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/powerbi.svg",
    },
  ],
};
