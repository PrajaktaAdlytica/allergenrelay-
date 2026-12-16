// Original 24-unit paths. Each destination keeps its icon in the menu and mobile directory.
const marks={
 Products:'M12 2 2.5 7.5 12 13l9.5-5.5L12 2ZM2.5 8v9l9.5 5 9.5-5V8M12 13v9m-5-17.2 9.6 5.4',
 Solutions:'M3 3h7v7H3zM14 14h7v7h-7zM6.5 10v5q0 2.5 2.5 2.5h5M17.5 10V3M14 6.5h7',
 pricing:'M2.8 4.5V12L12 21.2l9.2-9.2L12 2.8H4.5q-1.7 0-1.7 1.7ZM9 7.7a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 1 1 2.6 0',
 Resources:'M12 6C9 3 5 3 2 4v15q5-1.4 10 1.4 5-2.8 10-1.4V4q-6-1.5-10 2Zm0 0v14',
 Company:'M2 21V10l6 3V9l6 4V6h2l1-4h3l1 19ZM6 17h1m4 0h1m4 0h1',
 'sign-in':'M15.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM4 21v-1a8 6 0 0 1 16 0v1',
 demo:'M21.4 12a9.4 9.4 0 1 1-18.8 0 9.4 9.4 0 1 1 18.8 0ZM10 8l6 4-6 4z',
 'equipment-crosswalk':'M2 3h7v6H2zm13 12h7v6h-7zM5 9v6q0 3 3 3h7M9 6h7q3 0 3 3v6',
 'changeover-reconciliation':'M10 3H3v18h7M14 3h7v18h-7M6 8h3m6 0h3M6 13h3m6 0h3M12 1v22',
 'qa-exceptions':'M12 3 1.7 21h20.6L12 3Zm0 6v5m0 3v.3',
 'audit-dossier':'M2 6V4h7l2 3h11v13H2zM2 11h20',
 platform:'M5 3v18l15-9z',
 'why-change':'M10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm5-2 6 6M10 7v4m0 2v.25',
 'label-versions':'M3 5h18v14H3zm4 4v6m3-6v6m4-6v6m3-6v6',
 'equipment-names':'M4 6h16v12H4zM1 12h3m16 0h3M8 10v4m4-4v4m4-4v4',
 'audit-handoff':'M12 4H3v17h17v-9M11 13 21 3m-7 0h7v7',
 'use-cases':'M9 12a4 4 0 1 1 0-8 4 4 0 1 1 0 8Zm-7 9a7 6 0 0 1 14 0M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6',
 'annotated-case':'M5 2h10l4 4v16H5zm4 7h6m-6 4h6m-6 4h3',
 'record-requirements':'M3 6l2 2 3-4m3 2h10M3 12l2 2 3-4m3 2h10M3 18l2 2 3-4m3 2h10',
 scorecard:'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
 faq:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-12-2a3 3 0 1 1 5 2l-2 2m0 3v.1',
 'request-demo':'M3 5h18v16H3zM7 2v6m10-6v6M3 11h18m-14 5h3',
 trust:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
 contact:'M2.5 5h19v14h-19zM3 6l9 7 9-7',
 privacy:'M4 10h16v11H4zm3 0V7a5 5 0 1 1 10 0v3m-5 4v3',
 terms:'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4'
}
const glyph=name=>`<svg class="glyph" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round"><path d="${marks[name]||marks[{products:'Products',resources:'Resources',about:'Company',solutions:'Solutions'}[name]]||marks.Products}"/></svg>`

