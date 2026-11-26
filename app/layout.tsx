import type {Metadata} from 'next';
import '@fontsource/cormorant-garamond/500.css';import '@fontsource/cormorant-garamond/500-italic.css';import '@fontsource/inter/400.css';import '@fontsource/inter/600.css';
import './style.css';
export const site=process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined);
const title='Crème de la Crème Mobile Spa | Luxury Home & Hotel Spa in Lagos';
const description='Experience luxury mobile spa treatments with Crème de la Crème in Lagos. Enjoy professional massage and relaxation services at your home or hotel. Book via WhatsApp.';
export const metadata:Metadata={title,description,metadataBase:site?new URL(site):undefined,alternates:site?{canonical:'/'}:undefined,openGraph:{title,description,type:'website',url:site,images:site?['/hero.webp']:[]},robots:process.env.VERCEL_ENV==='preview'?{index:false,follow:false}:undefined};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en-NG"><body>{children}</body></html>}
