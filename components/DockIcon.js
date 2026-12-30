// A consistent 24px icon family; recognizable silhouettes with optically balanced detail.
export default function DockIcon({name,size=26}){
 const drawings={
 home:<><path d="m3 10 9-7.5L21 10v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/></>,
 gloves:<><path d="M6.6 17.1c-1.9-2-3.7-4.7-3.7-8.2A6.4 6.4 0 0 1 9.4 2.5h1.1c4.1 0 6.4 2.5 6.4 6.6v2l1.3-.9c2.1-1.3 4.4.1 4.4 2.2 0 2.8-3.2 4.1-5.5 5.2l-.7 3.9H7.5z"/><path d="m6.6 17.1 10.5.5M7.2 19.4h9.4M16.9 11.1l-2.8 2.2M5.8 6.1c1-1.4 2.1-1.8 4-1.8"/></>,
 gym:<><path d="M8 2h8M12 2v3M12 5 7 9m5-4 5 4"/><rect x="6" y="8" width="12" height="13" rx="4"/><path d="M6.2 12h11.6M9 19h6"/></>,
 about:<><circle cx="12" cy="12" r="9.3"/><path d="M12 10.5v6M12 7.2h.01" strokeWidth="2.3"/></>,
 contact:<><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-7l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><path d="M7 9h10M7 13h6"/></>,
 cart:<><path d="M5 7.5h14l1.8 12a1.3 1.3 0 0 1-1.3 1.5h-15a1.3 1.3 0 0 1-1.3-1.5z"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/></>
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name]}</svg>
}