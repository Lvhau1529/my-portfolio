% harvardcv.cls — Harvard-style resume, single column, ATS-friendly, with an optional photo
% (Vietnamese recruiters expect one). Compile with XeLaTeX: real Unicode text for ATS parsers.
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{harvardcv}[2026/12/14 Harvard-style CV with photo]
\LoadClass[10pt]{article}

% XeLaTeX (or LuaLaTeX) only: fontspec + Vietnamese need a Unicode engine.
% On Overleaf: Menu → Settings → Compiler → XeLaTeX.
\RequirePackage{iftex}
\RequireTUTeX

\RequirePackage[a4paper, top=13mm, bottom=13mm, left=15mm, right=15mm]{geometry}
\RequirePackage{fontspec}
\RequirePackage{xcolor}
\RequirePackage{titlesec}
\RequirePackage{enumitem}
\RequirePackage{tikz}
\RequirePackage[hidelinks]{hyperref}
\RequirePackage{xstring}
\RequirePackage{needspace}

% ---- fonts: TeX Gyre ships with every TeX distribution and covers Vietnamese
\setmainfont{texgyretermes}[Extension=.otf, UprightFont=*-regular, BoldFont=*-bold, ItalicFont=*-italic, BoldItalicFont=*-bolditalic]
\newfontfamily\headfont{texgyreheros}[Extension=.otf, UprightFont=*-regular, BoldFont=*-bold, ItalicFont=*-italic, BoldItalicFont=*-bolditalic]

\definecolor{accent}{HTML}{17702F}
\definecolor{muted}{HTML}{555555}
\colorlet{ACCENT}{accent} % titlesec uppercases the after-code too

\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\linespread{1.04}
\raggedright

% ---- section headings: small caps, full-width rule (Harvard)
\titleformat{\section}{\headfont\bfseries\fontsize{10.5}{12}\selectfont\color{accent}\MakeUppercase}{}{0pt}{}[\vspace{-6pt}{\color{accent}\rule{\linewidth}{0.7pt}}]
\titlespacing*{\section}{0pt}{9pt}{4pt}

\setlist[itemize]{leftmargin=13pt, label={\small\textbullet}, itemsep=1.2pt, topsep=2pt, parsep=0pt, partopsep=0pt}

% ---- header
% \cvheader{photo-file-or-empty}{Name}{Title}{contact line 1}{contact line 2}
\newcommand{\cvheader}[5]{%
  % no photo when the argument is empty or the file is missing (e.g. pasted into Overleaf without photo.jpg)
  \def\cv@photo{#1}\IfFileExists{#1}{}{\def\cv@photo{}}%
  \expandafter\IfStrEq\expandafter{\cv@photo}{}{%
    \begin{center}
      {\headfont\bfseries\fontsize{24}{26}\selectfont #2}\\[3pt]
      {\headfont\fontsize{11.5}{13}\selectfont\color{accent} #3}\\[4pt]
      {\small #4}\\[1pt]
      {\small #5}
    \end{center}
  }{%
    \begin{minipage}[c]{0.15\textwidth}
      \begin{tikzpicture}
        \clip (0,0) circle (1.25cm);
        \node at (0,0) {\includegraphics[width=2.5cm]{#1}};
      \end{tikzpicture}
    \end{minipage}%
    \hspace{0.03\textwidth}%
    \begin{minipage}[c]{0.82\textwidth}
      {\headfont\bfseries\fontsize{24}{26}\selectfont #2}\\[3pt]
      {\headfont\fontsize{11.5}{13}\selectfont\color{accent} #3}\\[5pt]
      {\small #4}\\[1pt]
      {\small #5}
    \end{minipage}
  }%
  \vspace{2pt}
}

% ---- entries
% \entry{Organisation}{Location}{Role}{Dates}
\newcommand{\entry}[4]{%
  \needspace{5\baselineskip}\vspace{5pt}%
  {\bfseries #1}\hfill #2\\
  {\itshape #3}\hfill {\itshape #4}\par
}
% \subentry{one-line context under an entry}
\newcommand{\context}[1]{{\small\color{muted} #1}\par}
% \project{Name}{link text}{url}{year}
\newcommand{\project}[4]{%
  \needspace{4\baselineskip}\vspace{5pt}%
  {\bfseries #1}\IfStrEq{#2}{}{}{ \textbar{} \href{#3}{\small #2}}\hfill #4\par
}
% \skill{Label}{items}
\newcommand{\skill}[2]{{\bfseries #1:} #2\par\vspace{1.5pt}}
\newcommand{\sep}{\enspace\textbar\enspace}
% never leave a section title alone at the bottom of a page
\let\cvoldsection\section
\renewcommand{\section}{\needspace{14\baselineskip}\cvoldsection}
