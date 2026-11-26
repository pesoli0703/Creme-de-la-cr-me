import {site} from './layout';
export default function robots(){return {rules:{userAgent:'*',allow:'/'},sitemap:site?`${site}/sitemap.xml`:undefined}}
