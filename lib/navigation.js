// The mobile dock is the primary navigation. Every item is a direct destination or the cart action.
export const primaryDestinations=[
 {label:'Home',href:'/',icon:'home'},
 {label:'Shop',href:'/shop',icon:'gloves'},
 {label:'Gym',href:'/gym',icon:'gym'},
 {label:'About',href:'/about',icon:'about'},
 {label:'Contact',href:'/contact',icon:'contact'}
];
export function activeDestination(path,href){
 if(path===href)return 'page';
 if(href==='/shop'&&path.startsWith('/products/'))return 'location';
 if(href==='/gym'&&['/adult-classes','/kids-classes','/private-lessons'].includes(path))return 'location';
 if(href==='/about'&&(path==='/articles'||path.startsWith('/articles/')))return 'location';
 if(href==='/contact'&&path==='/faqs')return 'location';
 return undefined;
}
