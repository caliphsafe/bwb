// Original unified 28px navigation icon set. Labels are always visible.
export default function DockIcon({name}){
 const drawings={
 home:<><path d="M3.5 12.5 14 3.5l10.5 9"/><path d="M6.5 10.5v13h15v-13M11 23.5v-7h6v7"/></>,
 gloves:<><path d="M6.5 18c-2.9-3-4.5-6.1-4-9.6C3 4.4 6.6 2.5 10.6 3c4.2.5 6.4 3.4 6.4 7.2v1.3l1.7-1.1c2.2-1.4 4.9.2 4.9 2.7 0 2.4-2.3 4.1-5.5 5.5L17 24H7.5z"/><path d="M7 19h10.7M7.5 21.8h9.7M17 11.5l-3.8 3"/></>,
 gym:<><path d="M4 5v19M24 5v19M4 8h20M4 13h20M4 18h20M2 24h4M22 24h4"/><path d="M4 3h4v5H4M20 3h4v5h-4"/></>,
 about:<><path d="M14 2.8 24 7v8.2c0 5-4.5 8-10 10-5.5-2-10-5-10-10V7z"/><path d="M14 9v.2M14 13v7" strokeWidth="2.1"/></>,
 contact:<><path d="M4 4h20v16H12l-6 4v-4H4z"/><path d="M8 9h12M8 14h8"/></>,
 cart:<><path d="M5 9h18l2 15H3L5 9Z"/><path d="M10 10V7a4 4 0 0 1 8 0v3"/></>
 };
 return <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name]}</svg>;
}
