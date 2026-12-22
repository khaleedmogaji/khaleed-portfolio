import React from "react";

export function CoffeeDrawing() {
  return (
    <svg className="kh-coffee-art" viewBox="0 0 440 380" role="img" aria-label="Ink drawing of a steaming coffee cup and saucer">
      <defs>
        <pattern id="coffee-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
          <path d="M0 0V6" stroke="currentColor" strokeWidth=".8" opacity=".5" />
        </pattern>
      </defs>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 291C79 271 136 267 215 270c91 2 157 14 178 34-18 27-94 46-181 45-82-2-151-22-168-48Z" strokeWidth="2.5" />
        <path d="M47 299c46 33 122 43 174 43 70 0 132-11 169-35M73 297c47-17 99-20 152-19 59 1 117 9 143 24" strokeWidth="1.2" />
        <path d="M91 166c4 55 15 102 48 124 23 18 60 24 91 21 49-3 78-28 89-70 7-27 9-51 11-75Z" fill="#eae6dd" strokeWidth="2.7" />
        <path d="M322 180c32-14 60-6 61 22 2 31-31 54-68 52l4-14c28-1 49-16 48-35 0-16-17-21-42-11" strokeWidth="3" />
        <path d="M102 207c6 44 20 69 47 82 28 14 62 17 93 14-56 2-111-22-123-88Z" fill="url(#coffee-hatch)" stroke="none" />
        <ellipse cx="210" cy="166" rx="120" ry="27" fill="#f8f7f4" strokeWidth="2.6" />
        <ellipse cx="210" cy="169" rx="108" ry="18" fill="#242424" strokeWidth="1.5" />
        <path d="M124 167c37-13 126-16 171 0M141 173c37 8 97 10 133-1" stroke="#d8d4cc" strokeWidth="1.1" />
        <path d="M149 135c-26-26 32-44 8-76M211 134c-33-33 34-52 8-91M262 133c-20-22 20-39 12-64" strokeWidth="2" />
        <path d="M144 124c-12-23 25-37 15-57M206 122c-16-27 25-45 17-66M269 121c-7-16 12-28 10-40" strokeWidth=".8" opacity=".65" />
        <path d="M126 263c16 26 47 39 82 41M100 181c1 10 2 17 4 24M87 317c43 16 80 20 105 21M273 333c37-4 72-13 94-24" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function NewsPresenter() {
  return (
    <svg className="kh-presenter-art" viewBox="0 0 360 340" role="img" aria-label="Faceless ink sketch of a presenter seated behind a news desk">
      <defs>
        <pattern id="presenter-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M0 0V5" stroke="currentColor" strokeWidth=".8" opacity=".48" />
        </pattern>
      </defs>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M83 238v-50c0-17 12-29 27-29h139c15 0 25 13 25 29v52" strokeWidth="2" />
        <path d="M137 136c-16-18-20-48-14-74 5-25 23-40 50-42 27-2 49 14 55 39 7 30-3 60-20 78l-2 20-29 19-35-20Z" fill="#f1eee7" strokeWidth="2.3" />
        <path d="M123 77c-5-31 10-54 39-62 23-7 49 0 63 24 8 13 10 28 6 42-10-7-12-20-15-27-25 9-52 7-75-3-5 8-9 18-18 26Z" fill="url(#presenter-hatch)" strokeWidth="2" />
        <path d="M128 81c-11-8-15 5-8 18 2 5 6 9 11 10m94-28c10-8 14 4 8 18-3 6-6 9-10 10" strokeWidth="1.5" />
        <path d="M141 143l-29 13-39 18c-13 7-22 24-27 44l-9 39 39 15 24-43 7 46h142l10-46 22 43 39-15-10-41c-5-21-13-36-28-44l-47-22-28-13-28 33Z" fill="#e2ded5" strokeWidth="2.5" />
        <path d="M141 144l35 28-23 46-30-59Zm69 0-34 28 23 46 32-62Z" fill="#f5f2eb" strokeWidth="1.8" />
        <path d="M166 178l11-7 12 8-7 15 10 47-16 19-15-19 10-47Z" fill="url(#presenter-hatch)" strokeWidth="1.6" />
        <path d="M117 154l-13 26 20 12-9 13 38 45m78-96 14 26-21 12 10 13-38 45M97 200l-9 34m176-34 9 34M55 230l26 10m221-10-26 10" strokeWidth="1.6" />
        <path d="M48 253c14-4 25-5 37-2l31 11 34-2c8 0 13 5 10 10-7 6-26 10-41 10l-41-3-28-7Zm264 0c-14-4-25-5-37-2l-31 11-34-2c-8 0-13 5-10 10 7 6 26 10 41 10l41-3 28-7Z" fill="#f1eee7" strokeWidth="2" />
        <path d="M27 278l149-15 157 15-9 15-149 12-141-12Z" fill="#d8d4cc" strokeWidth="2.5" />
        <path d="M35 293l9 36 132 10 133-10 14-36-147 12Z" fill="url(#presenter-hatch)" strokeWidth="2" />
        <path d="M47 301l128 10 132-10M48 307l127 10 129-10M55 318l119 10 121-9M128 47c20-20 53-24 82-10M132 42c19-15 44-19 65-13" strokeWidth=".9" />
      </g>
    </svg>
  );
}
