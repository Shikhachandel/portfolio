import movieFinder from '../icons/movie_finder.png';
import paddleGame from '../icons/paddle_game.png';


const ProjectData = [
    {
        "project_url_name": "asprs-nv5-geochallenge-aggiepride",
        "project_title": "Automated Wildfire Perimeter Mapping",
        "start_date": "01/12/2026",
        "end_date": "01/12/2026",
        "links": {
            "github_url": "https://github.com/Shikhachandel/ncat-asprs-geochallenge-2026-aggiepride",
            "web_url": "https://storymaps.arcgis.com/stories/ee447c149c6f4ad49899d771ee34fee8"
        },
        "tech_stack": ["ENVI Agent", "NV5", "PyTorch", "GeoFoundation Models", "Remote Sensing", "Deep Learning"],
        "desc": "A reusable, one-command workflow that maps wildfire burn perimeters and burned acres from free satellite imagery.",
        "brief": "Team AggiePride at North Carolina A&T State University built a reusable workflow for the 2026 ASPRS / NV5 GeoChallenge. Given a fire name, bounding box, and two dates, it returns a GIS-ready perimeter polygon, burn-severity classes, maps, and an accuracy report.",
        "details": [
            "Team AggiePride · North Carolina A&T State University · 2026 ASPRS / NV5 GeoChallenge.",
            "Run a one-command workflow with a fire name, bounding box, and two dates to map a wildfire from free satellite imagery.",
            "Produces a GIS-ready burn perimeter polygon, burned-acre estimate, burn-severity classes, maps, and an accuracy report."
        ]
    },
    {
        "project_url_name": "portfolio-optimization-qaoa-xy-mixers",
        "project_title": "Portfolio Optimization with QAOA: From Penalty Constraints to XY Mixers",
        "start_date": "01/11/2026",
        "end_date": "01/11/2026",
        "links": {
            "github_url": "https://github.com/Shikhachandel/QuantumOptimization",
            "web_url": ""
        },
        "tech_stack": ["Qiskit", "QAOA", "Quantum Computing", "IBM Heron", "Portfolio Optimization"],
        "desc": "A Qiskit IBM hackathon project optimizing an 8-asset portfolio by selecting exactly 3 assets with high expected return and low risk.",
        "brief": "Pick exactly 3 of 8 assets so that expected return is high and risk is low, using the Quantum Approximate Optimization Algorithm (QAOA). We start with the textbook penalty encoding, replace it with a constraint-preserving XY mixer that cannot produce invalid portfolios, and then test both against classical solvers, barren plateaus, and a simulated noisy IBM Heron device.",
        "details": [
            "Formulates portfolio selection as choosing exactly 3 of 8 assets to balance expected return and risk.",
            "Compares textbook penalty encoding with a constraint-preserving XY mixer that avoids invalid portfolios.",
            "Tests both approaches against classical solvers, barren plateaus, and a simulated noisy IBM Heron device."
        ]
    },
    {
        "project_url_name": "legal_information_retrieval",
        "project_title": "Legal Information Retrieval Pipeline",
        "start_date": "01/04/2026",
        "end_date": "01/04/2026",
        "links": {
            "github_url": "https://github.com/Shikhachandel/LLM-Agent-Legal-Retrieval",
            "web_url": ""
        },
        "tech_stack": ["LLMs", "Hybrid Retrieval", "Fine-Tuning", "Multilingual NLP"],
        "desc": "Hybrid sparse and dense retrieval with LLM fine-tuning for multilingual legal information retrieval.",
        "brief": "Compared a hybrid sparse and dense retrieval pipeline with different LLM fine-tuning approaches over 269K+ legal records, evaluating classification performance using macro-F1 for a multilingual legal retrieval competition.",
        "details": [
            "Compared a hybrid sparse and dense retrieval pipeline with different LLM fine-tuning approaches over 269K+ legal records.",
            "Evaluated classification performance using macro-F1 for a multilingual legal retrieval competition."
        ]
    },
    {
        "project_url_name": "ai_educational_assistant",
        "project_title": "Study Budy AI",
        "start_date": "01/05/2025",
        "end_date": "01/05/2025",
        "links": {
            "github_url": "https://github.com/Shikhachandel/StudyBudy-AI",
            "web_url": "https://my-ai-study-buddy.streamlit.app/"
        },
        "tech_stack": ["LLMs", "RAG", "Embeddings", "Streamlit"],
        "desc": "An LLM learning assistant for transcript summarization, quizzes, and contextual Q&A.",
        "brief": "Built and deployed an LLM learning assistant using embedding-based retrieval and query refinement, delivering an end-to-end workflow for transcript summarization, quizzes, and contextual Q&A.",
        "details": [
            "Built and deployed an LLM learning assistant using embedding-based retrieval and query refinement.",
            "Delivered an end-to-end workflow for transcript summarization, quizzes, and contextual Q&A."
        ]
    },
    {
        "project_url_name": "movie_finder",
        "project_title": "Movie Finder",
        "image": movieFinder,
        "start_date": "06/01/2024",
        "end_date": "23/04/2024",
        "links": {
            "github_url": "https://github.com/Shikhachandel/MovieFinder",
            "web_url": "https://shikhachandelmoviefinder.netlify.app/"
        },
        "tech_stack": ["React.js", "HTML", "CSS", "Node.js"],
        "desc": "Confused, whether to watch a movie or not. Read some reviews and decide for yourself",
        "brief": "Used open source movie database APIs provided by OMDb to fetch the data. Added feature of Debounce Search on every character after 3 initial characters.Added feature to bookmark movie on login."
    },
    {
        "project_url_name": "paddle_game",
        "project_title": "Paddle Game",
        "image": paddleGame,
        "start_date": "27/06/2022",
        "end_date": "16/07/2022",
        "links": {
            "github_url": "https://github.com/ChandelShikha/Game",
            "web_url": "https://shikhachandelpaddlegame.netlify.app/"
        },
        "tech_stack": ["React.js", "HTML", "CSS", "Node.js"],
        "desc": "A small game to entertain customers while the server loads the necessary page.",
        "brief": "It's a continuous game where customers use the arrow keys to move the paddle, bouncing the ball back to hit the paddle. The level has three lives, and progress updates as all the bricks are hit. This game can be integrated to keep customers engaged while the server loads the page"
    }

]

export default ProjectData;
