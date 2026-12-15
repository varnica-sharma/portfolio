const github = 'https://github.com/varnica-sharma';
const resume = ['Public résumé', 'Varnica_Sharma_Resume.pdf'];
const profile = ['LinkedIn', 'https://www.linkedin.com/in/varnica-sharma/'];
const publication = ['IEEE paper', 'https://doi.org/10.1109/CIEES66347.2025.11300080'];
const repositories = {
  forecast:['Forecasting repository', github+'/Intermittent-Demand-Forecasting'],
  nlp:['NLP research repository', github+'/public-perception-nlp'],
  gcn:['Alzheimer’s research repository', github+'/Multi-Modal-Alzheimer-Diagnosis'],
  chemo:['Drug-response repository', github+'/Chemo-Response-Predictor'],
  wiki:['Research wiki repository', github+'/alzheimer-research-wiki']
};

export const notes = [
  {
    topic:'overview', title:'About Varnica', question:'Tell me about yourself.',
    keywords:'about yourself, introduce yourself, who are you, who is varnica, professional background, overview, about me',
    answer:'Varnica Sharma is a Product Engineer at Johnson & Johnson with a background in data science. Her public work spans document automation, retail forecasting, natural language processing and healthcare research. She co-authored an IEEE paper on how people discussed public policy online.',
    sources:[profile,resume,publication]
  },
  {
    topic:'role', title:'Current role', question:'What do you do at Johnson & Johnson?',
    keywords:'product engineer, current job, current role, employer, employs, workplace, where do you work, j&j, work at johnson',
    answer:'Varnica is a Product Engineer at Johnson & Johnson. Before this role, she was a JJT Intern there, working on a prototype for extracting and organizing PDF content. The internship has its own Engineering Studio case.',
    sources:[profile], project:'role'
  },
  {
    topic:'education', title:'Education', question:'Where did you study and what degrees did you pursue?',
    keywords:'education, degree, university, college, study, studied, masters, bachelors, MSc, BSc, MAHE, Manipal, Chandigarh',
    answer:'Varnica studied Data Science at Manipal Academy of Higher Education for her M.Sc. Her B.Sc. at Chandigarh University covered Computer Science, Statistics and Mathematics.',
    sources:[resume]
  },
  {
    topic:'skills', title:'Tools and skills', question:'Which tools and programming languages do you use?',
    keywords:'technical skills, tech stack, programming languages, python, sql, pytorch, scikit-learn, excel, tools, frameworks',
    answer:'Varnica uses Python and SQL. Her public projects demonstrate PyTorch and PyTorch Geometric for modeling, scikit-learn for machine learning, Streamlit for research interfaces, and Flask for a research wiki. Her consulting work also used Excel.',
    sources:[resume,repositories.gcn,repositories.wiki]
  },
  {
    topic:'consulting', title:'Statistical consulting', question:'What statistical consulting work have you done?',
    keywords:'consulting, academic studies, sampling, research support, study design, hypothesis testing, regression, statistical analysis, excel',
    answer:'Varnica supported 10 academic studies. Her résumé describes work on study design, sampling, data cleaning, hypothesis testing, regression and written statistical interpretation using Python and Excel.',
    sources:[resume]
  },
  {
    topic:'contact', title:'Get in touch', question:'How can I contact you or find your profiles?',
    keywords:'contact, email, reach out, connect, linkedin, social, github profile, resume, résumé, cv, twitter, request a live demo',
    answer:'Use Contact Me for email and public profiles, or reach out on LinkedIn for a conversation or a project walkthrough. The Résumé tab opens her public PDF.',
    sources:[profile,['GitHub profile',github],resume]
  },
  {
    topic:'jjt', title:'JJT internship project', question:'What did you build during your JJT internship?',
    keywords:'jjt, internship, quality overall summary, qos, pdf extraction, pdf to word, document automation, regulatory summary, what did you build at johnson',
    answer:'As a JJT Intern at Johnson & Johnson, Varnica prototyped a pipeline that extracts relevant text, tables and figures from PDFs and organizes them into a Word draft for a Quality Overall Summary. The portfolio illustrates the workflow with fictional documents.',
    sources:[resume], project:'jjt'
  },
  {
    topic:'jjt', title:'PDF extraction challenges', question:'How did you handle split tables and figures in PDFs?',
    keywords:'split tables, scanned pages, broken table, table across pages, crop figure, figures, diagram extraction, header footer, ocr, traceability, source reference',
    answer:'The internship prototype mapped source pages to sections, handled scanned pages, cropped figures and repaired tables split across pages. It kept source references so a reviewer could trace copied values to the originals.',
    sources:[resume], project:'jjt'
  },
  {
    topic:'ecrf', title:'eCRF hackathon tool', question:'How did the hackathon tool combine form revisions?',
    keywords:'ecrf, acrf, clinical forms, electronic case report form, novo nordisk, hackathon, baseline, version history, version merge, table of contents, form revision, combine questionnaire editions, questionnaire, single final file',
    answer:'At the 2025 Novo Nordisk Hackathon, Varnica helped build a tool to consolidate eCRF revisions. It starts with the baseline form, applies additions and removals to questions or entire pages, and outputs one final PDF with its contents updated.',
    sources:[resume], project:'ecrf'
  },
  {
    topic:'forecast', title:'Forecasting problem and data', question:'Why are flash-sale spikes hard to predict?',
    keywords:'forecast, forecast data, intermittent demand, flash sale, retail, shopping, grocery, sales, promotion, favorita, e-commerce, zero demand, sudden jump, inventory',
    answer:'The forecasting project used Corporación Favorita grocery sales data to study products with stretches of zero sales and sudden promotional spikes. It compared models and tested signals such as promotions, recent sales, transactions and holidays to estimate when demand would return and how large it would be.',
    sources:[repositories.forecast], project:'forecast'
  },
  {
    topic:'forecast', title:'Which forecasts worked best?', question:'Which models detected the most flash-sale spikes?',
    keywords:'best model, spike detection, detect spikes, detected the most, spike recall, caught spikes, sudden surges, surges in purchases, detection performance, forecast accuracy, accuracy, comparison, catboost, xgboost, seasonal naive, mase, wmape',
    answer:'On the project’s holdout, XGBoost detected every observed spike and CatBoost detected 96%. Seasonal Naive had the lowest overall forecast error by the two metrics reported. Catching spikes and minimizing average error were different goals in that experiment.',
    sources:[repositories.forecast], project:'forecast'
  },
  {
    topic:'nlp', title:'IEEE publication', question:'What did your IEEE paper study?',
    keywords:'ieee, published, paper, publication, ciees, public perception, government policy, reddit, youtube, karnataka, coauthor, discourse',
    answer:'Varnica co-authored a paper presented at IEEE CIEES 2025 on how people in South Karnataka discussed government policies online. The research studied both what people were talking about and the emotions they expressed, using Reddit and YouTube comments.',
    sources:[publication,repositories.nlp], project:'nlp'
  },
  {
    topic:'nlp', title:'Emotion and topic modeling', question:'How did you analyze emotions and topics in the IEEE study?',
    keywords:'nlp, sentiment, emotion, opinions, public programs, opinion about public programs, topic modeling, clustering, distilbert, bertopic, tf-idf, svm, sarcasm, k-means, under-resourced',
    answer:'The study compared classifiers including TF-IDF with SVM and DistilBERT for emotion analysis. It also compared TF-IDF with K-Means and BERTopic for thematic clustering across about 1,196 comments. The repository reports comparable SVM and DistilBERT results for emotion classification in its low-resource setting.',
    sources:[publication,repositories.nlp], project:'nlp'
  },
  {
    topic:'gcn', title:'Alzheimer’s thesis and data', question:'What did your thesis study and what data did you use?',
    keywords:'alzheimer, alzheimers, thesis, dementia, adni, neurological, cognitive status, memory, mri, csf, biomarker, demographics, dataset, clinical data',
    answer:'Varnica’s thesis explored cognitive-status classification using baseline ADNI research data. The model combined demographics, cognitive assessments, MRI-derived brain volumes and cerebrospinal fluid biomarkers to distinguish cognitively normal, mild cognitive impairment and Alzheimer’s disease groups.',
    sources:[repositories.gcn], project:'gcn'
  },
  {
    topic:'gcn', title:'Graph model and evaluation', question:'How did you build and evaluate the patient-similarity graph?',
    keywords:'graph neural network, gnn, gcn, graph convolution, similar patients, group similar people, group people with similar brain measurements, similarity, neighbors, knn, weighted graph, subgroup, accuracy, macro f1, evaluation, explain',
    answer:'The thesis connected similar research records with weighted nearest-neighbor edges, then used a graph convolutional network to classify cognitive status. Varnica compared input modalities, inspected model explanations and reported subgroup performance. The companion repository reports 84.3% accuracy and 0.8365 macro F1 for the documented setup.',
    sources:[repositories.gcn,repositories.wiki], project:'gcn'
  },
  {
    topic:'chemo', title:'Drug-response model', question:'How did you predict drug response and explain the results?',
    keywords:'chemo, chemotherapy, cancer, cell lines, treatment response, drug sensitivity, gdsc, ic50, shap, precision medicine, interpretability',
    answer:'Varnica trained a PyTorch model on public GDSC cancer cell-line data to estimate IC50, a measure of drug sensitivity. The Streamlit research demo uses SHAP to show which inputs push an estimate up or down for a sample. It studies cell-line responses.',
    sources:[repositories.chemo], project:'chemo'
  },
  {
    topic:'wiki', title:'Research wiki and source tracing', question:'How does your research wiki find and check answers?',
    keywords:'wiki, rag, knowledge base, llm, research notes, obsidian, flask, source tracing, evidence, lint, broken links, orphan pages, notebooks',
    answer:'Varnica built a research wiki to turn thesis notebooks, reports and papers into linked Obsidian pages. A local Flask interface supports questions against those notes, and a linting step flags broken links, orphan pages and coverage gaps.',
    sources:[repositories.wiki], project:'wiki'
  }
];

export const featured = ['role','jjt','gcn','ecrf','education'];
