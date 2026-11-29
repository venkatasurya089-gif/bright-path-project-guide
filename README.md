# Bright Path Project Guide

Task 2: Prototype or Model Creation using AI 
Type: Prototype or Model Creation · Work: Individual 
What You Have to Do 
Pick any one problem statement from the 10 below. Build a simple working prototype (a small 
web app or model) that uses an AI model. 
Keep it simple. A small app that works is better than a big app that doesn’t. You may use 
ChatGPT, Gemini or Claude to help you write code, but you must understand it and be able to 
explain it. 
Common Tools (for all problems) 
What 
Language 
Tool (pick one) 
Python (recommended) or HTML + JavaScript 
Web app / UI 
AI model 
Streamlit (easiest) or Gradio 
Google Gemini API (free key from aistudio.google.com) or Hugging Face 
models 
Code editor 
VS Code or Google Colab 
Streamlit Community Cloud or Hugging Face Spaces 
Free hosting 
(bonus) 
Basic setup (Python + Streamlit + Gemini): 
pip install streamlit google-genai pypdf 
streamlit run app.py 
The 10 Problem Statements 
Problems 1–5 are about jobs and careers. Problems 6–10 are about research papers and study. 
All of them follow the same simple pattern: Input → AI model (Gemini) → Output on screen. 
1. AI Resume Analyzer & ATS Score Checker 
Problem: Many companies use ATS (Applicant Tracking System) software to filter resumes. 
Students don’t know whether their resume matches the job they are applying for, so they get 
rejected without knowing why. 
Build: An app that checks a resume against a job description and tells the student how well it 
matches and what to improve. 
Input: Upload resume (PDF); paste the job description. 
Output: Match score out of 100; skills found that match the job; missing skills / keywords; 5 
suggestions to improve the resume. 
Tools: Streamlit + Gemini API + pypdf (to read the PDF) 
2. AI Mock Interview Assistant 
Problem: Students feel nervous before interviews and have no one to practice with or get 
feedback from. 
Build: An app that asks interview questions for a job role, checks the student’s answers and 
gives feedback. 
Input: Job role (e.g. Python Developer, Data Analyst, Web Developer); level (Fresher / 
Experienced); typed answer for each question. 
Output: 5 interview questions for that role (technical + HR); for each answer, a score out of 10, 
what was good, what was missing, and a sample better answer. 
Tools: Streamlit + Gemini API 
3. AI Cover Letter Generator 
Problem: Every job application needs a cover letter, and writing a new one for each company 
takes a lot of time. 
Build: An app that writes a personalized cover letter for a specific job. 
Input: Name, degree, skills, projects / internship; company name, job role and job description. 
Output: A ready-to-send cover letter (under 300 words) that connects the student’s skills to the 
job; a “Download as .txt” button. 
Tools: Streamlit + Gemini API 
4. AI Career Roadmap & Skill Gap Finder 
Problem: Students know which job they want but don’t know what to learn, in what order, to get 
there. 
Build: An app that compares the student’s current skills with a target job and creates a learning 
plan. 
Input: Current skills (e.g. C, basic Python, HTML); target job role (e.g. Data Scientist); hours 
per week available to study. 
Output: Skills already have vs skills to learn (as a table); an 8-week week-by-week learning 
roadmap; 3 mini project ideas for the portfolio. 
Tools: Streamlit + Gemini API 
5. AI Professional Email & LinkedIn Message Writer 
Problem: Students struggle to write professional messages to HR, recruiters or professors, and 
often sound too casual or unclear. 
Build: An app that writes professional emails and LinkedIn messages for job-related situations. 
Input: Message type (job application, referral request, interview follow-up, internship request, 
thank-you after interview); who it’s to and 2–3 key points; platform (Email or LinkedIn). 
Output: For email, a subject line + body; for LinkedIn, a short message (under 300 characters); 
a “Regenerate” button for another version. 
Tools: Streamlit + Gemini API 
6. AI Research Paper Summarizer 
Problem: Research papers are long and hard to read. Students spend hours just to understand 
what a paper is about. 
Build: An app that reads a research paper and explains it in simple words. 
Input: Upload a research paper (PDF). 
Output: Title and authors; summary in simple language split into Problem, Method used, 
Dataset, Results, Limitations; 5 key takeaways. 
Tools: Streamlit + Gemini API + pypdf 
7. Chat with Research Paper (PDF Q&A Bot) 
Problem: When reading a paper, students have doubts but can’t easily find the answer inside a 
15-page PDF. 
Build: A chatbot where the student uploads a paper and asks questions about it. 
Input: Upload a research paper (PDF); type questions in a chat box (e.g. “What dataset did they 
use?”). 
Output: Answers based only on the paper (if the answer isn’t in the paper, the bot says “This is 
not mentioned in the paper”); chat history shown on screen. 
Tools: Streamlit (st.chat_input, st.chat_message) + Gemini API + pypdf 
8. AI Literature Review Comparison Tool 
Problem: For a project or thesis, students must compare many papers, which takes a lot of time 
to do by hand. 
Build: An app that compares 2–3 research papers and shows them side by side. 
Input: Upload 2 or 3 research papers (PDF), or paste their abstracts. 
Output: A comparison table (Paper title, Year, Problem, Method, Dataset, Result, Limitation); a 
short paragraph on the research gap; download the table as CSV (bonus). 
Tools: Streamlit + Gemini API + pypdf + pandas 
9. AI Research Title, Abstract & Keyword Generator 
Problem: Students have a project idea but find it hard to write a proper research title, abstract 
and objectives for their report or paper. 
Build: An app that turns a rough idea into a research-style title and abstract. 
Input: Project idea in 2–3 lines (e.g. “detect fake news using machine learning”); domain (AI / 
IoT / Web / Cybersecurity / Other). 
Output: 3 title options; an abstract (150–200 words); 5 keywords; 3 objectives and 3 possible 
future enhancements. 
Tools: Streamlit + Gemini API 
10. AI Study Buddy (Notes to Quiz) 
Problem: Students have long notes but little time to revise before exams or placement tests. 
Build: An app that turns notes into a quick revision pack. 
Input: Paste notes / a chapter paragraph, or upload a PDF. 
Output: Summary in 5–6 bullet points; 5 multiple-choice questions with answers; 3 key terms 
with simple meanings. 
Tools: Streamlit + Gemini API + pypdf (for PDF upload) 
Rules for Everyone 
Whichever problem you choose, your prototype must: 
1. 
2. 
3. 
4. 
Have a clear title and a simple, clean screen 
Take an input from the user 
Use an AI model to process it 
Show the output clearly on the screen. You just take a screenshot of it and upload it in 
the Google Form (no live demo or hosting needed) 
How to Submit (Google Form) 
1. 
2. 
3. 
Source code: ZIP file of your project folder, or GitHub link 
Output screenshot: your app showing a result (JPEG / PNG) 
Live link (bonus): if you hosted it on Streamlit Cloud or Hugging Face Spaces 
Name your files like this: RollNo_Name_Code.zip, RollNo_Name_Output.jpg 
Note: remove your API key from the code before you submit (keep it in a .env file or Streamlit 
secrets, and don’t upload that file). give me step by step information to complete this

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://bright-path-project-guide.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c1719c30-a844-5ba3-a63d-d94d404eb4ce).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
